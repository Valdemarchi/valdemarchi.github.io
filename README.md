# Дизель Сервис Капиталка86

Сайт дизельного сервиса в Нефтеюганске: ремонт ТНВД, дизельных форсунок и систем Common Rail.
Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Supabase.

## Что внутри

- Публичные страницы: главная, услуги, цены, о нас, галерея, контакты, политика конфиденциальности.
- Формы заявки с обязательным согласием на обработку персональных данных.
- Админ-панель: заявки и управление галереей (Supabase Auth, вход по email/паролю).
- SEO: метаданные, Open Graph, JSON-LD (`AutoRepair`, FAQ, хлебные крошки), `sitemap.xml`, `robots.txt`, PWA-манифест.

## Требования

- Node.js 20.9+ (рекомендуется 22 LTS)
- Аккаунт Supabase (если нужны заявки и галерея)
- Telegram-бот (если нужны уведомления о заявках)

## Установка и запуск

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

Сайт: http://localhost:3000

Основные команды:

```bash
npm run dev        # разработка
npm run build      # production-сборка
npm run start      # запуск собранного сайта
npm run lint       # ESLint
npx tsc --noEmit   # проверка типов
```

## Переменные окружения

| Переменная | Обязательна | Назначение |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Да для production | Публичный адрес сайта, используется в canonical, Open Graph, sitemap и robots. Без протокола в конце слэша не нужен: `https://example.ru`. |
| `NEXT_PUBLIC_SUPABASE_URL` | Для заявок и галереи | URL проекта Supabase. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Для заявок и галереи | Публичный ключ Supabase (publishable/anon). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Альтернатива | Поддерживается как запасное имя, если интеграция Vercel создала ключ с этим именем. |
| `SUPABASE_SERVICE_ROLE_KEY` | Для API и админки | Service role ключ. Только на сервере, не публиковать. |
| `TG_BOT_TOKEN` | Для уведомлений | Токен Telegram-бота. |
| `TG_CHAT_ID` | Для уведомлений | ID чата, куда приходят заявки. |

Если Supabase/Telegram не настроены, сайт продолжает работать: формы отвечают успешно, но заявки не сохраняются и не отправляются.

Supabase: таблицы `leads` и `gallery`, публичный bucket `gallery` в Storage. Готовый SQL — `supabase/schema.sql` (выполнить в Supabase → SQL Editor).

## Подключение Supabase к Vercel

Вариант 1 — интеграция из Vercel Marketplace:

1. Vercel → проект → вкладка **Storage** → **Create Database** / **Marketplace** → **Supabase**.
2. Подключите существующий проект Supabase или создайте новый.
3. Интеграция добавит переменные окружения автоматически. Проверьте, что есть `NEXT_PUBLIC_SUPABASE_URL` и ключ (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` или `NEXT_PUBLIC_SUPABASE_ANON_KEY`) — код поддерживает оба имени.
4. Выполните `supabase/schema.sql` в SQL Editor.
5. Сделайте **Redeploy** (переменные применяются только к новой сборке).

Вариант 2 — вручную:

1. Supabase → Project Settings → API: скопируйте Project URL, publishable/anon key и service_role key.
2. Vercel → Project → **Settings → Environment Variables**: добавьте переменные для Production, Preview и Development.
3. Добавьте `NEXT_PUBLIC_SITE_URL` с реальным доменом.
4. Выполните `supabase/schema.sql` и сделайте Redeploy.

Пользователя для входа в админку создайте в Supabase → Authentication → Users.

## Деплой

Проект рассчитан на хостинг с Node.js (Vercel, Timeweb Cloud и т. п.). GitHub Pages не подходит: используются API-маршруты, Supabase Auth и серверный proxy.

1. Задайте переменные окружения в панели хостинга.
2. Обязательно укажите реальный домен в `NEXT_PUBLIC_SITE_URL` **до сборки** — иначе canonical и sitemap будут указывать на значение по умолчанию.
3. Выполните сборку и запуск (`npm run build` + `npm run start`) или подключите репозиторий к Vercel.

## Где что менять

- Контакты, адрес, часы, ссылки на карты и отзывы — `lib/site.ts`.
- Метаданные сайта и Open Graph — `app/layout.tsx`.
- JSON-LD — `lib/schema.ts`, подключение в `app/(site)/layout.tsx` и на страницах.
- Карта сайта и robots — `app/sitemap.ts`, `app/robots.ts`.
- Политика конфиденциальности — `app/(site)/privacy/page.tsx`. Перед публикацией проверьте реквизиты оператора и дату.
- Фотографии работ — `public/` или через админ-панель (Supabase Storage).
- Цены — `app/(site)/prices/page.tsx` (сейчас без конкретных сумм, добавьте реальные).

## Админ-панель

- Вход: `/admin/login`
- Заявки: `/admin`
- Галерея: `/admin/gallery`

Пользователя создайте в Supabase Authentication. Страницы админки закрыты от индексации и защищены proxy-редиректом.
