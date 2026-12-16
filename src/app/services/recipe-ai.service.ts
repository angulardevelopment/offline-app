import { Injectable } from '@angular/core';
import type { AiRecipeDraft, AiStepAssistResponse } from '../models/recipe.model';
import { environment } from '../../environments/environment';

const AI_API_BASE = `${environment.apiBaseUrl}/api/ai`;

@Injectable({
  providedIn: 'root',
})
export class RecipeAiService {
  /** Generate a structured recipe draft from a prompt and/or dish photo. */
  async generateRecipeDraft(payload: {
    prompt?: string;
    imageDataUrl?: string;
  }): Promise<AiRecipeDraft> {
    return this.postJson<AiRecipeDraft>(`${AI_API_BASE}/recipe-draft`, payload);
  }

  /** Analyze a step photo or refine step instructions using Gemini. */
  async assistStep(payload: {
    recipeName?: string;
    stepIndex: number;
    currentText?: string;
    imageDataUrl?: string;
  }): Promise<AiStepAssistResponse> {
    return this.postJson<AiStepAssistResponse>(`${AI_API_BASE}/step-assist`, payload);
  }

  private async postJson<T>(url: string, body: unknown): Promise<T> {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      throw new Error(errBody.message || `AI request failed (${response.status})`);
    }

    return (await response.json()) as T;
  }
}
