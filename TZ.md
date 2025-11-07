# ТЗ — Кухни на заказ (Иркутск) — финальный (кратко)

Этот файл — сокращённая и конкретная версия технического задания для автоматической генерации кода.

Стек: Astro (SSG) + Tailwind + DaisyUI (основной UI) + Shadcn/UI (только для интерактива, опционально).
Развертывание: Cloudflare Pages / Vercel / Netlify (CDN).

Основные правила:
- URL: pillar pages (`/kuhni/`, `/kuhni/uglovye/`, ...), project pages: `/portfolio/<slug>-irkutsk/`.
- Каждый project page — markdown с frontmatter (title, slug, meta_description, category, gallery, materials, area_m2, price_from, author, related).
- Header и Footer наследуются на всех страницах via DefaultLayout.
- Breadcrumbs отображаются на всех pillar и project страницах.
- CTA (tel:, WhatsApp link) доступны в header, hero and CTA sections.
- Images: stored in public/images/projects/, optimized (WebP/AVIF) and srcset (320/640/1024/1600).

CI/CD: GitHub Actions to build & deploy. Sitemap generated at build time.

QA: frontmatter validation, JSON-LD presence, Lighthouse targets (LCP < 2.5s, CLS < 0.1).
