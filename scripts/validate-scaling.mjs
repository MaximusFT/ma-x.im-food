import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
import { homeRecipes } from '../content/extras/catalog.mjs';
async function load(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
}
const { servingsForIngredient } = await load('../src/lib/scaling.ts');
const { aggregateShoppingList } = await load('../src/lib/shopping.ts');
const { formatEggPowderAlternative, formatIngredientQuantity, formatRecipeStep } = await load('../src/lib/format.ts');
const { nutritionPer100g } = await load('../src/lib/nutrition.ts');
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);
near(servingsForIngredient(200, '230', 2), 2.3);
near(servingsForIngredient(200, '250', 2), 2.5);
near(servingsForIngredient(200, ' 230,5 ', 2), 2.305);
near(servingsForIngredient(200, '50', 2), 0.5);
near(servingsForIngredient(2, '3', 2), 3);
for (const target of ['', ' ', '0', '-1', 'NaN', 'Infinity', '1e5', '1,2,3']) assert.equal(servingsForIngredient(200, target, 2), null);
assert.equal(servingsForIngredient(0, '230', 2), null);
assert.equal(servingsForIngredient(200, '230', 0), null);
const ingredient = { productId: 'curd', name: 'Творог', group: 'Молочные и безлактозные продукты', includeInShopping: true, amount: 200, minAmount: null, unit: 'г', quantity: '200 г' };
const recipe = { id: 'bread', title: 'Хлеб', servings: 2, ingredients: [ingredient, { ...ingredient, productId: 'flour', amount: 150 }] };
const servings = servingsForIngredient(200, '230', 2);
// Exact fractional batch survives browser storage and drives the shopping list.
const basket = JSON.parse(JSON.stringify([{ recipeId: recipe.id, servings }]));
const list = aggregateShoppingList(basket, [recipe]);
near(list.find(i => i.productId === 'curd').amount, 230);
near(list.find(i => i.productId === 'flour').amount, 172.5);
assert.equal(formatIngredientQuantity({ ...ingredient, minAmount: 100 }, 2.5, 2), '125–250 г');
assert.equal(formatIngredientQuantity({ ...ingredient, amount: null, quantity: 'по вкусу' }, 2.5, 2), 'по вкусу');
const total = { kcal: 1200, protein: 80, fat: 40, carbs: 130 };
const factor = servings / 2;
const scaled = Object.fromEntries(Object.entries(total).map(([key, value]) => [key, value * factor]));
for (const key of Object.keys(total)) near(nutritionPer100g(scaled, 600 * factor)[key], nutritionPer100g(total, 600)[key]);

const soup = homeRecipes.find((entry) => entry.id === 'home-bouillabaisse');
const fish = soup.ingredients.find((item) => item.productId === 'bouillabaisse-fish');
const renderSoup = (servings) => soup.steps.map((step) => formatRecipeStep(step, soup, servings)).join('\n');
const original = renderSoup(5);
assert.match(original, /репчатый лук \(120 г\), светлую часть лука-порея \(80 г\)/);
assert.match(renderSoup(6), /репчатый лук \(144 г\), светлую часть лука-порея \(96 г\)/);
const targetServings = servingsForIngredient(fish.amount, '787,5', soup.servings);
const halfBatch = renderSoup(targetServings);
for (const item of soup.ingredients) {
  const quantity = formatIngredientQuantity(item, targetServings, soup.servings);
  assert.ok(halfBatch.includes(quantity), `Missing ${item.name}: ${quantity}`);
}
assert.match(halfBatch, /лука-порея \(40 г\)/);
assert.match(halfBatch, /шафран \(0,05 г\).+\(15 мл из общего количества\)/);
assert.match(halfBatch, /бульон \(350–400 мл\)/);
assert.match(halfBatch, /креветки \(75–125 г\)/);
assert.match(halfBatch, /120 °C \/ скорость 1/);
assert.doesNotMatch(halfBatch, /\{\{/);
const otherRecipe = homeRecipes.find((entry) => !entry.scaleStepQuantities);
assert.equal(formatRecipeStep(otherRecipe.steps[0], otherRecipe, 2), otherRecipe.steps[0]);

const curdWaffles = homeRecipes.find((recipe) => recipe.id === 'home-curd-waffles');
const curd = curdWaffles.ingredients.find((ingredient) => ingredient.productId === 'lactose-free-curd');
const halfWaffles = servingsForIngredient(curd.amount, '115', curdWaffles.servings);
assert.equal(halfWaffles, 3);
const waffleSteps = curdWaffles.steps.map((step) => formatRecipeStep(step, curdWaffles, halfWaffles)).join('\n');
assert.match(waffleSteps, /творог \(115 г\)/);
assert.match(waffleSteps, /рисовую муку \(27,5 г\) и кукурузный крахмал \(7,5 г\)/);
assert.match(waffleSteps, /молоко \(10–15 мл/);
const waffleShopping = aggregateShoppingList([{ recipeId: curdWaffles.id, servings: halfWaffles }], [curdWaffles]);
assert.equal(waffleShopping.find((item) => item.productId === 'corn-starch').amount, 7.5);

for (const recipe of homeRecipes.filter((entry) => entry.scaleStepQuantities)) {
  for (const step of recipe.steps) {
    assert.doesNotMatch(formatRecipeStep(step, recipe, recipe.servings), /\{\{/, recipe.id);
  }
}

const cutlets = homeRecipes.find((entry) => entry.id === 'home-chopped-chicken-cutlets');
const eggs = cutlets.ingredients.find((item) => item.productId === 'eggs');
assert.equal(formatEggPowderAlternative(eggs, cutlets, 18), 'Или разведите 25 г порошка из цельных яиц в 75 мл воды.');
assert.match(formatEggPowderAlternative(eggs, cutlets, 9), /12,5 г .+ 37,5 мл/);
assert.match(formatEggPowderAlternative({ ...eggs, gramsPerPiece: 60 }, cutlets, 18), /30 г .+ 90 мл/);
const weighedEggs = { ...eggs, productId: 'eggs-weighed', amount: 121, unit: 'г' };
assert.match(formatEggPowderAlternative(weighedEggs, cutlets, 18), /30,25 г .+ 90,75 мл/);
assert.equal(formatEggPowderAlternative(eggs, { ...cutlets, id: 'dietitian-day-2-breakfast' }, 18), 'Здесь нужны яйца целиком.');
assert.match(formatEggPowderAlternative(eggs, { ...cutlets, id: 'dietitian-day-5-breakfast' }, 18), /^Для омлета/);
assert.equal(formatEggPowderAlternative({ ...eggs, productId: 'egg-whites' }, cutlets, 18), 'Здесь нужны отдельно яичные белки.');
assert.equal(formatEggPowderAlternative(cutlets.ingredients[0], cutlets, 18), null);
const exportedRecipes = JSON.parse(await readFile(new URL('../src/generated/recipes.json', import.meta.url), 'utf8'));
const bakedEggs = exportedRecipes.find((entry) => entry.id === 'yaichnaya-zapekanka-s-brokkoli-i-tvorozhnym-syrom');
assert.match(formatEggPowderAlternative(bakedEggs.ingredients.find((item) => item.productId === 'eggs'), bakedEggs, bakedEggs.servings), /50 г .+ 150 мл/);

console.log('Validated ingredient scaling, invalid amounts, ranges, fractional shopping persistence, nutrition per 100 g and scaled cooking steps.');
