import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dietitianProducts } from '../content/dietitians/catalog.mjs';
const all=JSON.parse(await readFile(new URL('../src/generated/recipes.json',import.meta.url),'utf8'));
const recipes=all.filter(r=>r.collection==='dietitians');
assert.equal(recipes.length,24);
assert.deepEqual([...new Set(recipes.map(r=>r.day))],[2,3,4,5,7,8,9,10]);
for(const day of [2,3,4,5,7,8,9,10]) assert.deepEqual(recipes.filter(r=>r.day===day).map(r=>r.category),['Завтраки','Обеды','Ужины']);
const get=(day,meal)=>recipes.find(r=>r.id===`dietitian-day-${day}-${meal}`);
const amount=(day,meal,id)=>get(day,meal).ingredients.filter(i=>i.productId===id).reduce((sum,i)=>sum+i.amount,0);
// Day 2 quantities, including the updated shakshuka on a two-person basis.
assert.equal(get(2,'breakfast').showServingNutrition,true);
assert.equal(get(2,'breakfast').estimatedYieldGrams,800);
assert.equal(get(2,'breakfast').nutritionTotal.kcal / 2,372.6);
assert.equal(amount(2,'breakfast','eggs'),4);
assert.equal(amount(2,'breakfast','baresa-tomatoes'),360);
assert.equal(amount(2,'breakfast','green-bell-pepper'),160);
assert.equal(amount(2,'breakfast','onion'),60);
assert.equal(amount(2,'breakfast','olive-oil'),10);
assert.equal(amount(2,'breakfast','wholegrain-bread'),100);
assert.equal(amount(2,'lunch','chicken'),280);
assert.equal(amount(2,'lunch','sweet-potato'),400);
assert.equal(amount(2,'lunch','zucchini'),200);
assert.equal(amount(2,'lunch','carrot'),160);
assert.equal(amount(2,'lunch','olive-oil'),16);
assert.equal(amount(2,'dinner','tuna'),240);
assert.equal(amount(2,'dinner','chickpeas-cooked'),200);
assert.equal(amount(2,'dinner','eggs'),2);
assert.equal(amount(2,'dinner','cucumber'),200);
assert.equal(amount(2,'dinner','tomato'),200);
assert.equal(amount(2,'dinner','olive-oil'),10);
assert.equal(get(2,'dinner').ingredients.find(i=>i.productId==='lemon-juice').amount,null);
// Independent source-photo regression checks: quantities below are full two-person batches.
for(const day of [7,8,10]){
 assert.equal(amount(day,'breakfast','salted-salmon'),140);
 assert.ok(!get(day,'breakfast').ingredients.some(i=>i.productId==='salmon'));
 assert.ok(!get(day,'breakfast').methods.includes('Духовка'));
}
assert.equal(amount(10,'breakfast','wholegrain-bread'),140);
assert.equal(amount(10,'breakfast','avocado'),120);
assert.equal(amount(10,'breakfast','eggs'),4);
assert.equal(amount(10,'breakfast','cucumber-tomato'),400);
assert.equal(amount(8,'breakfast','bread'),120);
assert.equal(amount(8,'breakfast','yogurt'),200);
assert.equal(amount(7,'breakfast','tomato'),120);
assert.equal(amount(7,'breakfast','cream-cheese'),100);
assert.equal(amount(3,'breakfast','mushrooms'),200);
assert.equal(amount(3,'lunch','onion'),60);
assert.equal(amount(3,'lunch','carrot'),120);
assert.equal(amount(3,'dinner','bulgur'),100);
assert.equal(amount(3,'dinner','broccoli'),240);
assert.equal(amount(3,'dinner','zucchini'),200);
assert.equal(amount(4,'dinner','spinach'),100);
assert.ok(get(4,'dinner').steps.some(s=>s.includes('300 г брокколи')));
assert.equal(amount(5,'lunch','rice-cooked'),300);
assert.equal(amount(8,'dinner','chicken-cooked'),400);
assert.equal(amount(8,'dinner','lavash'),200);
assert.equal(amount(9,'dinner','couscous-cooked'),200);
assert.equal(amount(9,'dinner','shrimp-cooked'),300);
assert.equal(amount(10,'lunch','chicken-cooked'),300);
assert.equal(amount(10,'lunch','bulgur-cooked'),200);
assert.equal(amount(10,'lunch','pepper'),200);
assert.equal(amount(10,'lunch','carrot'),160);
assert.equal(amount(10,'lunch','broccoli'),200);
assert.equal(amount(10,'dinner','tomato'),200);
assert.equal(amount(10,'dinner','cabbage'),160);
assert.equal(amount(10,'dinner','avocado'),80);
assert.equal(amount(10,'dinner','yogurt'),120);
assert.equal(get(9,'dinner').ingredients.find(i=>i.productId==='olive-oil').unit,'ч. л.');
assert.equal(get(10,'dinner').ingredients.find(i=>i.productId==='garlic').amount,null);
assert.ok(get(9,'lunch').ingredients.some(i=>i.productId==='fillet-unspecified'));
assert.ok(!get(9,'lunch').nutritionTotal);
assert.ok(!get(10,'breakfast').nutritionTotal); // source does not split the cucumber/tomato mass
for(const r of recipes){
 assert.equal(r.servings,2);
 assert.ok(r.methods.length>0);
 assert.ok(!/NaN|undefined/.test(r.steps.join(' ')));
 assert.ok(!r.ingredients.some(i=>/без лактозы|без пшеницы|вешенки|зелёные перья/i.test(i.name)));
 if(!r.nutritionTotal)continue;
 for(const [k,key] of ['kcal','protein','fat','carbs'].entries()){
  const sum=r.ingredients.reduce((total,i)=>{
   if(i.amount===null)return total;
   const grams=i.amount*(i.unit==='шт.'?50:i.unit==='ч. л.'?5:1);
   return total+dietitianProducts[i.productId][k+2]*grams/100;
  },0);
  assert.ok(Math.abs(sum-r.nutritionTotal[key])<0.001);
 }
}
console.log('Validated all 24 source-photo recipes: salted salmon, original quantities, cooked weights, original units, unquantified garlic and honest missing nutrition.');
