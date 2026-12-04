import { item } from './ingredients.mjs';

const eggs = (n) => item('eggs', 'Яйца', 'eggs', n, 'шт.');
const grams = (id, name, group, n) => item(id, name, group, n, 'г');
const flour = (n) => grams('wheat-flour', 'Пшеничная мука', 'dry', n);
const milk = (n, unit = 'г') => item('whole-milk', 'Молоко 3,2%', 'dairy', n, unit);
const butter = (n) => grams('butter', 'Сливочное масло', 'dairy', n);
const sugar = (n) => grams('sugar', 'Сахар', 'dry', n);
const powder = (n) => grams('baking-powder', 'Разрыхлитель', 'dry', n);
const cheese = (n) => grams('gouda', 'Полутвёрдый сыр, например гауда', 'dairy', n);
const riceFlour = (n) => grams('rice-flour', 'Рисовая мука', 'dry', n);
const cornFlour = (n) => grams('corn-flour', 'Кукурузная мука', 'dry', n);
const applesauce = (n) => grams('unsweetened-applesauce', 'Яблочное пюре без сахара', 'fruit', n);
const toTaste = (id, name) => item(id, name, 'spice', null, null, 'по вкусу');
const erythritol = toTaste('erythritol', 'Эритритол');

const cold = 'Без нагрева, обычное вращение, мерный стаканчик установлен.';
const stir = (text, seconds = 15, speed = 4) => `В чаше TM6 ${text}: ${seconds} секунд / скорость ${speed}. ${cold}`;
const melt = 'В чаше TM6 растопить сливочное масло ({{butter}}) 2–3 минуты / 60 °C / обычное вращение / скорость 1. Мерный стаканчик установлен. Если остались кусочки, повторить 30 секунд и дать маслу немного остыть.';
const bake = 'Разогреть вафельницу по инструкции к модели. Выпекать порциями до золотистого цвета и готовой середины. Первую вафлю проверить через 4–5 минут, затем подобрать время для своей вафельницы.';
const finish = (step) => [step, bake];
const screenshot = 'Состав и выход с присланных скриншотов описания видео. Замес адаптирован для TM6.';
const note = 'Состав из присланной заметки. Замес адаптирован для TM6.';

function waffle(id, title, servings, ingredients, steps, details = {}) {
  const { estimatedCount, ...recipeDetails } = details;
  return {
    id: `waffles-${id}`,
    slug: `waffles-${id}`,
    title,
    description: 'Замес в TM6, выпечка в вафельнице.',
    category: 'Десерты',
    collection: 'waffles',
    status: 'testing',
    day: 0,
    servings,
    portions: estimatedCount ? `Около ${servings} шт. · ориентир для пересчёта` : `${servings} шт. по исходнику`,
    activeMinutes: 10,
    totalMinutes: 35,
    equipment: ['Чаша TM6', 'Вафельница', 'Лопатка'],
    methods: ['Thermomix', 'Вафельница'],
    ingredients,
    steps,
    scaleStepQuantities: true,
    storage: 'Готовые вафли остудить на решётке. В течение двух часов убрать в холодильник; использовать в течение двух дней или заморозить порционно. Для подачи можно прогреть в вафельнице.',
    substitutions: 'Обычные молочные продукты можно заменить безлактозными аналогами той же жирности.',
    tolerance: 'Пробный домашний рецепт. Ориентируйтесь на переносимость ингредиентов.',
    source: screenshot,
    batchNote: estimatedCount
      ? 'Выход в источнике не виден или не указан. Количество вафель — рабочий ориентир, оно зависит от размера ячеек.'
      : 'Одна базовая порция соответствует одной вафле при выходе из исходника. Размер партии и время выпечки зависят от вафельницы.',
    ...recipeDetails,
  };
}

