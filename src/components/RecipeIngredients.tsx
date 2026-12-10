import type { Recipe } from '@/data/types';
import { formatEggPowderAlternative, formatIngredientQuantity } from '@/lib/format';

export function RecipeIngredients({ recipe, servings }: { recipe: Recipe; servings: number }) {
  return (
    <ul className="divide-y divide-gray-100">
      {recipe.ingredients.map((ingredient, index) => {
        const eggAlternative = formatEggPowderAlternative(ingredient, recipe, servings);
        return (
          <li key={`${ingredient.productId}-${index}`} className="py-4">
            <div className="flex items-start justify-between gap-5">
              <span className="text-gray-800">{ingredient.name}</span>
              <strong className="shrink-0 font-semibold text-gray-950">
                {formatIngredientQuantity(ingredient, servings, recipe.servings)}
              </strong>
            </div>
            {eggAlternative && <p className="mt-1 text-sm leading-5 text-gray-600">{eggAlternative}</p>}
          </li>
        );
      })}
    </ul>
  );
}
