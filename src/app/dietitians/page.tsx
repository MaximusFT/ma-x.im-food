import type { Metadata } from 'next';
import { DietitiansPage } from '@/components/DietitiansPage';

export const metadata: Metadata = {
  title: 'От диетологов — исходные рецепты на двоих',
  description: '30 блюд из десяти дней присланного меню. Пошаговое приготовление, пересчёт ингредиентов, КБЖУ и покупки.',
};
export default function Page() { return <DietitiansPage />; }
