import type { Metadata } from 'next';
import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { AppProviders } from '../components/providers/AppProviders';
import { getSessionUser } from '../lib/auth';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'La Docce Kathmandu | Italian Luxury Dining',
  description:
    'Premium Italian restaurant in Kathmandu blending Tuscan finesse with Nepali terroir. Discover artisanal pizzas, handcrafted pastas, and immersive dining experiences.',
  keywords: [
    'Italian restaurant Kathmandu',
    'luxury dining Nepal',
    'artisanal pizza',
    'fine dining',
    'La Docce'
  ],
  openGraph: {
    title: 'La Docce Kathmandu',
    description:
      'Experience couture Italian dining with Himalayan soul. Reserve your table at Kathmandu\'s luxurious La Docce.',
    url: 'https://agentic-f2c6dc29.vercel.app',
    siteName: 'La Docce Kathmandu',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  alternates: {
    canonical: 'https://agentic-f2c6dc29.vercel.app'
  }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  const minimalUser = user ? { id: user.id, name: user.name } : null;

  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen bg-ebony font-body text-ivory">
        <AppProviders>
          <Header user={minimalUser} />
          <main className="pt-32">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
