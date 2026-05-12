export function Contact() {
  return (
    <section className="px-5 pb-16 pt-8 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-line bg-white p-8 shadow-soft sm:p-12 lg:p-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Next step</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">Готово для подключения реального CTA</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">Сейчас кнопка ведёт к демо-блоку. Когда решим канал — подключим форму заявки, Telegram, CRM webhook или запись на демо.</p>
          </div>
          <div className="rounded-3xl bg-ivory p-6">
            <p className="font-semibold text-ink">Рекомендуемый CTA</p>
            <p className="mt-3 text-muted">“Запросить executive demo” — хорошо подходит premium SaaS-аудитории и не выглядит агрессивно.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
