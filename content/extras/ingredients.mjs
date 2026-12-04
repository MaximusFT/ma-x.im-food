const groups = {
  veg: 'Овощи и зелень',
  fruit: 'Фрукты и ягоды',
  meat: 'Мясо и птица',
  fish: 'Рыба',
  dairy: 'Молочные и безлактозные продукты',
  dry: 'Крупы и сухие продукты',
  spice: 'Масла и приправы',
  eggs: 'Яйца',
  water: 'Не учитывать',
};

export function item(productId, name, group, amount = null, unit = null, quantity = 'количество не уточнено', minAmount = null) {
  return {
    productId,
    name,
    group: groups[group],
    amount,
    unit,
    quantity: amount === null ? quantity : `${minAmount === null ? '' : `${minAmount}–`}${amount} ${unit}`,
    minAmount,
    includeInShopping: productId !== 'water',
  };
}
