'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1516685018646-549198525c1b?auto=format&fit=crop&w=1400&q=80',
    alt: 'Dining hall ambience'
  },
  {
    src: 'https://images.unsplash.com/photo-1524883860823-75862f38ecb4?auto=format&fit=crop&w=1400&q=80',
    alt: 'Wood-fired pizza preparation'
  },
  {
    src: 'https://images.unsplash.com/photo-1533779283484-8ad4940aa3a0?auto=format&fit=crop&w=1400&q=80',
    alt: 'Live kitchen action'
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
    alt: 'Intimate table setting'
  },
  {
    src: 'https://images.unsplash.com/photo-1528607929212-2636ec44253b?auto=format&fit=crop&w=1400&q=80',
    alt: 'Sommelier curated wines'
  },
  {
    src: 'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?auto=format&fit=crop&w=1400&q=80',
    alt: 'Dessert artistry'
  }
];

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="bg-ebony">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.6em] text-saffron">Gallery</p>
          <h1 className="font-display text-5xl text-ivory">Moments at La Docce</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ivory/70">
            Step inside our world of candlelit dinners, artisanal craftsmanship, and Nepali-Italian artistry. Tap any photograph to expand.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.src}
              onClick={() => setActiveIndex(index)}
              className="group relative h-64 overflow-hidden rounded-3xl border border-ivory/10"
              whileHover={{ scale: 1.01 }}
            >
              <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
              <span className="absolute bottom-4 left-4 text-sm font-semibold uppercase tracking-[0.3em] text-ivory">
                View
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              className="relative max-h-full max-w-4xl overflow-hidden rounded-3xl border border-ivory/20"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[activeIndex].src}
                alt={galleryImages[activeIndex].alt}
                width={1400}
                height={900}
                className="h-full w-full object-cover"
              />
              <button
                className="absolute right-5 top-5 rounded-full border border-ivory/40 px-4 py-2 text-sm uppercase tracking-[0.3em] text-ivory"
                onClick={() => setActiveIndex(null)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
