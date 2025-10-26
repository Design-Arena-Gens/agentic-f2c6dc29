import { Hero } from '../components/sections/Hero';
import { MenuPreview } from '../components/sections/MenuPreview';
import { StorySection } from '../components/sections/StorySection';
import { ExperienceHighlights } from '../components/sections/ExperienceHighlights';
import { prisma } from '../lib/prisma';
import { BlogCard } from '../components/cards/BlogCard';
import { SectionTitle } from '../components/ui/SectionTitle';

export default async function HomePage() {
  const [featuredItems, recentPosts] = await Promise.all([
    prisma.menuItem.findMany({ where: { isFeatured: true }, take: 6 }),
    prisma.post.findMany({ orderBy: { createdAt: 'desc' }, take: 3 })
  ]);

  const serializedItems = featuredItems.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.description,
    price: Number(item.price),
    imageUrl: item.imageUrl
  }));

  return (
    <>
      <Hero />
      <MenuPreview items={serializedItems} />
      <ExperienceHighlights />
      <StorySection />
      <section className="mx-auto max-w-6xl space-y-10 px-6 py-20">
        <SectionTitle
          kicker="Journal"
          title="Stories from Our Kitchen"
          description="Peek behind the velvet curtains for pairing secrets, chef collaborations, and cultural tales."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {recentPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}
