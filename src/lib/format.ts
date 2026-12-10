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

// These recipes need cooked eggs or an intact yolk. Other whole-egg recipes can use a mixed egg.
const recipesWithWholeEggs = new Set([
  'current-buckwheat-eggs-salmon',
  'fodmap-document-1-1',
  'fodmap-document-2-5',
  'fodmap-document-3-9',
  'fodmap-document-5-17',
  'fodmap-document-6-21',
  'fodmap-document-7-25',
  'fodmap-variety-5-45',
  'dietitian-day-2-breakfast',
  'dietitian-day-2-dinner',
  'dietitian-day-4-breakfast',
  'dietitian-day-8-breakfast',
  'dietitian-day-9-breakfast',
  'dietitian-day-10-breakfast',
  'dietitian-day-11-breakfast',
  'dietitian-day-12-dinner',
  'dietitian-day-13-brunch',
  'dietitian-day-14-brunch',
  'dietitian-day-16-brunch',
]);

export function formatEggPowderAlternative(ingredient: Ingredient, recipe: Recipe, servings: number) {
  const { productId, amount, unit, gramsPerPiece } = ingredient;
  if (productId === 'boiled-egg') return 'Здесь нужно варёное яйцо.';
  if (productId === 'eggs' && recipesWithWholeEggs.has(recipe.id)) {
    return 'Здесь нужны яйца целиком.';
  }
  if (productId === 'egg-whites') return 'Здесь нужны отдельно яичные белки.';
  if (!['eggs', 'eggs-weighed', 'egg-mass'].includes(productId) || !amount || !unit) return null;

  const grams = unit === 'г' ? amount : amount * (gramsPerPiece ?? 50);
  const powder = grams * (servings / recipe.servings) / 4;
  const prefix = recipe.id === 'dietitian-day-5-breakfast' ? 'Для омлета можно развести' : 'Или разведите';
  return `${prefix} ${formatAmount(powder, 2)} г порошка из цельных яиц в ${formatAmount(powder * 3, 2)} мл воды.`;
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
