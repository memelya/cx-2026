import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'CX 2026 — дашборды и аналитика клиентского опыта',
  description: 'Premium SaaS-платформа для CX-аналитики: NPS, CSAT, CES, отзывы, обращения и операционные метрики в одном executive dashboard.',
  openGraph: {
    title: 'CX 2026 — аналитика клиентского опыта',
    description: 'Единый слой аналитики клиентского опыта для руководителей и CX-команд.',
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
