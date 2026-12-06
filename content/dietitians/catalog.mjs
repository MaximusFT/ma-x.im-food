import { preparation } from './preparation.mjs';
import { partTwo } from './part-2.mjs';

// The source amounts are for one person.
// Ingredient quantities are per person here and doubled for the shared batch.
const groups={veg:'Овощи и зелень',fruit:'Фрукты и ягоды',meat:'Мясо и птица',fish:'Рыба',eggs:'Яйца',dairy:'Молочные и безлактозные продукты',dry:'Крупы и сухие продукты',oil:'Масла и приправы'};
// name, group, approximate kcal/protein/fat/carbs per 100 g.
// References for unspecified foods are explained per recipe.
export const dietitianProducts={
 eggs:['Яйца куриные','eggs',144,12.6,9.6,0.7],
 mushrooms:['Шампиньоны свежие','veg',22,3.1,0.3,0.6],
 'hard-cheese':['Сыр твёрдый','dairy',350,25,27,1],
 'wholegrain-bread':['Хлеб цельнозерновой','dry',250,9,4,43],
 bread:['Хлеб','dry',250,8,3,47],
 'toast-bread':['Хлеб тостовый','dry',265,8,3.5,49],
 'olive-oil':['Оливковое масло','oil',900,0,100,0],
 chicken:['Филе куриное','meat',120,22.5,2.6,0],
 'chicken-cooked':['Куриное филе, уже готовое (вес после приготовления)','meat',165,31,3.6,0],
 'chicken-mince':['Фарш из куриного филе','meat',120,22.5,2.6,0],
 potato:['Картофель','veg',77,2,0.1,16.3],
 noodles:['Лапша','dry',350,12,2,70],
 carrot:['Морковь','veg',41,0.9,0.2,6.8],
 onion:['Лук репчатый (как в исходнике)','veg',40,1.1,0.1,8],
 garlic:['Чеснок','veg',149,6.4,0.5,30],
 salmon:['Лосось, свежее филе','fish',208,19.9,14.3,0],
 'salted-salmon':['Лосось слабосолёный','fish',200,20,13,0],
 bulgur:['Булгур','dry',342,12,1.3,63.5],
 'bulgur-cooked':['Булгур в готовом виде','dry',83,3.1,0.2,14.1],
 broccoli:['Брокколи','veg',34,2.8,0.4,4],
 zucchini:['Кабачок','veg',17,1.2,0.3,2.1],
 'soft-cheese':['Сыр мягкий (вид не уточнён)','dairy',250,18,19,2],
 avocado:['Авокадо','veg',160,2,15,2],
 tomato:['Помидор','veg',18,0.9,0.2,2.7],
 cucumber:['Огурец','veg',15,0.7,0.1,2.2],
 'cucumber-tomato':['Огурец + помидор (общая масса, пропорция не указана)','veg',16.5,0.8,0.15,2.45],
 'chicken-ham':['Ветчина куриная','meat',115,18,4,2],
 lettuce:['Листья салата','veg',15,1.4,0.2,1.6],
 spinach:['Шпинат — или брокколи в 3 раза больше (вариант из фото)','veg',23,2.9,0.4,1.4],
 turkey:['Филе индейки','meat',114,23.7,1.5,0],
 vegetables:['Овощи (состав в фото не уточнён)','veg',16.5,0.8,0.15,2.45],
 salad:['Овощной салат (состав в фото не уточнён)','veg',16.5,0.8,0.15,2.45],
 milk:['Молоко','dairy',60,3.2,3.2,4.7],
 'milk-2.5':['Молоко 2,5%','dairy',52,2.8,2.5,4.7],
 tuna:['Тунец в собственном соку','fish',116,26,1,0],
 'rice-cooked':['Рис в готовом виде','dry',130,2.7,0.3,28],
 rice:['Рис','dry',360,7,1,79],
 spaghetti:['Спагетти','dry',350,12,2,70],
 pasta:['Макароны','dry',350,12,2,70],
 'cream-15':['Сливки 15%','dairy',161,2.6,15,3.7],
 shrimp:['Креветки очищенные','fish',89,20,1,0],
 'shrimp-cooked':['Креветки уже готовые, очищенные','fish',99,24,0.3,0.2],
 parmesan:['Пармезан','dairy',431,38,29,4],
 oats:['Овсяная крупа','dry',370,13,7,60],
 butter:['Масло сливочное','dairy',748,0.5,82,0.8],
 'cream-cheese':['Крем-сыр','dairy',240,6,23,3],
 yogurt:['Йогурт натуральный','dairy',61,3.5,3.3,4.7],
 tortilla:['Тортилья','dry',310,8,8,50],
 suluguni:['Сулугуни','dairy',286,20,22,0],
 'sour-cream':['Сметана 10%','dairy',118,3,10,4],
 mustard:['Горчица','oil',70,4,4,5],
 lavash:['Лаваш','dry',275,9,1.2,56],
 'fillet-unspecified':['Филе (вид мяса в фото не уточнён)','meat',120,22.5,2.6,0],
 'couscous-cooked':['Кускус в готовом виде','dry',112,3.8,0.2,22],
 'green-bell-pepper':['Зелёный болгарский перец','veg',20,0.9,0.2,3],
 'baresa-tomatoes':['Консервированные нарезанные помидоры Baresa с травами','veg',17,0.8,0.1,3.9],
 pepper:['Болгарский перец (цвет в фото не указан)','veg',31,1,0.3,4.2],
 'soy-sauce':['Соевый соус','oil',53,8,0.6,5],
 sesame:['Кунжут','dry',573,18,50,12],
 cabbage:['Капуста (вид в фото не уточнён)','veg',25,1.3,0.1,3.3],
 mozzarella:['Моцарелла','dairy',250,18,19,2],
};
dietitianProducts['sweet-potato']=['Батат','veg',86,1.6,0.1,17.1];
dietitianProducts['chickpeas-cooked']=['Нут варёный (вес после приготовления)','dry',164,8.9,2.6,19.8];
dietitianProducts['lemon-juice']=['Лимонный сок','veg',22,0.4,0.2,2.5];
Object.assign(dietitianProducts, {
 'curd-5':['Творог 5%','dairy',125,17,5,3],
 'greek-yogurt':['Греческий йогурт','dairy',97,9,5,3.8],
 dill:['Укроп','veg',43,3.5,1.1,4.9],
 'cherry-tomatoes':['Помидоры черри','veg',18,0.9,0.2,2.7],
 'turkey-mince':['Фарш индейки','meat',150,21,7,0],
 'cabbage-cucumber':['Салат из капусты и огурца (общая масса)','veg',20,1,0.1,2.75],
 'potato-baked':['Картофель печёный (вес после приготовления)','veg',93,2.5,0.1,19],
 lemon:['Лимон','veg',29,1.1,0.3,6.5],
 water:['Вода для бульона','veg',0,0,0,0],
 'porridge-water':['Вода для каши (ориентир)','veg',0,0,0,0],
 feta:['Фета','dairy',264,14.2,21.3,4.1],
 hake:['Филе хека','fish',86,17.2,2.2,0],
 herbs:['Свежая зелень','veg',36,3,0.8,3],
 'cream-10':['Сливки 10%','dairy',119,3,10,4],
 'chicken-thigh':['Куриное мясо без кожи и костей','meat',121,19.7,4.1,0],
 'buckwheat-cooked':['Гречка в готовом виде','dry',92,3.4,0.6,17.2],
 sauerkraut:['Квашеная капуста','veg',19,0.9,0.1,1.4],
 paprika:['Паприка','oil',282,14,13,19],
 'cucumber-lettuce':['Огурец и листья салата (общая масса)','veg',15,1.05,0.15,1.9],
 'chicken-liver':['Куриная печень','meat',119,16.9,4.8,0.7],
 buckwheat:['Гречневая крупа, сухая','dry',343,13,3.4,62],
 'protein-bar':['Протеиновый батончик (до 200 ккал за штуку)','dry',200/0.55,20/0.55,7/0.55,11/0.55],
 'tomato-sauce':['Готовый томатный соус','veg',35,1.5,0.5,5.5],
 'sour-cream-15':['Сметана 15%','dairy',162,2.8,15,3.6],
 'dijon-mustard':['Дижонская горчица','oil',111,6,6,5],
 'milk-1.5':['Молоко 1,5%','dairy',46,3.2,1.5,4.8],
 banana:['Банан, мякоть','fruit',89,1.1,0.3,20],
 sweetener:['Подсластитель','oil',0,0,0,0],
 walnuts:['Грецкие орехи','dry',654,15.2,65.2,7],
 berries:['Ягоды','fruit',45,0.7,0.4,8.9],
 'wheat-flour':['Пшеничная мука','dry',364,10.3,1,73.6],
 honey:['Мёд','dry',304,0.3,0,82.4],
 'coconut-oil':['Кокосовое масло','oil',900,0,100,0],
 peanut:['Арахисовая паста','dry',588,25,50,14],
 'zucchini-pepper':['Кабачок и сладкий перец (общая масса)','veg',24,1.1,0.3,3.15],
});
const source=[];
const add=(day,meal,title,kind,items)=>source.push({day,meal,title,kind,items});
// id, amount per person, unit; null amounts are explicitly absent from the source.
add(1,'breakfast','Тосты с творогом, огурцом и укропом','curd-toast',[
 ['curd-5',180,'г'],['greek-yogurt',30,'г'],['cucumber',100,'г'],['dill',null,null],['wholegrain-bread',55,'г']]);
