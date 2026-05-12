import { Database, LockKeyhole } from 'lucide-react';
import { dataSources, governance } from '@/content/site-data';

export function DataSources() {
  return (
    <section id="data" className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <div className="rounded-[2.5rem] bg-graphite p-8 text-white shadow-soft sm:p-10">
          <Database className="text-champagne" aria-hidden size={32} />
          <h2 className="mt-6 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Источники данных, которые реально есть в банке</h2>
          <p className="mt-5 text-lg leading-8 text-white/65">
            Платформа не просит “идеальные данные”. Она собирает CX-картину из CRM, DWH, контакт-центра, мобильного банка, жалоб и опросов.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {dataSources.map((source) => (
              <div key={source} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm text-white/80">
                {source}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[2.5rem] border border-line bg-white p-8 shadow-card sm:p-10">
          <LockKeyhole className="text-accent" aria-hidden size={32} />
          <h2 className="mt-6 text-3xl font-semibold tracking-[-0.035em] text-ink">Banking-grade governance</h2>
          <div className="mt-7 space-y-4">
            {governance.map((item) => (
              <div key={item} className="rounded-2xl bg-ivory p-5 leading-7 text-muted">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
