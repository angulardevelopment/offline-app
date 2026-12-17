# AGENTS.md — AI-First App & Cloud Run Playbook

Reference guide documenting the setup, fixes, architecture, and Google Cloud deployment steps used in this project (`offline-app` + `stock-be`), so they can be reused in future projects.

---

## 1. Project Overview

- **Frontend (`c:\demoapps\angulardevelopment\offline-app`)**: Angular 22 standalone app (`ChefAI Recipes`) with offline IndexedDB cache (`idb-keyval`) and AI-first recipe/step generation.
- **Backend (`C:\demoapps\NodeJSEngineering\stock-be`)**: Node.js + Express + TypeScript API using `@google/genai` (`gemini-4-hydrogen`) and `@google-cloud/firestore`.
- **GCP Project**: `gemini-mvp-517815` (`us-central1` for Cloud Run & Firestore; `global` for Gemini).
- **Live URLs**:
  - Frontend (`recipes-web`): `https://recipes-web-586472664519.us-central1.run.app`
  - Backend (`recipes-api`): `https://recipes-api-586472664519.us-central1.run.app`

---

## 2. Gemini API Setup & Authentication Checklist

Always use the unified SDK (`@google/genai` for TS/Node, `google-genai` for Python) on the **backend**—never call Gemini with GCP credentials directly from browser code.

1. **Authenticate `gcloud` & ADC**:
   ```powershell
   gcloud auth login
   gcloud auth application-default login
   gcloud config set project <PROJECT_ID>
   gcloud auth application-default set-quota-project <PROJECT_ID>
   ```
2. **Enable Billing & Gemini Platform API**:
   - Link an active billing account in Cloud Console (missing billing causes `403 BILLING_DISABLED`).
   - Enable the API:
     ```powershell
     gcloud services enable aiplatform.googleapis.com --project=<PROJECT_ID>
     ```
3. **Environment Variables (`.env` in backend, never commit `.env`)**:
   ```env
   PORT=3000
   NODE_ENV=development
   GOOGLE_CLOUD_PROJECT=<PROJECT_ID>
   GOOGLE_CLOUD_LOCATION=global
   GOOGLE_GENAI_USE_ENTERPRISE=true
   ```
4. **SDK Initialization (`@google/genai`)**:
   ```ts
   import { GoogleGenAI } from '@google/genai';

   export const ai = new GoogleGenAI({
     enterprise: process.env.GOOGLE_GENAI_USE_ENTERPRISE === 'true',
     project: process.env.GOOGLE_CLOUD_PROJECT,
     location: process.env.GOOGLE_CLOUD_LOCATION || 'global',
   });
   ```
5. **Recommended Model & Patterns**:
   - Default model: `gemini-4-hydrogen`
   - Structured JSON output: pass `responseMimeType: 'application/json'` and `responseSchema` in `config`.
   - Multimodal images: pass `[promptText, createPartFromBase64(base64Data, mimeType)]` in `contents`.

6. **Why There Is No Gemini API Key (IAM / ADC vs. API Keys)**:
   - Setting `GOOGLE_GENAI_USE_ENTERPRISE=true` with `GOOGLE_CLOUD_PROJECT` and `GOOGLE_CLOUD_LOCATION` authenticates via **Google Cloud IAM / ADC**, not an API key:
     - **Locally**: `@google/genai` uses your OAuth credentials from `gcloud auth application-default login`.
     - **On Cloud Run**: `@google/genai` automatically fetches short-lived OAuth tokens from Cloud Run's metadata server for the runtime service account (requires `roles/aiplatform.user`).
   - This avoids storing, rotating, or leaking static API keys. *(An API key is only used for Gemini **Express Mode** via `GOOGLE_API_KEY`, which is mutually exclusive with `GOOGLE_CLOUD_PROJECT`/`GOOGLE_CLOUD_LOCATION`.)*

---

## 3. Angular 22 Fixes & Frontend Patterns

- **Standalone Components**: When using `bootstrapApplication(AppComponent)` without `AppModule`, components must be standalone (omit `standalone: false`) and declare `imports: [...]` (e.g., `FormsModule`, child components).
- **Change Detection with `async/await`**: If `polyfills.ts` is absent, ensure `import 'zone.js';` is at the top of `src/main.ts` and call `ChangeDetectorRef.detectChanges()` after native `async/await` (`fetch`, `idb-keyval`) so UI state updates immediately.
- **Environment Switching**:
  - `src/environments/environment.ts` → `apiBaseUrl: 'http://localhost:3000'` (local dev)
  - `src/environments/environment.prod.ts` → `apiBaseUrl: 'https://<cloud-run-api-url>'` (production build via `ng build --configuration production`)
- **Image Sizing**: Resize uploaded photos client-side (`src/app/utils/image.util.ts`) before saving or sending to the backend. For heavy photo storage beyond MVP, upload images to **Cloud Storage (GCS)** and store only URLs in Firestore (Firestore has a 1 MB per-document limit).

---

## 4. Deploying Frontend + Backend to Cloud Run + Firestore

1. **Enable Required GCP APIs**:
   ```powershell
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com firestore.googleapis.com --project=<PROJECT_ID> --quiet
   ```
