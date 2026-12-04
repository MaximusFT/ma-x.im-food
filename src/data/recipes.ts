import generatedRecipes from '@/generated/recipes.json';
import { currentMenuRecipes } from './current-menu';
import type { Recipe } from './types';

const generated = generatedRecipes as Recipe[];
export const recipes = [...currentMenuRecipes, ...generated];
export const homeDesserts = generated.filter((recipe) => recipe.collection === 'home' && recipe.category === 'Десерты');
export const waffles = generated.filter((recipe) => recipe.methods.includes('Вафельница'));

export function getRecipeBySlug(slug: string) {
  return recipes.find((recipe) => recipe.slug === slug);
}
