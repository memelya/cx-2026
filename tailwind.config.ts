import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220',
        muted: '#5D667A',
        line: '#E6EAF2',
        ivory: '#F8F5EF',
        champagne: '#E7D8BB',
        graphite: '#121826',
        platinum: '#F3F5F9',
        accent: '#9B7C46'
      },
      boxShadow: {
        soft: '0 24px 70px rgba(15, 23, 42, 0.10)',
        card: '0 14px 40px rgba(15, 23, 42, 0.08)'
      },
      borderRadius: {
        '3xl': '2rem',
        '4xl': '2.5rem'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
