To install Google’s official Agent Skills (`[github.com/google/skills](https://github.com/google/skills)`) for AI coding agents like Antigravity, Gemini CLI, Cursor, Claude Code, or Codex, use the `npx` CLI tool.

### Prerequisites

* **Node.js (v18 or later):** Required to run `npx`.
* **A supported AI coding agent:** Any agent compatible with the open Agent Skills standard.

### Installation Steps

1. **Open your terminal** and navigate to your project's root directory (if you want a project-specific installation).
2. **Run the interactive installer:**
```bash
npx skills add google/skills

```


3. **Follow the terminal prompts** to select:
* Which specific skills (or all skills) to install.
* Which target AI coding agent(s) to configure.
* The installation scope—**Project** (saves to `.agents/skills/` in your workspace) or **Global** (available across all projects).
* *Verification:* The terminal prints an installation summary confirming the scope and installed skills, and a `.agents/skills/` folder appears if you chose project scope.


4. **Verify inside your AI agent:** Open your coding agent's chat or CLI and type `/` (or `/skills` in Antigravity CLI).
* *Verification:* The newly installed Google skills appear in the autocomplete menu or workspace skills list.



---

### Useful CLI Shortcuts

* **Install a specific skill directly (skip prompts):**
```bash
npx skills add google/skills --skill <skill-name>

```


*(Example: `npx skills add google/skills --skill gemini-api`)*
* **Target a specific agent:** Append `--agent=antigravity`, `--agent=claude-code`, `--agent=cursor`, or `--agent=codex` to the add command.
* **Update installed skills:**
```bash
npx skills update

```


* **Search or remove skills:** Use `npx skills find "<keyword>"` or `npx skills remove <skill-name>`.

*(Note: If you meant importing skills into **Gemini in Chrome**, navigate to `chrome://skills`, click **Create > Upload file**, and select your `SKILL.md` file, skill folder, or `.zip` archive.)*


It also includes the **`cloud-run-basics`** skill specifically for deploying and managing Cloud Run services, jobs, and worker pools from source code or container images.

### 1. Install the Cloud Run Skill

Run this in your project directory to add the skill to your AI coding agent:

```bash
npx skills add google/skills --skill cloud-run-basics

```

* **Optional for CI/CD pipelines:** If you also want automated release pipelines for Cloud Run, add `npx skills add google/skills --skill google-cicd-release-orchestration`.
* **Optional for first-time GCP setup:** Add `google-cloud-recipe-auth` if you need help authenticating your environment.

*Verification:* Run `npx skills list` and confirm `cloud-run-basics` appears under your installed skills.

### 2. Meet the Prerequisites

Before asking your agent to deploy, make sure your local environment is ready:

1. **Google Cloud CLI (`gcloud`):** Installed, logged in (`gcloud auth login`), and set to your target project (`gcloud config set project YOUR_PROJECT_ID`).
2. **IAM Permissions:** Your account needs `Cloud Run Admin` (`roles/run.admin`), `Cloud Run Source Developer` (`roles/run.sourceDeveloper`), and `Service Account User` (`roles/iam.serviceAccountUser`).

*Verification:* Run `gcloud config list` to confirm your active account and project ID are set.

### 3. Deploy Your App via Your Agent

Open your AI coding agent in your app's root folder and prompt it naturally (for example: *"Deploy this app to Cloud Run in us-central1"*).

The `cloud-run-basics` skill automatically guides the agent to:

* Check or generate a `Dockerfile` (or deploy directly from source using `gcloud run deploy --source .`).
* Ensure your app obeys Cloud Run's critical runtime rule: **listening on `0.0.0.0` and reading the `$PORT` environment variable** (defaulting to `8080`) so the container does not crash on boot.
* Run the deployment command and return the live HTTPS URL.

*Verification:* Once the agent finishes, open the returned `*.run.app` URL in your browser or check the **Cloud Run** section in the Google Cloud Console to confirm the service shows a green active status.

Almost any **stateless web app, API, or background worker** (Node.js, Python, Go, Angular SSR, static sites via Nginx, etc.) works out of the box. Apps that rely on local disk persistence (like local SQLite files) or long-lived in-memory WebSockets will still need external storage (such as Cloud SQL, Firestore, or Cloud Storage) before deploying.



