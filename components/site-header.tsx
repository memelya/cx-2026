import { site } from '@/content/site-data';

const nav = ['Платформа', 'Дашборды', 'Кейсы', 'FAQ'];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-ivory/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="focus-ring flex items-center gap-3 rounded-full" aria-label="На главную">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-graphite text-sm font-semibold text-champagne">CX</span>
          <span className="font-semibold tracking-tight text-ink">{site.name}</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex" aria-label="Главная навигация">
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="focus-ring rounded-full transition hover:text-ink">
              {item}
            </a>
          ))}
        </nav>
        <a href="#demo" className="focus-ring rounded-full bg-graphite px-5 py-2.5 text-sm font-medium text-white shadow-card transition hover:-translate-y-0.5 hover:bg-ink">
          Демо-дэшборд
        </a>
      </div>
    </header>
  );
}
