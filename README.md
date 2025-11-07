# Demo: Кухни на заказ — Иркутск (design & i18n)

Что сделано:
- Дизайн: светлый минимализм, Tailwind + DaisyUI.
- Переводы: RU/EN реализованы через JSON + клиентский рантайм (`/public/js/i18n.js`).
- Breadcrumbs: компонент `src/components/Breadcrumbs.astro` + JSON-LD injection.
- SEO: meta title/description, Open Graph tags, basic WebSite JSON-LD.
- Placeholder images: `public/images/placeholder{1..8}.svg`

Как запустить:
1. Установите Node 18+.
2. `npm install`
3. `npm run dev` — открыть `http://localhost:3000`

Дальше можно: добавить sitemap plugin, подключить image-optimization, подключить webhook для формы.
