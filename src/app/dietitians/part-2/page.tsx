import type { Metadata } from 'next';
import { DietitiansPage } from '@/components/DietitiansPage';

export const metadata: Metadata = {
  title: 'От диетологов · Часть 2',
  description: 'Дни 11–20 присланного меню. Пошаговые рецепты, пересчёт ингредиентов и КБЖУ.',
};

export default function Page() {
  return <DietitiansPage part={2} />;
}
