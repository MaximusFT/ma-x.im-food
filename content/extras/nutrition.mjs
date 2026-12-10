import { products } from '../fodmap/catalog.mjs';

// kcal, protein, fat, available carbohydrates per 100 g. Sources are listed in README.md.
const reference = {
  apple: [52, 0.3, 0.2, 11.4],
  pear: [57, 0.4, 0.1, 12.1],
  'wheat-flour': [364, 10.3, 1, 73.6],
  'bread-flour': [361, 12, 1.66, 70.1],
  'skim-milk-powder': [362, 36.2, 0.77, 52],
  'instant-yeast': [325, 40.4, 7.61, 14.3],
  'sweet-paprika': [282, 14.1, 12.9, 19.1],
  'oat-flour': [404, 14.7, 9.1, 59.2],
  'corn-flour': [361, 6.9, 3.9, 70.7],
  'coconut-flour': [347, 20, 12, 19],
  'boiled-condensed-milk': [315, 6.84, 7.35, 55.35],
  'vanilla-sugar': [400, 0, 0, 100],
  'vinegar-9': [18, 0, 0, 0],
  'baking-soda': [0, 0, 0, 0],
  'baking-powder': products.baking.slice(2),
  erythritol: [0, 0, 0, 0],
  'neutral-oil': [900, 0, 100, 0],
  'egg-whites': [52, 10.9, 0.17, 0.73],
  'lactose-free-greek-yogurt': [97, 9, 5, 3.8],
  kefir: [51, 3.4, 2, 4.7],
  'whole-milk': [61, 3.2, 3.2, 4.8],
  'lactose-free-milk': [61, 3.2, 3.2, 4.8],
  'curd-5': [125, 17, 4.5, 4],
  'soft-curd-5': [111, 13, 5, 3.5],
  'pumpkin-puree': [34, 1.1, 0.3, 5.2],
  'sour-cream-18': [186, 2.5, 18, 3.6],
  'mashed-potatoes': [87, 1.9, 0.1, 18.3],
  gouda: [356, 24.9, 27.4, 2.2],
  'red-lentils': [352, 24.6, 1.1, 52.7],
  'sun-dried-tomatoes': [258, 14.1, 3, 43.5],
  broccoli: [34, 2.8, 0.4, 4],
  'silken-tofu': [53, 5.9, 2.35, 2],
  'unsweetened-applesauce': [42, 0.2, 0.1, 10.1],
  'sunchoke-syrup': [260, 0, 0, 67.5],
  'plant-milk': [33, 3.3, 1.8, 0],
};
reference['gluten-free-oat-flour'] = reference['oat-flour'];
reference['lactose-free-kefir'] = reference.kefir;

const gramsPerCount = { eggs: 50, 'egg-whites': 33, 'vanilla-sugar': 16 };
const gramsPerTeaspoon = { cinnamon: 2.6, 'baking-soda': 4.6, 'baking-powder': 4, 'olive-oil': 4.5, nutmeg: 2.2, 'sweet-paprika': 2.3 };
const gramsPerTablespoon = { 'neutral-oil': 13.5, 'vinegar-9': 15, 'sour-cream-18': 15, 'corn-flour': 8, 'rice-flour': 10 };
const units = { 'шт.': gramsPerCount, 'пак.': gramsPerCount, 'ч. л.': gramsPerTeaspoon, 'ст. л.': gramsPerTablespoon };
const yields = {
  'home-condensed-milk-oreshki': 1280,
  'home-apple-charlotte': 720,
  'home-pear-mini-muffins': 400,
  'home-three-banana-oat-brownie': 610,
  'home-lactose-free-kefir-pancakes': 370,
  'home-lactose-free-rice-crepes': 620,
  'home-vanilla-curd-souffle': 510,
  'waffles-lentil': 440, // includes water absorbed by lentils
};
const notes = {
  'home-condensed-milk-oreshki': 'Для расчёта приняты 525 г варёной сгущёнки и пакетик ванильного сахара 16 г.',
  'home-apple-charlotte': 'Расчёт сделан по ингредиентам с эритритолом.',
  'home-curd-waffles': 'Для оценки приняты 25 мл молока из диапазона 20–30 мл. Если молоко не понадобится, КБЖУ всей закладки будут немного ниже.',
  'home-vanilla-curd-souffle': 'Для расчёта взяты творог 5% и греческий йогурт 5%.',
  'home-sandwich-bread': 'Оценочный выход — 430 г. Дрожжи рассчитаны по справочному составу сухих пекарских дрожжей. Мука для подпыла не учтена.',
  'home-chopped-chicken-cutlets': 'Оценочный выход — 1080 г (18 котлет). Учтены 2 яйца по 50 г без скорлупы, йогурт 5% и все 10 г оливкового масла. Чёрный перец не учтён.',
};

function ingredientGrams(ingredient) {
  const { amount, minAmount, productId, unit } = ingredient;
  const midpoint = minAmount === null ? amount : (amount + minAmount) / 2;
  const multiplier = unit === 'г' ? 1 : unit === 'мл' ? 1.03 : units[unit]?.[productId];
  if (!multiplier) throw new Error(`Нет перевода в граммы для ${productId}: ${unit}`);
  return midpoint * multiplier;
}

export function withHomeNutrition(recipe) {
  if (recipe.category !== 'Десерты' && recipe.collection !== 'waffles' && !recipe.estimatedYieldGrams) return recipe;
  const totals = [0, 0, 0, 0];
  let ingredientMass = 0;
  for (const ingredient of recipe.ingredients) {
    if (ingredient.amount === null || !ingredient.includeInShopping) continue;
    const values = reference[ingredient.productId] ?? products[ingredient.productId]?.slice(2);
    if (!values) throw new Error(`Нет справочных КБЖУ: ${recipe.id} / ${ingredient.productId}`);
    const grams = ingredientGrams(ingredient);
    ingredientMass += grams;
    values.forEach((value, index) => { totals[index] += value * grams / 100; });
  }
  const [kcal, protein, fat, carbs] = totals;
  return {
    ...recipe,
    nutritionTotal: { kcal, protein, fat, carbs },
    estimatedYieldGrams: recipe.estimatedYieldGrams ?? yields[recipe.id] ?? Math.round(ingredientMass * 0.86 / 10) * 10,
    showServingNutrition: true,
    customServingWeight: true,
    nutritionNote: [
      recipe.estimatedYieldGrams ? 'КБЖУ рассчитаны по справочным значениям ингредиентов.' : 'КБЖУ рассчитаны по справочным значениям основных ингредиентов. Одно яйцо принято за 50 г без скорлупы. Необязательные добавки, масло для смазывания и добавки без количества в расчёт не вошли.',
      recipe.ingredients.some((ingredient) => ingredient.productId === 'erythritol') && 'Чистый эритритол принят за 0 ккал и не включён в показанные углеводы.',
      notes[recipe.id],
    ].filter(Boolean).join(' '),
  };
}
