import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ebony: '#0C0C0C',
        mahogany: '#510A21',
        saffron: '#FFB400',
        ivory: '#F9F6EE'
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      boxShadow: {
        glow: '0 25px 45px -15px rgba(255, 180, 0, 0.45)'
      },
      backgroundImage: {
        'pattern-kumari': "url('https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1600&q=80')"
      }
    }
  },
  plugins: [typography]
};

export default config;
