import type { Metadata } from 'next';
import { RecipeCard } from '@/components/RecipeCard';
import { homeDesserts } from '@/data/recipes';

export const metadata: Metadata = {
  title: 'Десерты — ma-x.im',
  description: 'Домашние десерты и сладкая выпечка.',
};

export default function Page() {
  return (
    <div id="desserts" className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
      <h1 className="text-4xl font-medium tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">Десерты</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {homeDesserts.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}
      </div>
    </div>
  );
}
