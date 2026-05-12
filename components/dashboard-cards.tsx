import { Activity, MessageSquareText, TrendingUp } from 'lucide-react';
import { dashboards } from '@/content/site-data';

const icons = [MessageSquareText, Activity, TrendingUp];

export function DashboardCards() {
  return (
    <section id="дашборды" className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-graphite p-6 text-white sm:p-10 lg:p-14">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-champagne">Dashboard suite</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Три уровня аналитики: эмоции, путь, деньги</h2>
          <p className="mt-5 text-lg leading-8 text-white/65">CX 2026 помогает не просто смотреть отчёты, а видеть, какие точки опыта влияют на лояльность, повторные покупки и отток.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {dashboards.map((card, index) => {
            const Icon = icons[index];
            return (
              <article key={card.title} className="rounded-3xl border border-white/10 bg-white/[0.06] p-7">
                <Icon className="text-champagne" aria-hidden size={28} />
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">{card.title}</h3>
                <p className="mt-3 leading-7 text-white/65">{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
