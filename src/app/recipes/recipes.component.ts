import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Recipe, RecipeStep } from '../models/recipe.model';
import { RecipeStorageService } from '../services/recipe-storage.service';
import { RecipeAiService } from '../services/recipe-ai.service';
import { readImageAsDataUrl } from '../utils/image.util';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.css'],
  imports: [FormsModule],
})
export class RecipesComponent implements OnInit, OnDestroy {
  recipes: Recipe[] = [];
  selectedRecipe: Recipe | null = null;
  recipePendingDelete: Recipe | null = null;
  deleting = false;
  searchQuery = '';

  // Cook Mode & Timer state
  cookModeActive = false;
  cookStepIndex = 0;
  timerSeconds = 300;
  timerRunning = false;
  private timerHandle: ReturnType<typeof setInterval> | null = null;

  // AI Studio state
  aiPrompt = '';
  aiImagePreview: string | undefined;
  aiGenerating = false;
  aiError = '';
  aiStatus = '';
  assistingStepId: string | null = null;

  // Form state
  editingId: string | null = null;
  name = '';
  description = '';
  timeMinutes = 30;
  difficulty = 3;
  quality = 4;
  coverImageDataUrl: string | undefined;
  aiTips = '';
  steps: RecipeStep[] = [this.createEmptyStep()];
  saving = false;
  formError = '';

  readonly ratingScale = [1, 2, 3, 4, 5];

  constructor(
    private readonly storage: RecipeStorageService,
    private readonly aiService: RecipeAiService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  async ngOnInit(): Promise<void> {
    this.recipes = await this.storage.getAll();
    this.cdr.detectChanges();
  }

  ngOnDestroy(): void {
    this.stopTimerInterval();
  }

  startCookMode(recipe?: Recipe): void {
    const target = recipe || this.selectedRecipe || this.recipes[0];
    if (!target || target.steps.length === 0) return;
    this.selectedRecipe = target;
    this.cookModeActive = true;
    this.cookStepIndex = 0;
    this.resetTimer(5);
  }

  exitCookMode(): void {
    this.cookModeActive = false;
    this.stopTimerInterval();
    this.timerRunning = false;
  }

  prevCookStep(): void {
    if (this.cookStepIndex > 0) {
      this.cookStepIndex--;
    }
  }

  nextCookStep(): void {
    if (this.selectedRecipe && this.cookStepIndex < this.selectedRecipe.steps.length - 1) {
      this.cookStepIndex++;
    }
  }

  setTimerMinutes(minutes: number): void {
    this.resetTimer(minutes);
  }

  resetTimer(minutes = 5): void {
    this.stopTimerInterval();
    this.timerRunning = false;
    this.timerSeconds = Math.max(1, minutes) * 60;
  }

  toggleTimer(): void {
    if (this.timerRunning) {
      this.stopTimerInterval();
      this.timerRunning = false;
      return;
    }
    if (this.timerSeconds <= 0) {
      this.timerSeconds = 300;
    }
    this.timerRunning = true;
    this.timerHandle = setInterval(() => {
      if (this.timerSeconds > 0) {
        this.timerSeconds--;
      } else {
        this.stopTimerInterval();
        this.timerRunning = false;
      }
      this.cdr.detectChanges();
    }, 1000);
  }

  formatTimer(totalSeconds: number): string {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  private stopTimerInterval(): void {
    if (this.timerHandle) {
      clearInterval(this.timerHandle);
      this.timerHandle = null;
    }
  }

  get filteredRecipes(): Recipe[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return this.recipes;
    return this.recipes.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q),
    );
  }

