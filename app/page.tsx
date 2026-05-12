import { Cases } from '@/components/cases';
import { Contact } from '@/components/contact';
import { DashboardCards } from '@/components/dashboard-cards';
import { DataSources } from '@/components/data-sources';
import { FAQ } from '@/components/faq';
import { Features } from '@/components/features';
import { Hero } from '@/components/hero';
import { Journeys } from '@/components/journeys';
import { SiteHeader } from '@/components/site-header';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Journeys />
        <DashboardCards />
        <DataSources />
        <Cases />
        <FAQ />
        <Contact />
      </main>
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-muted sm:px-8">
        © 2026 CX 2026. Prototype landing page · synthetic demo content.
      </footer>
    </>
  );
}