add(1,'lunch','Паста с креветками, шпинатом и черри','shrimp-spinach-pasta',[
 ['pasta',65,'г'],['shrimp',150,'г'],['spinach',50,'г'],['cherry-tomatoes',100,'г'],['parmesan',10,'г'],['olive-oil',5,'г'],['garlic',null,null]]);
add(1,'dinner','Котлеты из индейки с пюре и салатом','turkey-patties',[
 ['turkey-mince',150,'г'],['potato',220,'г'],['milk-2.5',40,'мл'],['butter',5,'г'],['cabbage-cucumber',150,'г'],['olive-oil',5,'г']]);
add(2,'breakfast','Шакшука с цельнозерновым хлебом','shakshuka',[
 ['eggs',2,'шт.'],['baresa-tomatoes',180,'г'],['green-bell-pepper',80,'г'],['onion',30,'г'],['olive-oil',5,'г'],['wholegrain-bread',50,'г']]);
add(2,'lunch','Курица с бататом, кабачком и морковью','chicken-sweet-potato',[
 ['chicken',140,'г'],['sweet-potato',200,'г'],['zucchini',100,'г'],['carrot',80,'г'],['olive-oil',8,'г']]);
add(2,'dinner','Салат с тунцом, варёным нутом и яйцом','tuna-chickpea-salad',[
 ['tuna',120,'г'],['chickpeas-cooked',100,'г'],['eggs',1,'шт.'],['cucumber',100,'г'],['tomato',100,'г'],['olive-oil',5,'г'],['lemon-juice',null,null]]);
