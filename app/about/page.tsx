import Image from 'next/image';
import { SectionTitle } from '../../components/ui/SectionTitle';

const team = [
  {
    name: 'Chef Alessandra Romano',
    role: 'Executive Chef',
    bio: 'Milan-trained chef weaving regional Italian recipes with the vibrancy of Nepali terroir.',
    image:
      'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Raju Gurung',
    role: 'Sommelier & Co-founder',
    bio: 'Nepali wine ambassador pairing Tuscan vintages with Himalayan spices.',
    image:
      'https://images.unsplash.com/photo-1485206412256-701ccc5b93ca?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Saraswati Lama',
    role: 'Guest Experience Curator',
    bio: 'Designing immersive cultural moments from Kathmandu skyline sunsets to live sitar evenings.',
    image:
      'https://images.unsplash.com/photo-1551747908-1d86a9f54c0b?auto=format&fit=crop&w=800&q=80'
  }
];

const values = [
  {
    title: 'Italian Craftsmanship',
    description: 'Handmade pasta, slow-fermented dough, and bespoke sauces rooted in Tuscan techniques.'
  },
  {
    title: 'Nepali Provenance',
    description: 'Partnering with Himalayan farmers for yak cheese, organic herbs, and single-origin spices.'
  },
  {
    title: 'Sustainable Luxury',
    description: 'Solar-powered kitchen, zero-waste menu engineering, and ethical sourcing guidelines.'
  }
];

export default function AboutPage() {
  return (
    <div className="bg-ebony">
      <section className="relative h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-ebony" />
        <div className="relative mx-auto flex h-full max-w-5xl flex-col justify-end px-6 pb-16 text-left">
          <p className="text-sm uppercase tracking-[0.6em] text-saffron">About La Docce</p>
          <h1 className="font-display text-5xl text-ivory">A Culinary Pas de Deux</h1>
          <p className="mt-4 max-w-2xl text-lg text-ivory/70">
            We celebrate Italian opulence through the lens of Nepali artisanship. Our dining room welcomes explorers, dreamers, and connoisseurs alike.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6 py-20">
        <SectionTitle
          alignment="left"
          kicker="Manifesto"
          title="Crafted with Intention"
          description="Every plate whispers stories from both the Mediterranean coast and the Himalayas."
        />
        <div className="grid gap-10 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8 shadow-lg">
              <h3 className="font-display text-2xl text-saffron">{value.title}</h3>
              <p className="mt-4 text-sm text-ivory/70">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-ivory/10 py-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80')] opacity-10" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <h2 className="font-display text-4xl text-ivory">An Architecture of Elegance</h2>
            <p className="text-lg text-ivory/70">
              Inspired by Patan Durbar squares and Venetian palazzos, our interiors layer gilded mandala motifs, terrazzo flooring, and handwoven Dhaka textiles. The soft glow of 1,000 brass diyas welcomes guests into an atmosphere curated for intimate celebrations and diplomatic soirées alike.
            </p>
            <p className="text-lg text-ivory/70">
              Signature experiences include the Himalayan Truffle Chef’s Table, rooftop aperitivo hours overlooking the valley, and immersive masterclasses guided by visiting Italian chefs and Nepali culinary historians.
            </p>
          </div>
          <div className="relative h-96 overflow-hidden rounded-3xl border border-ivory/10">
            <Image
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
              alt="La Docce dining room"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-12 px-6 py-20">
        <SectionTitle kicker="The Ensemble" title="Meet Our Visionaries" />
        <div className="grid gap-10 md:grid-cols-3">
          {team.map((member) => (
            <div key={member.name} className="rounded-3xl border border-ivory/10 bg-ebony/80 p-6 text-center shadow-lg">
              <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full border border-saffron/40">
                <Image src={member.image} alt={member.name} fill className="object-cover" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-ivory">{member.name}</h3>
              <p className="text-sm uppercase tracking-[0.4em] text-saffron">{member.role}</p>
              <p className="mt-4 text-sm text-ivory/70">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
