import { cases } from '@/content/site-data';

export function Cases() {
  return (
    <section id="кейсы" className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Synthetic cases</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">Демонстрационные сценарии для B2B, ритейла и финансов</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted">Эти кейсы — placeholders для первого прототипа. Их можно заменить реальными историями после интервью и пилота.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cases.map((item) => (
            <article key={item.company} className="rounded-[2rem] border border-line bg-white p-7 shadow-card">
              <p className="text-sm text-muted">{item.company}</p>
              <h3 className="mt-5 text-4xl font-semibold tracking-tight text-ink">{item.result}</h3>
              <p className="mt-5 leading-7 text-muted">{item.context}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
