import { journeys } from '@/content/site-data';

export function Journeys() {
  return (
    <section id="journeys" className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Banking journeys</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
            Аналитика не по отделам, а по реальному пути клиента
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            В банке клиентский опыт ломается на стыках: digital, скоринг, контакт-центр, отделение, персональный менеджер. CX 2026 показывает эти стыки как управляемую систему.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {journeys.map((journey) => (
            <article key={journey.name} className="rounded-[2rem] border border-line bg-white p-7 shadow-card">
              <h3 className="text-2xl font-semibold tracking-tight text-ink">{journey.name}</h3>
              <p className="mt-3 leading-7 text-muted">{journey.pain}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {journey.signals.map((signal) => (
                  <span key={signal} className="rounded-full bg-ivory px-3 py-1.5 text-xs font-medium text-accent">
                    {signal}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