add(3,'breakfast','Омлет с шампиньонами, сыром и хлебом','mushroom-omelet',[
 ['eggs',2,'шт.'],['mushrooms',100,'г'],['hard-cheese',20,'г'],['wholegrain-bread',45,'г'],['olive-oil',3,'г']]);
add(3,'lunch','Куриный суп с картофелем и лапшой','soup',[
 ['chicken',140,'г'],['potato',120,'г'],['noodles',40,'г'],['carrot',60,'г'],['onion',30,'г'],['olive-oil',5,'г'],['wholegrain-bread',30,'г'],['water',450,'г'],['dill',null,null]]);
add(3,'dinner','Лосось с булгуром, брокколи и кабачком','salmon-bulgur',[
 ['salmon',120,'г'],['bulgur',50,'г'],['broccoli',120,'г'],['zucchini',100,'г'],['olive-oil',5,'г'],['lemon-juice',null,null]]);
add(4,'breakfast','Яйца с мягким сыром, авокадо и куриной ветчиной','eggs-toast',[
 ['eggs',2,'шт.'],['soft-cheese',20,'г'],['avocado',60,'г'],['tomato',80,'г'],['wholegrain-bread',40,'г'],['chicken-ham',80,'г']]);
add(4,'lunch','Запечённое куриное филе с овощным салатом','chicken-salad',[
 ['chicken',200,'г'],['olive-oil',1,'ч. л.'],['cucumber',100,'г'],['tomato',100,'г'],['olive-oil',5,'г'],['lettuce',20,'г']]);
add(4,'dinner','Индейка с картофелем, шампиньонами и шпинатом или брокколи','turkey-potato',[
 ['potato',200,'г'],['spinach',50,'г'],['olive-oil',1,'ч. л.'],['turkey',200,'г'],['mushrooms',100,'г']]);
add(5,'breakfast','Яйца с хлебом, авокадо и овощами','eggs-milk',[
 ['eggs',2,'шт.'],['bread',40,'г'],['avocado',50,'г'],['vegetables',200,'г'],['milk',50,'мл']]);
