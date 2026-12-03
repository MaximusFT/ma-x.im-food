import type { Ingredient, Recipe } from '@/data/types';

export function formatAmount(value: number, maximumFractionDigits = 1) {
  return new Intl.NumberFormat('ru-RU', { maximumFractionDigits }).format(value);
}

export function formatIngredientQuantity(ingredient: Ingredient, servings: number, baseServings: number) {
  if (ingredient.amount === null || ingredient.unit === null) return ingredient.quantity;
  const ratio = servings / baseServings;
  const maximum = formatAmount(ingredient.amount * ratio, ingredient.quantityPrecision);
  if (ingredient.minAmount !== null) {
    return `${formatAmount(ingredient.minAmount * ratio, ingredient.quantityPrecision)}–${maximum} ${ingredient.unit}`;
  }
  return `${maximum} ${ingredient.unit}`;
}

export function formatRecipeStep(step: string, recipe: Recipe, servings: number) {
  if (!recipe.scaleStepQuantities) return step;

  // An optional amount or range describes part of an ingredient or an alternative.
  return step.replace(/\{\{([a-z0-9-]+)(?::(\d+)(?:-(\d+))?)?\}\}/g, (reference, productId, first, last) => {
    const ingredient = recipe.ingredients.find((item) => item.productId === productId);
    if (!ingredient) return reference;
    const quantity = first === undefined ? ingredient : {
      ...ingredient,
      amount: Number(last ?? first),
      minAmount: last === undefined ? null : Number(first),
    };
    return formatIngredientQuantity(quantity, servings, recipe.servings);
  });
}
