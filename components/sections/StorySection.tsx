import Image from 'next/image';
import { SectionTitle } from '../ui/SectionTitle';

export function StorySection() {
  return (
    <section className="relative overflow-hidden border-y border-ivory/10 bg-gradient-to-b from-ebony via-ebony/90 to-mahogany/30 py-24">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1529676468690-7cc70445a644?auto=format&fit=crop&w=1200&q=80')] opacity-10" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:flex-row">
        <div className="flex-1 space-y-6">
          <SectionTitle
            kicker="Our Story"
            alignment="left"
            title="Tuscan Heritage, Nepali Heart"
            description="Founded by Chef Alessandra and Nepali entrepreneur Raju Gurung, La Docce brings the warmth of Florence to the vibrant alleys of Kathmandu Valley."
          />
          <p className="text-lg text-ivory/70">
            From hand-kneaded dough rested at altitude to fresh herbs sourced from the hills of Godavari, our kitchen orchestrates a dialogue between two culinary worlds. We honor Italian traditions while celebrating Nepali terroir—yak cheese, timur pepper, and saffron-infused lapsi reductions.
          </p>
          <p className="text-lg text-ivory/70">
            Step into an ambiance inspired by Patan Durbar artistry and Roman palazzos. Golden latticework, velvet banquettes, and brass fixtures mirror the luxury of Nepali craftsmanship.
          </p>
        </div>
        <div className="relative flex-1">
          <div className="grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="group relative h-48 overflow-hidden rounded-2xl border border-ivory/10 bg-ebony/80"
              >
                <Image
                  src={
                    item % 2 === 0
                      ? 'https://images.unsplash.com/photo-1516685018646-549198525c1b?auto=format&fit=crop&w=1200&q=80'
                      : 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80'
                  }
                  alt="La Docce interior"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/30" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
