'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/Button';

export function Hero() {
  const router = useRouter();
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ebony/80">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=2000&q=80"
          alt="Gourmet pizza with gold leaf"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-ebony/70 to-ebony" />
      </div>
      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-32 text-center sm:text-left">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm uppercase tracking-[0.7em] text-saffron"
        >
          Kathmandu • Italian • Couture Dining
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-5xl text-ivory sm:text-6xl"
        >
          Artisan Pizza, Himalayan Soul
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-xl text-lg text-ivory/70"
        >
          Discover La Docce, Kathmandu&apos;s premier Italian restaurant where Tuscan craftsmanship embraces the aromas of Nepali terroir. Every dish is plated to perfection, every evening a story worth savoring.
        </motion.p>
        <motion.div className="flex flex-col gap-4 sm:flex-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <Button
            variant="primary"
            size="lg"
            className="tracking-[0.5em] uppercase"
            onClick={() => router.push('/menu')}
          >
            Explore the Menu
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="border border-saffron/40 tracking-[0.5em] uppercase"
            onClick={() => router.push('/contact')}
          >
            Reserve a Table
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
