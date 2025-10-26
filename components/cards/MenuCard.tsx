'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { useCart } from '../providers/CartProvider';
import { formatCurrency } from '../../lib/format';

export interface MenuCardItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

interface MenuCardProps {
  item: MenuCardItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const { addItem } = useCart();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group relative overflow-hidden rounded-3xl border border-ivory/10 bg-ebony/90 shadow-lg"
    >
      <div className="relative h-56 overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ebony/80 via-ebony/10" />
      </div>
      <div className="space-y-4 p-6">
        <div>
          <h3 className="font-display text-2xl text-ivory">{item.name}</h3>
          <p className="mt-2 text-sm text-ivory/60">{item.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-saffron">{formatCurrency(item.price)}</span>
          <Button
            variant="secondary"
            size="sm"
            className="tracking-[0.4em] uppercase"
            onClick={() =>
              addItem({
                id: item.id,
                name: item.name,
                price: item.price,
                imageUrl: item.imageUrl,
                quantity: 1
              })
            }
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