export const waffleRecipes = [
  waffle('classic', 'Базовые вафли на молоке', 8,
    [eggs(3), butter(75), sugar(100), milk(250), flour(250)],
    [melt, ...finish(stir('добавить яйца ({{eggs}}), сахар ({{sugar}}), молоко ({{whole-milk}}) и муку ({{wheat-flour}}), смешать до однородности', 20))]),

  waffle('curd-wheat', 'Творожные вафли на пшеничной муке', 6,
    [grams('curd-5', 'Творог около 5%', 'dairy', 180), eggs(2), flour(120), sugar(40), powder(3), milk(120), butter(50)],
    [melt,
      stir('добавить творог ({{curd-5}}), яйца ({{eggs}}), сахар ({{sugar}}) и молоко ({{whole-milk}}), смешать', 20, 5),
      ...finish(stir('всыпать муку ({{wheat-flour}}) и разрыхлитель ({{baking-powder}}), перемешать'))]),

  waffle('pumpkin', 'Тыквенные вафли', 7,
    [grams('pumpkin-puree', 'Тыквенное пюре без добавок', 'veg', 250), flour(200), sugar(40), eggs(3), powder(10),
      item('sour-cream-18', 'Сметана 18%', 'dairy', 3, 'ст. л.')],
    [stir('смешать готовое тыквенное пюре ({{pumpkin-puree}}), яйца ({{eggs}}), сахар ({{sugar}}) и сметану ({{sour-cream-18}})'),
      ...finish(stir('добавить муку ({{wheat-flour}}) и разрыхлитель ({{baking-powder}}), перемешать'))]),

  waffle('potato', 'Картофельные вафли с сыром', 6,
    [grams('mashed-potatoes', 'Готовое картофельное пюре', 'veg', 360), milk(150), eggs(2), flour(100), butter(50), cheese(50)],
    [stir('измельчить сыр ({{gouda}}) и переложить в миску', 8, 7), melt,
      ...finish(stir('добавить готовое остывшее пюре ({{mashed-potatoes}}), молоко ({{whole-milk}}), яйца ({{eggs}}), муку ({{wheat-flour}}) и измельчённый сыр, недолго смешать', 15, 3))],
    { category: 'Закуски', substitutions: 'Для расчёта взято пюре из варёного картофеля без добавок. С молоком и маслом в самом пюре КБЖУ будут другими.' }),

  waffle('lentil', 'Чечевичные вафли с вялеными томатами', 5,
    [grams('red-lentils', 'Красная чечевица, сухая', 'dry', 40), grams('oats', 'Овсяные хлопья', 'dry', 100),
      flour(60), eggs(3), milk(80, 'мл'), powder(3), grams('sun-dried-tomatoes', 'Вяленые томаты без масла', 'veg', 30), toTaste('smoked-paprika', 'Копчёная паприка')],
    ['Промыть чечевицу ({{red-lentils}}), отварить до мягкости по упаковке, слить воду и остудить. Нарезать томаты ({{sun-dried-tomatoes}}) или измельчить их на этапе замеса.',
      stir('измельчить овсяные хлопья ({{oats}}) в сухой чаше', 15, 9),
      ...finish(stir('добавить варёную чечевицу, томаты, муку ({{wheat-flour}}), яйца ({{eggs}}), молоко ({{whole-milk}}), разрыхлитель ({{baking-powder}}) и копчёную паприку ({{smoked-paprika}}), перемешать', 20, 5))],
    { category: 'Закуски', totalMinutes: 50, equipment: ['Чаша TM6', 'Кастрюля', 'Вафельница', 'Лопатка'],
      substitutions: 'Для расчёта приняты сухая чечевица и вяленые томаты без масла. Для томатов в масле берите вес после стекания и сверяйте КБЖУ с упаковкой.' }),

  waffle('broccoli', 'Вафли из брокколи с сыром', 12,
    [grams('broccoli', 'Брокколи', 'veg', 600), eggs(4), cheese(100), flour(150), powder(10), grams('olive-oil', 'Оливковое масло', 'spice', 15)],
    [stir('измельчить сыр ({{gouda}}) и переложить в миску', 8, 7),
      'Разобрать брокколи ({{broccoli}}) на соцветия. В чашу влить 500 г воды для пара. Установить Varoma, оставив отверстия открытыми. Готовить 17–20 минут / Varoma / обычное вращение / скорость 1. Мерный стаканчик снят. Проверить мягкость, обсушить брокколи, слить воду из чаши и дать соцветиям немного остыть.',
      stir('измельчить обсушенную брокколи', 10, 5),
      ...finish(stir('добавить яйца ({{eggs}}), измельчённый сыр, муку ({{wheat-flour}}), разрыхлитель ({{baking-powder}}) и оливковое масло ({{olive-oil}}), перемешать', 20, 4))],
    { category: 'Закуски', totalMinutes: 60, equipment: ['Чаша TM6', 'Varoma', 'Вафельница', 'Лопатка'],
      methods: ['Thermomix', 'Varoma', 'Вафельница'], substitutions: 'Можно взять замороженные соцветия, приготовить до мягкости и хорошо обсушить.' }),

  waffle('peanut', 'Арахисовые вафли', 8,
    [grams('peanut', 'Арахисовая паста без добавок', 'dry', 70), eggs(2), milk(240, 'мл'), sugar(80), butter(30), flour(180), powder(3)],
    [melt, ...finish(stir('добавить арахисовую пасту ({{peanut}}), яйца ({{eggs}}), молоко ({{whole-milk}}), сахар ({{sugar}}), муку ({{wheat-flour}}) и разрыхлитель ({{baking-powder}}), смешать', 20, 5))]),

  waffle('chicken', 'Куриные вафли с сыром', 5,
    [grams('chicken-breast', 'Куриное филе', 'meat', 250), eggs(4), grams('olive-oil', 'Оливковое масло', 'spice', 50),
      milk(80), riceFlour(120), cheese(100), toTaste('herbes-de-provence', 'Прованские травы')],
    [stir('измельчить сыр ({{gouda}}) и переложить в миску', 8, 7),
      stir('измельчить охлаждённое куриное филе ({{chicken-breast}}), нарезанное кубиками', 10, 7),
      stir('добавить яйца ({{eggs}}), масло ({{olive-oil}}), молоко ({{whole-milk}}), рисовую муку ({{rice-flour}}), сыр и прованские травы ({{herbes-de-provence}}), смешать', 20, 4),
      'Выпекать небольшими порциями в разогретой вафельнице. Проверить термометром самую толстую часть каждой партии: в центре должно быть не менее 74 °C. Вымыть чашу, крышку, нож и лопатку после сырой курицы.'],
    { category: 'Закуски', equipment: ['Чаша TM6', 'Вафельница', 'Лопатка', 'Термометр'],
      description: 'Несладкие вафли из куриного филе с гаудой. Филе измельчается в TM6.' }),

  waffle('silken-tofu', 'Веганские вафли с шелковым тофу', 5,
    [grams('silken-tofu', 'Шелковый тофу', 'dry', 200), applesauce(70), grams('lemon', 'Лимонный сок', 'fruit', 10), cornFlour(30),
      riceFlour(50), grams('sunchoke-syrup', 'Сироп топинамбура', 'dry', 60), grams('plant-milk', 'Растительное молоко', 'dry', 20), powder(3)],
    [stir('смешать тофу ({{silken-tofu}}), яблочное пюре ({{unsweetened-applesauce}}), лимонный сок ({{lemon}}), сироп топинамбура ({{sunchoke-syrup}}) и растительное молоко ({{plant-milk}})', 20, 5),
      ...finish(stir('добавить кукурузную муку ({{corn-flour}}), рисовую муку ({{rice-flour}}) и разрыхлитель ({{baking-powder}}), смешать'))],
    { estimatedCount: true, substitutions: 'Для расчёта принято несладкое соевое молоко. Для сиропа топинамбура использована этикетка Ummly, у других марок показатели отличаются.' }),

  waffle('applesauce-oat', 'Сладкие яблочные вафли', 7,
    [eggs(2), erythritol, applesauce(300), grams('oat-flour', 'Овсяная мука', 'dry', 150), riceFlour(50), powder(5), toTaste('vanillin', 'Ванилин')],
    [stir('соединить яйца ({{eggs}}), эритритол ({{erythritol}}) и яблочное пюре ({{unsweetened-applesauce}})'),
      ...finish(stir('добавить овсяную муку ({{oat-flour}}), рисовую муку ({{rice-flour}}), разрыхлитель ({{baking-powder}}) и ванилин ({{vanillin}}), смешать'))],
    { source: note, estimatedCount: true, substitutions: 'В заметке вес разрыхлителя не указан. Для первой закладки принят ориентир 5 г, сверяйтесь с дозировкой на упаковке.' }),

  waffle('chocolate-curd', 'Шоколадные вафли с мягким творогом', 4,
    [eggs(2), erythritol, grams('soft-curd-5', 'Мягкий творог около 5%', 'dairy', 100),
      grams('coconut-flour', 'Кокосовая мука', 'dry', 10), riceFlour(10), cornFlour(10), grams('cocoa', 'Какао без сахара', 'dry', 10), powder(3)],
    [`Установить бабочку, добавить яйца ({{eggs}}) и эритритол ({{erythritol}}). Взбивать 2 минуты / скорость 3,5 до пены. ${cold} Снять бабочку.`,
      ...finish(stir('добавить мягкий творог ({{soft-curd-5}}), кокосовую ({{coconut-flour}}), рисовую ({{rice-flour}}) и кукурузную муку ({{corn-flour}}), какао ({{cocoa}}) и разрыхлитель ({{baking-powder}}), кратко перемешать', 10, 3))],
    { source: note, estimatedCount: true, equipment: ['Чаша TM6', 'Бабочка', 'Вафельница', 'Лопатка'],
      substitutions: 'В заметке указано 30 г смеси трёх видов муки. Как отправную точку взяты равные доли и 3 г разрыхлителя. При другом составе смеси КБЖУ изменятся.' }),

  waffle('cheese-spinach', 'Сырные вафли со шпинатом', 4,
    [cheese(160), eggs(1), grams('spinach', 'Шпинат', 'veg', 50), item('corn-flour', 'Кукурузная мука', 'dry', 2, 'ст. л.'),
      item('rice-flour', 'Рисовая мука, приблизительно', 'dry', 1, 'ст. л.'), item('kefir', 'Кефир 2%', 'dairy', 75, 'мл')],
    [stir('измельчить сыр ({{gouda}})', 8, 7),
      ...finish(stir('добавить яйцо ({{eggs}}), шпинат ({{spinach}}), кукурузную муку ({{corn-flour}}), рисовую муку ({{rice-flour}}) и кефир ({{kefir}}), перемешать', 20, 5))],
    { source: note, estimatedCount: true, category: 'Закуски' }),
];