│  ✓ .\.agents\skills\agent-platform-access-audit                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-agent-registry              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-alert-configuration         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-architecture                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-autorater-customization     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-deploy                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-endpoint-management         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-eval-flywheel               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-inference                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-migrate-from-ai-studio      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-model-registry              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-prompt-management           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-rag-engine-management       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-skill-registry              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-troubleshooting             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-tuning                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\agent-platform-tuning-management           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\alloydb-basics                             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\api-gateway-backend-security-and-rate-lim  │
│  iting                                                         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\api-gateway-mcp-server                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\api-gateway-openapi-spec-authoring         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\api-gateway-troubleshooting                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\apigee-agent-gateway-governance            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\application-design-center-design-deploy    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\application-integration-authoring          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\application-integration-basics             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\application-integration-troubleshooting    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\assured-workloads-basics                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\assuredworkloads-environment-assessor      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\assuredworkloads-frameworks-author         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\assuredworkloads-frameworks-navigator      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\assuredworkloads-violation-remediation     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-ai-ml                             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-basics                            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-bigframes                         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-migration-data-exporter           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-migration-data-loader             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-migration-metadata-extractor      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-migration-sql-translator          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-migration-validator               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-observability                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-optimization                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-search                            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-troubleshooting                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigquery-udfs                              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\bigtable-basics                            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-armor-crs-rule-upgrader              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-build-basics                         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-databases-onboarding                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-logging-configuration-basics         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-logging-cross-project-configuration  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-logging-finops                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-logging-query-generation             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-monitoring-alert-configuration       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-monitoring-chart-generation          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-monitoring-list-time-series-request  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-monitoring-metric-selection          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-monitoring-notification-channels-co  │
│  nfiguration                                                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-monitoring-promql-query              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-network-insights                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-operator                             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-operator-admin-setup                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-operator-setup                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-operator-share-context               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-run-alert-configuration              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-run-basics                           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-sql-basics                           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\cloud-trace-querying                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-future-reservations                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-host-events-troubleshooting        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-log-troubleshooting                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-mig-autoscaling-troubleshooting    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-mig-healthcheck-troubleshooting    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-on-demand-reservations             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-resource-availability-troubleshoo  │
│  ting                                                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-spot-capacity-advice               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\compute-vm-creation                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\data-manager-api-audience-ingestion        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\data-manager-api-event-ingestion           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\data-manager-api-setup                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\data-manager-api-troubleshooting           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\datalineage-bigquery-asset-impact-analysis   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\datalineage-summary                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\dbt-sf-to-bq-translator                    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\detection-engineering-coverage-evaluation  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\developer-device-platform-basics           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\developer-device-platform-device-run       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\developing-genkit-dart                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\developing-genkit-go                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\developing-genkit-js                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\developing-genkit-python                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\dpop-adoption                              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\earth-engine-basics                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\finding-google-skills                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\firebase-basics                            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gcloud                                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gemini-agents-api                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gemini-api                                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gemini-interactions-api                    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gemini-live-api                            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gerrit-code-review                         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-handle-disruption-  │
│  gpu-tpu                                                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\gke-ai-troubleshooting-jobset-interruption   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-node-unresponsive-  │
│  timeout                                                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-tpu-dynamic-slices  │
│  -monitoring                                                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-tpu-metrics-monito  │
│  ring                                                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-tpu-mxla-hang       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-tpu-partition-over  │
│  lap                                                           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-tpu-performance-de  │
│  gradation                                                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-tpu-reservation-st  │
│  ockout                                                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-tpu-slice-mig-stuc  │
│  k-updating                                                    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-ai-troubleshooting-tpu-vbar-oom        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\gke-ai-troubleshooting-tpu-vm-repair-stuck   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-alert-configuration                    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-app-onboarding                         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-backup-dr                              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-basics                                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-batch-hpc                              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-capacity-triage                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-cluster-autoscaler                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-cluster-creation                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-compute-classes                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-cost-analysis                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-cost-optimization                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-custom-golden-image-discovery          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-golden-path                            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-inference                              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-kueue-troubleshooting                  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-manifest-generation                    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-multitenancy                           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-networking                             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-node-notready                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-observability                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-platform-security                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-productionize                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-reliability                            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-service-networking                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-statefulset-without-probes             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-storage                                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-storage-troubleshooting                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-unprotected-statefulset                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-upgrades                               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-workload-identity                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-workload-scaling                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-workload-scaling-troubleshooting       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-workload-security                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\gke-workload-troubleshooting               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-ads-api-account-diagnostics         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-ads-api-mcp-setup                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-ads-api-quickstart                  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-agents-cli-onboarding               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-analytics-admin-api-basics          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-analytics-data-api-basics           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cicd-deploy                         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cicd-pipeline-design                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cicd-release-orchestration          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cicd-terraform                      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-filestore-auditing            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-filestore-autoscale           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\google-cloud-filestore-log-troubleshooting   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-filestore-nfs-browser         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\google-cloud-global-frontend-configuration   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-networking-observability      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-recipe-auth                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-recipe-foundation-builder     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-recipe-onboarding             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-release-radar                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-scc-query                     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-scc-remediation               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-slo-alert-configuration       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-agentic-ai-bidirect  │
│  ional-streaming                                               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-agentic-ai-borderle  │
│  ss-data-lakehouse                                             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-agentic-ai-data-sci  │
│  ence-workflow                                                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-agentic-analytics-s  │
│  park-knowledge-catalog                                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-architecture         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-build-deploy-agents  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-event-driven-decoup  │
│  ling                                                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-graph-ml             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-guided-gke-ai-migra  │
│  tion                                                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\google-cloud-solution-hybrid-search-alloydb  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\google-cloud-solution-multi-agent-security   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-n-tier-serverless-w  │
│  eb-app                                                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-solution-rag-enterprise-sear  │
│  ch-gke-sqldb                                                  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\google-cloud-solution-telco-dtwin-readiness  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-storage-basics                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-storage-bucket-architect      │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-storage-diagnostic            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-storage-fuse                  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-waf-cost-optimization         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-waf-operational-excellence    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-waf-performance-optimization  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-waf-reliability               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-waf-security                  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-cloud-waf-sustainability            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-mobile-ads-android-migrate-to-next  │
│  -gen                                                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-mobile-ads-banner                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-mobile-ads-get-started              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-mobile-ads-interstitial             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-mobile-ads-rewarded                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-mobile-ads-validate                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\google-publisher-tag-migrate-to-setconfig  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\iam-helper-for-policy-management           │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\iam-helper-for-policy-simulator            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓                                                             │
│  .\.agents\skills\iam-helper-for-privileged-access-management  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\iam-helper-for-troubleshooting             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\iap-agent-platform-troubleshooting         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\ima-dai-sdk                                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\ima-sdk-client-side                        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\integration-connectors-network-troublesho  │
│  oting                                                         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\integration-connectors-troubleshooting     │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\ios-app-growth-developer                   │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\litert-google-tensor                       │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\managed-airflow-dag-authoring              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\managed-airflow-dag-troubleshooting        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\managed-airflow-migrations                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\managed-airflow-recommendations            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\migrate-to-rust                            │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\mldiagnostics-byo-profile                  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\mldiagnostics-infra-setup                  │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\mldiagnostics-mlrun-discovery              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\mldiagnostics-profile-capture              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\pathways-workload                          │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\retrieving-developer-knowledge             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\secops-cases                               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\secops-detection-engineering               │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\secops-hunt                                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\secops-investigate                         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\secops-logging-best-practices              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\secops-siem-data-architecture              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\secops-triage                              │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\servicehealth-incident-correlation         │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\sign-in-with-google-web                    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\spanner-basics                             │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\spanner-graph-query-tuning                 │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\spanner-graph-schema-best-practices        │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\spanner-relational-to-graph                │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code                                      │
│  ✓ .\.agents\skills\workload-manager-basics                    │
│    universal: Amp, Cline, Codex, Cursor, Droid +11 more        │
│    symlinked: Claude Code    
