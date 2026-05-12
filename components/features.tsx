import { CheckCircle2 } from 'lucide-react';
import { features } from '@/content/site-data';

export function Features() {
  return (
    <section id="платформа" className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Платформа</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">Из банковских silos — в управляемую картину клиентского опыта</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="rounded-3xl border border-line bg-white/75 p-6 shadow-card">
                <CheckCircle2 className="mb-5 text-accent" aria-hidden />
                <p className="text-lg font-medium leading-7 text-ink">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
