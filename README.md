# CX 2026

Premium SaaS landing page for “дашборды и аналитика клиентского опыта”.

## Стек

- Next.js
- TypeScript
- Tailwind CSS
- Lucide React

## Что внутри

- Hero с executive dashboard mockup
- Блок преимуществ платформы
- Dashboard suite: Voice of Customer, Journey Health, Revenue Impact
- Synthetic demo cases
- FAQ
- CTA-зона без реальной отправки формы

> Метрики, кейсы и отзывы/результаты в проекте являются synthetic placeholders для прототипа.

## Запуск

```bash
npm install
npm run dev
```

Открыть: http://localhost:3000

## Проверка production build

```bash
npm run build
```

## Deploy на GitHub Pages

Проект подготовлен для публикации как статический сайт на GitHub Pages.

Ожидаемый URL после публикации:

```text
https://maxemel223.github.io/cx-2026/
```

Workflow: `.github/workflows/pages.yml`.

Для GitHub Pages build запускается так:

```bash
GITHUB_PAGES=true npm run build
```

## Git workflow

Рекомендуемые ветки:

- `main` — стабильная версия
- `dev` — рабочая версия
- `feature/*` — изменения

Перед push/deploy нужно подтвердить repository, branch и команду push.
