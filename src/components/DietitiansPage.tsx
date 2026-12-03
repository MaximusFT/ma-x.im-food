'use client';

import { Search, Users, Plus, Check } from 'lucide-react';
import { useState } from 'react';
import { recipes } from '@/data/recipes';
import type { Recipe } from '@/data/types';
import { RecipeCard } from './RecipeCard';
import { RecipeModal } from './RecipeModal';
import { useBasket } from './BasketProvider';

const collection = recipes.filter((recipe) => recipe.collection === 'dietitians');
const days = [...new Set(collection.map((recipe) => recipe.day))].sort((a,b)=>a-b);

export function DietitiansPage() {
  const [day, setDay] = useState(days[0] ?? 0);
  const [query, setQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const { basket, addRecipe } = useBasket();
  const search = query.trim().toLocaleLowerCase('ru-RU');
  const visible = collection.filter((recipe) => (day === 0 || recipe.day === day) && (!search || `${recipe.title} ${recipe.ingredients.map((i)=>i.name).join(' ')}`.toLocaleLowerCase('ru-RU').includes(search)));

  return <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
    <div className="max-w-3xl">
      <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-sm font-semibold text-[#15803d]"><Users size={17} /> Исходные присланные меню</span>
      <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-6xl">От диетологов</h1>
      <p className="mt-5 text-lg leading-8 text-gray-600">24 блюда с восьми фотографий. Сохранены номера дней 2, 3, 4, 5, 7, 8, 9 и 10. Состав и количества перенесены с фотографий. Шакшука во втором дне обновлена по домашнему рецепту. Закладки на двоих: исходные количества на человека удвоены. Доступны пересчёт ингредиентов и общие покупки.</p>
      <p className="mt-3 leading-7 text-gray-600">Адаптирован только способ приготовления там, где полезен Thermomix. Яйца варим отдельно на плите, жарку оставляем на сковороде. Слабосолёный лосось в тостах и овсяноблине используется как есть — запекать его не нужно.</p>
    </div>
    <section className="mt-7 rounded-3xl border border-gray-200 bg-gray-50 p-5 text-sm leading-6 text-gray-700 sm:p-6" aria-label="Как перенесены исходники">
      <h2 className="font-semibold text-gray-950">Рецепты с фотографий</h2>
      <p className="mt-2">Помидоры, лук, чеснок, грибы, молочные продукты, крупы и размеры порций сохранены. Эта коллекция не отфильтрована по Low FODMAP или личной переносимости.</p>
      <details className="mt-3"><summary className="cursor-pointer py-2 font-semibold">Как читать количества и КБЖУ</summary><div className="mt-2 space-y-3">
        <p>Пометки «готовое» сохранены для риса, булгура, кускуса, курицы и креветок. Они не заменены сухими или сырыми эквивалентами. Крупы и паста без такой пометки для инструкции приняты сухими; это рабочее допущение. Чайные ложки масла оставлены чайными ложками.</p>
        <p>В исходнике не везде уточнены состав овощей, вид филе, мягкого сыра или цвет перца. Эти детали не придуманы. Там, где данных достаточно, показаны приблизительные КБЖУ на 100 г; для остальных блюд указано, чего не хватает для расчёта.</p>
        <p>В ужине дня 4 сохранён авторский выбор: 50 г шпината или 150 г брокколи на человека. Список покупок и расчёт относятся к первому варианту — шпинату; оба количества указаны в шаге. Ориентиры времени, температура и вода для варки добавлены как технические параметры.</p>
      </div></details>
    </section>
    <nav className="mt-7 flex gap-2 overflow-x-auto pb-2" aria-label="Дни от диетологов">
      {[0,...days].map((n)=><button key={n} type="button" aria-pressed={day===n} onClick={()=>setDay(n)} className={`min-h-11 shrink-0 rounded-xl border px-4 text-sm font-semibold ${day===n?'border-green-600 bg-green-50 text-[#15803d]':'border-gray-200 bg-white text-gray-600'}`}>{n===0?'Все дни':`День ${n}`}</button>)}
    </nav>
    <label className="mt-5 block text-sm font-semibold text-gray-700" htmlFor="dietitian-search">Найти блюдо или ингредиент</label>
    <div className="relative mt-2"><Search size={19} className="pointer-events-none absolute left-4 top-4 text-gray-400" /><input id="dietitian-search" type="search" value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Например, рис или вешенки…" className="min-h-12 w-full rounded-2xl border border-gray-200 bg-white pl-12 pr-4 text-base outline-none focus:ring-2 focus:ring-green-300" /></div>
    <div className="mt-9 space-y-12">
      {days.filter((n)=>visible.some((recipe)=>recipe.day===n)).map((n)=>{
        const dayRecipes=collection.filter((recipe)=>recipe.day===n);
        const saved=dayRecipes.every((recipe)=>basket.some((item)=>item.recipeId===recipe.id && item.servings===2));
        return <section key={n} aria-labelledby={`dietitian-day-${n}`}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 id={`dietitian-day-${n}`} className="text-3xl font-semibold tracking-tight">День {n}</h2><p className="mt-2 text-sm text-gray-500">Завтрак, обед и ужин · закладки на двоих</p></div><button type="button" disabled={saved} onClick={()=>dayRecipes.forEach((recipe)=>addRecipe(recipe.id,2))} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#22c55e] px-4 text-sm font-semibold text-white hover:bg-[#16a34a] disabled:bg-green-100 disabled:text-[#15803d]">{saved?<Check size={18}/>:<Plus size={18}/>} {saved?'День в корзине':'Добавить день на двоих'}</button></div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visible.filter((recipe)=>recipe.day===n).map((recipe)=><RecipeCard key={recipe.id} recipe={recipe} onOpen={()=>setSelectedRecipe(recipe)}/>)}</div>
        </section>;
      })}
      {visible.length===0 && <p className="rounded-2xl bg-gray-50 p-6 text-gray-600">В выбранном дне ничего не найдено. Попробуйте «Все дни» или другое слово.</p>}
    </div>
    <p className="mt-10 text-sm leading-6 text-gray-500">Источник — восемь присланных фотографий меню. Дни, которых нет на фотографиях, не добавлены. Кофе и чай без добавок из подписи фотографий не включены в расчёт блюд.</p>
    {selectedRecipe && <RecipeModal recipe={selectedRecipe} onClose={()=>setSelectedRecipe(null)}/>}
  </div>;
}
