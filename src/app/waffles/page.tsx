import type { Metadata } from 'next';
import { RecipeCard } from '@/components/RecipeCard';
import { waffles } from '@/data/recipes';

export const metadata: Metadata = {
  title: 'Вафли — ma-x.im',
  description: 'Сладкие и несладкие рецепты для вафельницы с замесом в Thermomix TM6.',
};

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
      <h1 className="text-4xl font-medium tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">Вафли</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {waffles.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            href={recipe.collection === 'waffles' ? undefined : `/recipes/${recipe.slug}?from=waffles`}
          />
        ))}
      </div>
    </div>
  );
}
