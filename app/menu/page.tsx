import { prisma } from '../../lib/prisma';
import { MenuCard } from '../../components/cards/MenuCard';
import { SectionTitle } from '../../components/ui/SectionTitle';

export default async function MenuPage() {
  const categories = await prisma.category.findMany({
    include: {
      items: {
        orderBy: { name: 'asc' }
      }
    },
    orderBy: { name: 'asc' }
  });

  return (
    <div className="bg-ebony">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <SectionTitle
          title="The Menu"
          description="Explore our curated courses celebrating Italian craftsmanship with Nepali nuance."
        />
        <div className="mt-16 space-y-16">
          {categories.map((category) => (
            <section key={category.id} aria-labelledby={`category-${category.slug}`} className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 id={`category-${category.slug}`} className="font-display text-3xl text-saffron">
                    {category.name}
                  </h2>
                  <p className="text-sm text-ivory/60">
                    Chef-selected creations tailored for Kathmandu's discerning palates.
                  </p>
              </div>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={{
                      id: item.id,
                      name: item.name,
                      description: item.description,
                      price: Number(item.price),
                      imageUrl: item.imageUrl
                    }}
                  />
                ))}
            </div>
          </section>
          ))}
        </div>
      </section>
    </div>
  );
}
