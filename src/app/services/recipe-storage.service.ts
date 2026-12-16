import { Injectable } from '@angular/core';
import { get, set } from 'idb-keyval';
import type { Recipe } from '../models/recipe.model';
import { environment } from '../../environments/environment';

const RECIPES_STORAGE_KEY = 'ai_recipes_v1';
const RECIPES_API_BASE = `${environment.apiBaseUrl}/api/recipes`;

@Injectable({
  providedIn: 'root',
})
export class RecipeStorageService {
  /** Load all saved recipes from backend (with IndexedDB offline fallback). */
  async getAll(): Promise<Recipe[]> {
    try {
      const res = await fetch(RECIPES_API_BASE);
      if (res.ok) {
        const remote = (await res.json()) as Recipe[];
        if (Array.isArray(remote)) {
          const sorted = [...remote].sort((a, b) => b.updatedAt - a.updatedAt);
          await set(RECIPES_STORAGE_KEY, sorted);
          return sorted;
        }
      }
    } catch {
      // Backend unreachable; fall back to local IndexedDB.
    }

    const stored = await get<Recipe[]>(RECIPES_STORAGE_KEY);
    if (!Array.isArray(stored)) {
      return [];
    }
    return [...stored].sort((a, b) => b.updatedAt - a.updatedAt);
  }

  /** Save recipe to IndexedDB and sync to the backend. */
  async save(recipe: Recipe): Promise<Recipe[]> {
    try {
      const res = await fetch(RECIPES_API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recipe),
      });
      if (res.ok) {
        recipe = (await res.json()) as Recipe;
      }
    } catch {
      // Save locally even if backend is offline.
    }

    const stored = await get<Recipe[]>(RECIPES_STORAGE_KEY);
    const current = Array.isArray(stored) ? stored : [];
    const index = current.findIndex((item) => item.id === recipe.id);
    const updated = [...current];
    if (index >= 0) {
      updated[index] = recipe;
    } else {
      updated.unshift(recipe);
    }
    const sorted = updated.sort((a, b) => b.updatedAt - a.updatedAt);
    await set(RECIPES_STORAGE_KEY, sorted);
    return sorted;
  }

  /** Delete a recipe from the backend and IndexedDB. */
  async remove(id: string): Promise<Recipe[]> {
    try {
      await fetch(`${RECIPES_API_BASE}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
    } catch {
      // Remove locally even if backend is offline.
    }

    const stored = await get<Recipe[]>(RECIPES_STORAGE_KEY);
    const current = Array.isArray(stored) ? stored : [];
    const filtered = current.filter((item) => item.id !== id);
    await set(RECIPES_STORAGE_KEY, filtered);
    return filtered;
  }
}
