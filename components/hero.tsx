import { ArrowUpRight, BarChart3, ShieldCheck, Siren } from 'lucide-react';
import { metrics, site } from '@/content/site-data';

export function Hero() {
  return (
    <section id="top" className="overflow-hidden px-5 pb-16 pt-14 sm:px-8 lg:pb-24 lg:pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.02fr_.98fr]">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-champagne/70 bg-white/60 px-4 py-2 text-sm font-medium text-accent shadow-sm">
            {site.eyebrow}
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl">
            Клиентский опыт в банке — от жалобы до влияния на выручку
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            {site.description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#demo" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-graphite px-7 py-4 font-semibold text-white shadow-soft transition hover:-translate-y-0.5">
              Посмотреть banking dashboard <ArrowUpRight size={18} />
            </a>
            <a href="#journeys" className="focus-ring inline-flex items-center justify-center rounded-full border border-line bg-white/70 px-7 py-4 font-semibold text-ink transition hover:bg-white">
              Банковские сценарии
            </a>
          </div>
          <p className="mt-5 max-w-xl text-xs leading-5 text-muted">{site.note}</p>
        </div>

        <div id="demo" className="relative">
          <div className="absolute -inset-6 rounded-[3rem] bg-champagne/40 blur-3xl" />
          <div className="dashboard-grid relative rounded-[2rem] border border-white bg-white/75 p-4 shadow-soft backdrop-blur-xl sm:p-6">
            <div className="rounded-[1.5rem] bg-graphite p-5 text-white sm:p-6">
              <div className="mb-7 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white/55">Executive CX Risk Radar</p>
                  <p className="text-3xl font-semibold tracking-tight">Banking health: 82.6</p>
                </div>
                <div className="rounded-full bg-white/10 p-3"><BarChart3 aria-hidden size={24} /></div>
              </div>
              <div className="grid gap-3 sm:grid-cols-[1.1fr_.9fr]">
                <div className="h-44 rounded-3xl bg-gradient-to-br from-champagne/90 via-white/70 to-accent/40 p-4">
                  <div className="flex h-full items-end gap-2" aria-label="Демонстрационный банковский график">
                    {[58, 42, 66, 38, 74, 63, 51, 84].map((h, i) => (
                      <span key={i} className="flex-1 rounded-t-xl bg-graphite/80" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {['Mobile bank login', 'Loan application KYC', 'Premium RM response'].map((risk, index) => (
                    <div key={risk} className="rounded-2xl bg-white/10 p-3">
                      <div className="flex items-center gap-2 text-sm text-white/70"><Siren size={15} /> Risk #{index + 1}</div>
                      <p className="mt-1 font-medium">{risk}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-3xl border border-line bg-white p-5">
                  <p className="text-sm text-muted">{metric.label}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-ink">{metric.value}</p>
                  <p className="mt-1 text-sm text-muted">{metric.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-3xl bg-ivory p-4 text-sm text-muted">
              <ShieldCheck className="text-accent" aria-hidden size={20} /> Banking-grade: RBAC · audit trail · aggregated executive views
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
