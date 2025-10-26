import Link from 'next/link';
import { MenuCard, MenuCardItem } from '../cards/MenuCard';
import { SectionTitle } from '../ui/SectionTitle';

interface MenuPreviewProps {
  items: MenuCardItem[];
}

export function MenuPreview({ items }: MenuPreviewProps) {
  return (
    <section className="mx-auto max-w-6xl space-y-10 px-6 py-20">
      <SectionTitle
        kicker="Signature Menu"
        title="A Symphony of Italian Classics and Himalayan Flair"
        description="Indulge in our curated chef selections, where each plate balances Italian indulgence with Nepali vibrance."
      />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
      <div className="flex justify-center">
        <Link
          href="/menu"
          className="rounded-full border border-saffron px-6 py-3 text-sm uppercase tracking-[0.5em] text-saffron transition hover:bg-saffron hover:text-ebony"
        >
          View Full Menu
        </Link>
      </div>
    </section>
  );
}
