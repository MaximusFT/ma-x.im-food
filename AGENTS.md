<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# ma-x.im recipes

- Next.js App Router, TypeScript, Tailwind CSS 4.
- Полный статический экспорт в `out/`; не добавлять серверные маршруты, cookies или базу данных без отдельного решения пользователя.
- Деплой планируется на Railway Static Hosting.
- Сохранять визуальный стиль ma-x.im: белый фон, графитовый текст, зелёный акцент `#22c55e`, мягкие границы и скругления.
- Проектировать mobile-first; главный сценарий — список покупок на телефоне в магазине.
- Рецепты лежат в `content/approved/*.md`; `scripts/generate-recipes.mjs` создаёт `src/generated/recipes.json`.
- Не редактировать сгенерированный JSON вручную.
- Корзина и покупки остаются локальными и хранятся через `BasketProvider` в `localStorage`.
- После изменений запускать `npm run build`; prebuild сам обновит и проверит данные рецептов.
- Для web manifest использовать статический `public/manifest.webmanifest`: генерируемый `app/manifest.ts` в Next.js 16 требует дополнительной static route-конфигурации при `output: 'export'`.
- ESLint использует flat config Next.js 16 и явно игнорирует `.next/`, `out/` и `src/generated/`; без этих исключений `eslint .` сканирует результаты сборки и работает неоправданно долго.
- Версии `next` и `eslint-config-next` держать одинаковыми; смешивание 15.x и 16.x ломает импорт flat config.

## Постоянный стандарт карточек рецептов

- Для каждого нового или обновляемого рецепта указывать исходный выход и масштабируемую закладку. Для продуктов, где это важно, подписывать сырой, сухой, отцеженный или готовый вес. Сохранять состав и единицы из источника. Неуказанные количества помечать отдельно, а рабочие ориентиры явно подписывать.
- В каждом шаге, где отмеряют или добавляют ингредиент, показывать его актуальное количество рядом с названием через ссылку на строку ингредиентов (например, `{{product-id}}`) и `scaleStepQuantities`. Один выбранный размер закладки должен обновлять список, шаги и покупки. Время, температура и скорость требуют собственной проверки.
- Для каждой карточки считать КБЖУ по ингредиентам и показывать их на 100 г готового блюда и на порцию. Использовать `nutritionTotal`, `estimatedYieldGrams`, `showServingNutrition` и `customServingWeight`, чтобы можно было ввести вес всей готовой закладки и вес своей порции. Ориентировочный выход и допущения подписывать. Если данных о части блюда нет, явно указывать, что исключено из оценки.
- Писать шаги в порядке приготовления и включать ориентир времени, температуру и признак готовности там, где они нужны. TM6 использовать там, где он упрощает работу. Для шага TM6 указать время, температуру или отсутствие нагрева, скорость, направление, аксессуар и положение мерного стаканчика. Для остальных шагов использовать плиту, сковороду или духовку по задаче. Аэрогриль исключён.
- Перед публикацией сверять ингредиенты с шагами и покупками. Проверять изменение порций через кнопки и пересчёт по ингредиенту, обновление количеств в тексте, КБЖУ на 100 г и на заданный вес порции.