  createEmptyStep(): RecipeStep {
    return {
      id: `step_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      instruction: '',
    };
  }

  addStep(): void {
    this.steps.push(this.createEmptyStep());
  }

  removeStep(index: number): void {
    if (this.steps.length <= 1) {
      this.steps[0] = this.createEmptyStep();
      return;
    }
    this.steps.splice(index, 1);
  }

  moveStep(index: number, delta: number): void {
    const target = index + delta;
    if (target < 0 || target >= this.steps.length) return;
    const [item] = this.steps.splice(index, 1);
    this.steps.splice(target, 0, item);
  }

  async onCoverSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.coverImageDataUrl = await readImageAsDataUrl(file);
    input.value = '';
    this.cdr.detectChanges();
  }

  async onAiImageSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.aiImagePreview = await readImageAsDataUrl(file);
    if (!this.coverImageDataUrl) {
      this.coverImageDataUrl = this.aiImagePreview;
    }
    input.value = '';
    this.cdr.detectChanges();
  }

  async onStepImageSelected(event: Event, index: number): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.steps[index].imageDataUrl = await readImageAsDataUrl(file);
    input.value = '';
    this.cdr.detectChanges();
  }

  async generateWithAi(): Promise<void> {
    this.aiError = '';
    this.aiStatus = '';
    const imageToUse = this.aiImagePreview || this.coverImageDataUrl;
    if (!this.aiPrompt.trim() && !imageToUse) {
      this.aiError = 'Enter a dish idea/ingredients or upload a dish photo first.';
      return;
    }

    this.aiGenerating = true;
    this.cdr.detectChanges();
    try {
      const draft = await this.aiService.generateRecipeDraft({
        prompt: this.aiPrompt.trim() || undefined,
        imageDataUrl: imageToUse,
      });

      this.name = draft.name || this.name;
      this.description = draft.description || this.description;
      this.timeMinutes = this.clampNumber(draft.timeMinutes, 1, 1440, 30);
      this.difficulty = this.clampNumber(draft.difficulty, 1, 5, 3);
      this.quality = this.clampNumber(draft.quality, 1, 5, 4);
      this.aiTips = draft.aiTips || '';

      if (Array.isArray(draft.steps) && draft.steps.length > 0) {
        this.steps = draft.steps.map((text, idx) => ({
          id: `step_${Date.now()}_${idx}`,
          instruction: text,
          imageDataUrl: this.steps[idx]?.imageDataUrl,
        }));
      }

      const now = Date.now();
      const recipe: Recipe = {
        id: this.editingId || `recipe_${now}`,
        name: this.name.trim() || 'AI Generated Recipe',
        description: this.description.trim(),
        timeMinutes: this.timeMinutes,
        difficulty: this.difficulty,
        quality: this.quality,
        coverImageDataUrl: this.coverImageDataUrl,
        aiTips: this.aiTips.trim() || undefined,
        steps: this.steps,
        createdAt: now,
        updatedAt: now,
      };
      this.editingId = recipe.id;
      this.recipes = await this.storage.save(recipe);
      this.selectedRecipe = recipe;

      this.aiStatus = 'AI drafted and saved your recipe! You can tweak any field or add step photos below and click Update Recipe.';
    } catch (err) {
      this.aiError = err instanceof Error ? err.message : 'Failed to generate recipe.';
    } finally {
      this.aiGenerating = false;
      this.cdr.detectChanges();
    }
  }

  async assistStepWithAi(index: number): Promise<void> {
    const step = this.steps[index];
    if (!step.imageDataUrl && !step.instruction.trim()) {
      this.formError = `Step ${index + 1}: upload a step photo or type a rough note for AI to polish.`;
      return;
    }

    this.formError = '';
    this.assistingStepId = step.id;
    this.cdr.detectChanges();
    try {
      const result = await this.aiService.assistStep({
        recipeName: this.name.trim() || undefined,
        stepIndex: index,
        currentText: step.instruction.trim() || undefined,
        imageDataUrl: step.imageDataUrl,
      });
      step.instruction = result.instruction;
      step.aiTip = result.tip;
    } catch (err) {
      this.formError = err instanceof Error ? err.message : 'AI step assist failed.';
    } finally {
      this.assistingStepId = null;
      this.cdr.detectChanges();
    }
  }

  async saveRecipe(): Promise<void> {
    this.formError = '';
    if (!this.name.trim()) {
      this.formError = 'Please enter a recipe name.';
      return;
    }
    const cleanSteps = this.steps
      .map((s) => ({ ...s, instruction: s.instruction.trim() }))
      .filter((s) => s.instruction.length > 0 || Boolean(s.imageDataUrl));

    if (cleanSteps.length === 0) {
      this.formError = 'Please add at least one step (text or photo).';
      return;
    }

    this.saving = true;
    try {
      const now = Date.now();
      const existing = this.editingId
        ? this.recipes.find((r) => r.id === this.editingId)
        : undefined;

      const recipe: Recipe = {
        id: this.editingId || `recipe_${now}`,
        name: this.name.trim(),
        description: this.description.trim(),
        timeMinutes: this.clampNumber(this.timeMinutes, 1, 1440, 30),
        difficulty: this.clampNumber(this.difficulty, 1, 5, 3),
        quality: this.clampNumber(this.quality, 1, 5, 4),
        coverImageDataUrl: this.coverImageDataUrl,
        aiTips: this.aiTips.trim() || undefined,
        steps: cleanSteps,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      };

      this.recipes = await this.storage.save(recipe);
      this.selectedRecipe = recipe;
      this.resetForm();
    } finally {
      this.saving = false;
      this.cdr.detectChanges();
    }
  }

  editRecipe(recipe: Recipe): void {
    this.editingId = recipe.id;
    this.name = recipe.name;
    this.description = recipe.description;
    this.timeMinutes = recipe.timeMinutes;
    this.difficulty = recipe.difficulty;
    this.quality = recipe.quality;
    this.coverImageDataUrl = recipe.coverImageDataUrl;
    this.aiTips = recipe.aiTips || '';
    this.steps = recipe.steps.map((s) => ({ ...s }));
    this.selectedRecipe = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  requestDeleteRecipe(recipe: Recipe): void {
    this.recipePendingDelete = recipe;
  }

  cancelDeleteRecipe(): void {
    this.recipePendingDelete = null;
  }

  async confirmDeleteRecipe(): Promise<void> {
    if (!this.recipePendingDelete || this.deleting) return;
    const id = this.recipePendingDelete.id;
    this.deleting = true;
    this.cdr.detectChanges();
    try {
      this.recipes = await this.storage.remove(id);
      if (this.selectedRecipe?.id === id) {
        this.selectedRecipe = null;
      }
      if (this.editingId === id) {
        this.resetForm();
      }
      this.recipePendingDelete = null;
    } finally {
      this.deleting = false;
      this.cdr.detectChanges();
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.name = '';
    this.description = '';
    this.timeMinutes = 30;
    this.difficulty = 3;
    this.quality = 4;
    this.coverImageDataUrl = undefined;
    this.aiTips = '';
    this.steps = [this.createEmptyStep()];
    this.formError = '';
    this.aiPrompt = '';
    this.aiImagePreview = undefined;
    this.aiError = '';
    this.aiStatus = '';
  }

  difficultyLabel(value: number): string {
    const labels = ['', 'Very Easy', 'Easy', 'Medium', 'Hard', 'Chef'];
    return labels[value] || 'Medium';
  }

  private clampNumber(val: unknown, min: number, max: number, fallback: number): number {
    const num = Number(val);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, Math.round(num)));
  }
}