2. **Create Firestore Database (Native Mode, Free Tier)**:
   ```powershell
   gcloud firestore databases create --location=us-central1 --type=firestore-native --project=<PROJECT_ID> --quiet
   ```
3. **Grant IAM Roles to Default Compute Service Account** (`<PROJECT_NUMBER>-compute@developer.gserviceaccount.com`):
   ```powershell
   gcloud projects add-iam-policy-binding <PROJECT_ID> --member="serviceAccount:<PROJECT_NUMBER>-compute@developer.gserviceaccount.com" --role="roles/run.builder" --quiet
   gcloud projects add-iam-policy-binding <PROJECT_ID> --member="serviceAccount:<PROJECT_NUMBER>-compute@developer.gserviceaccount.com" --role="roles/aiplatform.user" --quiet
   gcloud projects add-iam-policy-binding <PROJECT_ID> --member="serviceAccount:<PROJECT_NUMBER>-compute@developer.gserviceaccount.com" --role="roles/datastore.user" --quiet
   ```
   *(Without `roles/run.builder`, `gcloud run deploy --source .` fails with `storage.objects.get` 403.)*
4. **Container Requirements**:
   - Backend must bind to `0.0.0.0` and listen on `process.env.PORT` (default `8080` in Cloud Run).
   - Add `.gcloudignore` to exclude `node_modules`, `.env`, `.git`, `data`.
   - Frontend (`offline-app`) uses `nginx:alpine` serving `docs/` on `${PORT:-8080}` with `try_files $uri $uri/ /index.html;`.
5. **Deploy Commands**:
   - **Backend** (from `stock-be`):
     ```powershell
     gcloud run deploy recipes-api --source . --project=<PROJECT_ID> --region=us-central1 --no-invoker-iam-check --set-env-vars="GOOGLE_CLOUD_PROJECT=<PROJECT_ID>,GOOGLE_CLOUD_LOCATION=global,GOOGLE_GENAI_USE_ENTERPRISE=true" --quiet
     ```
   - **Frontend** (from `offline-app`, after `npm run build -- --configuration production`):
     ```powershell
     gcloud run deploy recipes-web --source . --project=<PROJECT_ID> --region=us-central1 --no-invoker-iam-check --quiet
     ```

> **Note on Git vs Cloud Run**: `gcloud run deploy --source .` uploads your **local working directory** directly to Cloud Build—it does not pull from Git. Always `git commit` and `git push` separately to keep your Git repositories in sync.

---

## 5. How to Install Google Skills in a Coding Agent

Skills give your coding agent up-to-date, verified instructions (for example `gemini-api` and `cloud-run-basics`) without guessing outdated APIs.

### Using the Skills CLI (`npx skills`)
1. **Search for skills** (or browse https://skills.sh/):
   ```powershell
   npx skills find gemini
   npx skills find "cloud run"
   ```
2. **Install a skill into the current project** (saves under `.agents/skills/<skill-name>/`):
   ```powershell
   npx skills add <owner/repo@skill> -y
   ```
3. **Install a skill globally** (available in all your projects under `~/.agents/skills/`):
   ```powershell
   npx skills add <owner/repo@skill> -g -y
   ```
4. **Update installed skills**:
   ```powershell
   npx skills update
   ```

### How Coding Agents Discover Skills
- **Project-scoped**: `<repo>/.agents/skills/<skill-name>/SKILL.md` (shared with anyone who clones the repo).
- **Global (user-scoped)**: `~/.agents/skills/<skill-name>/SKILL.md` (available across all workspaces).
- Once installed, you can invoke a skill directly in chat (for example `/gemini-api` or `/cloud-run-basics`) or let the agent load it automatically when relevant.

---

## 6. Quick Guide: Deploy Any App on Cloud Run

Use this minimal checklist whenever deploying a new **Node.js**, **Python**, or **Frontend SPA** app to Cloud Run:

1. **One-time project setup**:
   ```powershell
   gcloud config set project <PROJECT_ID>
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com --quiet
   gcloud projects add-iam-policy-binding <PROJECT_ID> --member="serviceAccount:<PROJECT_NUMBER>-compute@developer.gserviceaccount.com" --role="roles/run.builder" --quiet
   ```
2. **Prepare your app**:
   - **Listen on `0.0.0.0` and `process.env.PORT` (default `8080`)** — Cloud Run fails health checks if your server binds only to `localhost`/`127.0.0.1` or hardcodes another port.
   - **Add `.gcloudignore`** so `node_modules`, `.env`, `.git`, and local data files aren't uploaded.
   - **Optional `Dockerfile`**: If you want full control over the runtime (e.g., `nginx:alpine` for Angular/React or `node:22-alpine` for TypeScript), add a `Dockerfile` at the project root; otherwise Cloud Run uses Buildpacks automatically.
3. **Deploy**:
   ```powershell
   gcloud run deploy <SERVICE_NAME> --source . --region=us-central1 --no-invoker-iam-check --quiet
   ```
   - Use `--set-env-vars="KEY=VALUE,..."` to pass non-secret environment variables.
   - Use `--no-invoker-iam-check` for public web apps/APIs; omit it for private internal services.
4. **Check logs if a deploy fails to start**:
   ```powershell
   gcloud logging read "resource.labels.service_name=<SERVICE_NAME>" --limit=20
   ```