add(5,'lunch','Рис с тунцом и овощным салатом','tuna-rice',[
 ['tuna',100,'г'],['rice-cooked',150,'г'],['salad',200,'г'],['olive-oil',2,'ч. л.']]);
add(5,'dinner','Спагетти с креветками в сливках и пармезаном','shrimp-pasta',[
 ['spaghetti',50,'г'],['olive-oil',2,'ч. л.'],['cream-15',80,'г'],['shrimp',150,'г'],['parmesan',15,'г'],['vegetables',200,'г'],['garlic',null,null]]);
add(6,'breakfast','Омлет с сулугуни, авокадо и овощами','suluguni-omelet',[
 ['eggs',2,'шт.'],['milk-2.5',50,'мл'],['olive-oil',1,'ч. л.'],['suluguni',20,'г'],['avocado',50,'г'],['vegetables',200,'г']]);
add(6,'lunch','Запечённое куриное филе с картофелем и салатом','chicken-baked-potato',[
 ['chicken',200,'г'],['potato-baked',200,'г'],['salad',150,'г'],['olive-oil',2,'ч. л.']]);
add(6,'dinner','Запечённый лосось с рисом, лимоном и овощами','salmon-rice',[
 ['salmon',200,'г'],['rice',50,'г'],['olive-oil',1,'ч. л.'],['lemon',1,'долька'],['vegetables',200,'г']]);
add(7,'breakfast','Овсяноблин со слабосолёным лососем и крем-сыром','oat-pancake',[
 ['eggs',2,'шт.'],['milk-2.5',50,'мл'],['oats',50,'г'],['olive-oil',1,'ч. л.'],['cream-cheese',50,'г'],['salted-salmon',70,'г'],['tomato',60,'г']]);
add(7,'lunch','Куриное филе с рисом и овощным салатом','chicken-rice',[
 ['chicken',200,'г'],['rice',50,'г'],['butter',3,'г'],['salad',200,'г'],['olive-oil',2,'ч. л.']]);
add(7,'dinner','Макароны с тунцом и овощами','tuna-pasta',[
 ['tuna',100,'г'],['pasta',70,'г'],['vegetables',200,'г'],['olive-oil',10,'г']]);
add(8,'breakfast','Тосты со слабосолёным лососем, авокадо и яйцами','salted-toast',[
 ['bread',60,'г'],['salted-salmon',70,'г'],['avocado',50,'г'],['eggs',2,'шт.'],['vegetables',200,'г'],['yogurt',100,'г']]);
add(8,'lunch','Тортилья с куриным фаршем и сулугуни','quesadilla',[
 ['tortilla',65,'г'],['chicken-mince',200,'г'],['suluguni',30,'г'],['sour-cream',30,'г'],['mustard',10,'г'],['lettuce',10,'г'],['tomato',50,'г']]);
add(8,'dinner','Лаваш с курицей, авокадо и йогуртовым соусом','wrap',[
 ['chicken-cooked',200,'г'],['lavash',100,'г'],['vegetables',200,'г'],['yogurt',50,'г'],['hard-cheese',30,'г'],['avocado',50,'г']]);
add(9,'breakfast','Тост с яйцами, сырами и куриной ветчиной','eggs-toast',[
 ['eggs',2,'шт.'],['hard-cheese',30,'г'],['toast-bread',25,'г'],['vegetables',200,'г'],['cream-cheese',20,'г'],['chicken-ham',50,'г']]);
add(9,'lunch','Филе с печёным картофелем и овощным салатом','fillet-potato',[
 ['fillet-unspecified',200,'г'],['potato',200,'г'],['salad',200,'г'],['olive-oil',2,'ч. л.']]);
add(9,'dinner','Кускус с креветками, овощами и авокадо','shrimp-couscous',[
 ['couscous-cooked',100,'г'],['shrimp-cooked',150,'г'],['vegetables',250,'г'],['avocado',50,'г'],['olive-oil',2,'ч. л.'],['garlic',null,null]]);
add(10,'breakfast','Тост со слабосолёным лососем, авокадо и яйцами','salted-toast',[
 ['wholegrain-bread',70,'г'],['salted-salmon',70,'г'],['avocado',60,'г'],['eggs',2,'шт.'],['cucumber-tomato',200,'г']]);
