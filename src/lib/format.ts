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
  const grams = ingredient.gramsPerPiece ? ` · ≈ ${formatAmount(ingredient.amount * ratio * ingredient.gramsPerPiece)} г` : '';
  return `${maximum} ${ingredient.unit}${grams}`;
}

export function formatRecipeStep(step: string, recipe: Recipe, servings: number) {
  if (!recipe.scaleStepQuantities) return step;

  // A line number selects another entry for the same product. An amount overrides the base measure.
  return step.replace(/\{\{([a-z0-9.-]+)(?:#([1-9]\d*))?(?::(\d+)(?:-(\d+))?)?\}\}/g, (reference, productId, line, first, last) => {
    const ingredient = recipe.ingredients.filter((item) => item.productId === productId)[Number(line ?? 1) - 1];
    if (!ingredient) return reference;
    const quantity = first === undefined ? ingredient : {
      ...ingredient,
      amount: Number(last ?? first),
      minAmount: last === undefined ? null : Number(first),
    };
    return formatIngredientQuantity(quantity, servings, recipe.servings);
  });
}
