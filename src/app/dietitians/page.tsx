import type { Metadata } from 'next';
import { DietitiansPage } from '@/components/DietitiansPage';

export const metadata: Metadata = {
  title: 'От диетологов — исходные рецепты на двоих',
  description: '21 блюдо с присланных фотографий: оригинальный состав и количества, адаптация только приготовления для Thermomix TM6, духовки и сковороды.',
};
export default function Page() { return <DietitiansPage />; }