add(10,'lunch','Курица с булгуром, перцем, морковью и брокколи','chicken-bulgur',[
 ['chicken-cooked',150,'г'],['bulgur-cooked',100,'г'],['pepper',100,'г'],['carrot',80,'г'],['broccoli',100,'г'],['soy-sauce',15,'г'],['olive-oil',2,'ч. л.'],['sesame',5,'г']]);
add(10,'dinner','Лаваш с курицей, моцареллой и овощами','wrap',[
 ['chicken',180,'г'],['lavash',100,'г'],['tomato',100,'г'],['cucumber',100,'г'],['cabbage',80,'г'],['mozzarella',30,'г'],['yogurt',60,'г'],['avocado',40,'г'],['garlic',null,null]]);

const category = { breakfast: 'Завтраки', brunch: 'Завтраки', lunch: 'Обеды', dinner: 'Ужины' };
const mealLabel = { breakfast: 'Завтрак', brunch: 'Завтрак/обед', lunch: 'Обед', dinner: 'Ужин' };
const photos = { 1:3, 2:8, 3:9, 4:4, 5:5, 6:6, 7:2, 8:10, 9:1, 10:7 };
const partTwoPhotos = { 11:6, 12:4, 13:8, 14:5, 15:7, 16:9, 17:10, 18:2, 19:1, 20:3 };
const utensils = {
  Плита: ['Кастрюля'],
  Сковорода: ['Антипригарная сковорода', 'Лопатка'],
  Духовка: ['Духовка', 'Форма или противень'],
  Thermomix: ['Чаша TM6', 'Лопатка'],
};
const estimationNotes = {
  vegetables: 'Для овощей без расшифровки приняты огурец и помидор поровну.',
  salad: 'Для салата без расшифровки приняты огурец и помидор поровну, заправка учтена отдельно.',
  'cucumber-tomato': 'Для КБЖУ огурец и помидор приняты поровну.',
  'cabbage-cucumber': 'Для КБЖУ капуста и огурец приняты поровну.',
  'soft-cheese': 'Для мягкого сыра использованы справочные значения моцареллы.',
  'fillet-unspecified': 'На фото вид филе не указан. Для шагов и КБЖУ принят вариант с куриной грудкой.',
  pepper: 'Для перца без указания цвета взяты справочные значения красного перца.',
  cabbage: 'Для КБЖУ принята белокочанная капуста.',
  'greek-yogurt': 'Для КБЖУ принят греческий йогурт 5%.',
  berries: 'Ягоды рассчитаны по среднему для клубники и черники.',
};
const cookedMassFactors = {
  chicken: 0.75, 'chicken-mince': 0.75, turkey: 0.75, 'turkey-mince': 0.78,
  'fillet-unspecified': 0.75, salmon: 0.85, shrimp: 0.85, mushrooms: 0.75,
  rice: 2.8, bulgur: 2.7, pasta: 2.4, spaghetti: 2.4, water: 0.9,
  hake: 0.85, 'chicken-thigh': 0.75, 'chicken-liver': 0.75, buckwheat: 2.7, 'porridge-water': 0.93,
};
const gramsPerUnit = { 'г': 1, 'мл': 1.03, 'шт.': 50, 'ч. л.': 4.5, 'долька': 7 };
const toGrams = (ingredient) => ingredient.amount === null ? 0 : ingredient.amount * (
  ingredient.gramsPerPiece ?? (ingredient.productId === 'protein-bar' ? 55 : gramsPerUnit[ingredient.unit])
);
const nutritionKeys = ['kcal', 'protein', 'fat', 'carbs'];

