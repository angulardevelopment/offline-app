export interface RecipeStep {
  id: string;
  instruction: string;
  imageDataUrl?: string;
  aiTip?: string;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  timeMinutes: number;
  difficulty: number; // 1 to 5
  quality: number; // 1 to 5
  coverImageDataUrl?: string;
  aiTips?: string;
  steps: RecipeStep[];
  createdAt: number;
  updatedAt: number;
}

export interface AiRecipeDraft {
  name: string;
  description: string;
  timeMinutes: number;
  difficulty: number;
  quality: number;
  aiTips: string;
  steps: string[];
}

export interface AiStepAssistResponse {
  instruction: string;
  tip: string;
}
