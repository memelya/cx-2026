import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'CX 2026 — дашборды и аналитика клиентского опыта',
  description: 'Banking CX-платформа: NPS, CSI, CSAT, CES, жалобы, контакт-центр, мобильный банк, отделения и операционные SLA в одном executive dashboard.',
  openGraph: {
    title: 'CX 2026 — банковская аналитика клиентского опыта',
    description: 'Единый слой CX-аналитики для банков: digital banking, контакт-центр, жалобы, отделения и премиальное обслуживание.',
    type: 'website',
    locale: 'ru_RU'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