function build(recipe) {
  const { day, meal, kind, title, items } = recipe;
  const secondPart = day in partTwoPhotos;
  const ingredients = items.map(([id, amount, unit, unmeasured = 'по вкусу']) => ({
    productId: id,
    name: dietitianProducts[id][0],
    group: groups[dietitianProducts[id][1]],
    includeInShopping: id !== 'water' && id !== 'porridge-water',
    amount: amount === null ? null : amount * 2,
    minAmount: null,
    unit,
    quantity: amount === null ? unmeasured : `${amount * 2} ${unit}`,
    ...(id === 'eggs' && recipe.gramsPerEgg ? { gramsPerPiece: recipe.gramsPerEgg } : {}),
  }));
  const has = (id) => ingredients.some((ingredient) => ingredient.productId === id);
  const [methods, totalMinutes, steps] = recipe.steps
    ? [recipe.methods, recipe.totalMinutes, recipe.steps]
    : preparation(recipe);
  const nutritionTotal = Object.fromEntries(nutritionKeys.map((key, index) => [
    key,
    ingredients.reduce((sum, ingredient) => (
      sum + dietitianProducts[ingredient.productId][index + 2] * toGrams(ingredient) / 100
    ), 0),
  ]));
  const estimatedMass = ingredients.reduce((sum, ingredient) => (
    sum + toGrams(ingredient) * (cookedMassFactors[ingredient.productId] ?? 1)
  ), 0);
  const notes = Object.keys(estimationNotes).filter((id) => ingredients.some((item) => item.productId === id && item.amount !== null)).map((id) => estimationNotes[id]);
  if (kind === 'turkey-potato') notes.push('КБЖУ и покупки рассчитаны для варианта со шпинатом.');
  if (kind === 'shakshuka') notes.push('Помидоры Baresa рассчитаны по справочному аналогу. Хлеб включён.');
  if (kind === 'eggs-milk') notes.push('КБЖУ включают молоко для варианта с омлетом.');
  if (recipe.note) notes.push(recipe.note);
  const id = `dietitian-day-${day}-${meal}`;
  return {
    id, slug: id, title,
    description: kind === 'shakshuka'
      ? 'Домашняя шакшука с помидорами Baresa и зелёным перцем.'
      : `${mealLabel[meal]} из дня ${day} присланного меню.`,
    category: category[meal], day, meal: mealLabel[meal], collection: 'dietitians',
    ...(secondPart ? { dietitianPart: 2 } : {}),
    ...(recipe.partialNutrition ? { partialNutrition: true } : {}),
    servings: 2, portions: '2 порции по исходному меню',
    ingredients, steps, methods,
    equipment: ['Нож', 'Доска', 'Весы', ...new Set(methods.flatMap((method) => utensils[method] ?? [])),
      ...(steps.some((step) => /74 °C|63 °C/.test(step)) ? ['Кухонный термометр'] : [])],
    activeMinutes: recipe.activeMinutes ?? null, totalMinutes, status: 'testing',
    scaleStepQuantities: true, showServingNutrition: true, customServingWeight: true,
    nutritionTotal,
    estimatedYieldGrams: kind === 'shakshuka' ? 800 : Math.round(estimatedMass / 10) * 10,
    nutrition: Object.fromEntries(nutritionKeys.map((key) => [key, nutritionTotal[key] / 2])),
    nutritionNote: [secondPart
      ? `Оценка по отмеренным ингредиентам. Для яйца использовано ${recipe.gramsPerEgg ?? 50} г, для чайной ложки масла — 4,5 г. Добавки без количества в числах не учтены.`
      : 'Оценка по ингредиентам вместе с гарниром, хлебом и соусом из списка. Яйцо без скорлупы принято за 50 г, чайная ложка масла за 4,5 г. Неотмеренные приправы, лимонный сок и чеснок в числах не учтены.', ...notes].join(' '),
    batchNote: 'Исходные количества на человека удвоены. Вес с пометкой «готовый» отмеряется после приготовления. Крупы и паста без такой пометки приняты сухими.',
    substitutions: recipe.substitutions ?? (kind === 'turkey-potato'
      ? 'Авторский вариант — брокколи вместо шпината. Масса для выбранной закладки указана в шаге.'
      : secondPart ? 'Используйте продукты из списка и ориентиры в шагах.' : 'Продукты и варианты подачи указаны по фотографии, за исключением домашней версии шакшуки.'),
    tolerance: 'Состав перенесён из присланного меню. Индивидуальную переносимость оценивайте по знакомым продуктам и порциям.',
    storage: has('rice') || has('rice-cooked')
      ? 'Рис охладите в течение часа, уберите в холодильник и используйте за 24 часа. Разогревайте один раз до горячего центра. Салат и заправку держите отдельно.'
      : 'Остатки быстро охладите, уберите в холодильник в течение двух часов и используйте за 48 часов. Свежие овощи, соусы и слабосолёную рыбу храните отдельно по сроку на упаковке.',
    source: kind === 'shakshuka'
      ? 'Домашняя версия пользователя от 3 декабря 2026 на основе фото дня 2.'
      : `photo_${secondPart ? partTwoPhotos[day] + '_2026-12-06_19-46-22' : photos[day] + '_2026-11-27_20-18-35'}.jpg — день ${day}, ${mealLabel[meal].toLowerCase()}.`,
  };
}

export const dietitianRecipes = [...source, ...partTwo].map(build);
