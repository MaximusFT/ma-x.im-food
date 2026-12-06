import type { Metadata } from 'next';
import { DietitiansPage } from '@/components/DietitiansPage';

export const metadata: Metadata = {
  title: 'От диетологов · Часть 1',
  description: '30 блюд из десяти дней присланного меню. Пошаговое приготовление, пересчёт ингредиентов, КБЖУ и покупки.',
};
export default function Page() { return <DietitiansPage part={1} />; }
