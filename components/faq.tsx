import { faq } from '@/content/site-data';

export function FAQ() {
  return (
    <section id="faq" className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">FAQ</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">Вопросы перед пилотом</h2>
        </div>
        <div className="space-y-4">
          {faq.map((item) => (
            <details key={item.q} className="group rounded-3xl border border-line bg-white p-6 shadow-card">
              <summary className="cursor-pointer list-none text-lg font-semibold text-ink marker:hidden">{item.q}</summary>
              <p className="mt-4 leading-7 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
