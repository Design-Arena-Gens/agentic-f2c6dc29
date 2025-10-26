import Link from 'next/link';
import { prisma } from '../../lib/prisma';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { formatDate } from '../../lib/format';

export default async function BlogPage() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="bg-ebony">
      <section className="mx-auto max-w-5xl space-y-10 px-6 py-20">
        <SectionTitle
          title="La Docce Journal"
          description="Stories of Italian-Nepali fusion, chef musings, and behind-the-scenes glimpses."
        />
        <div className="space-y-12">
          {posts.map((post) => (
            <article key={post.id} className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8 shadow-lg">
              <p className="text-xs uppercase tracking-[0.4em] text-saffron">{formatDate(post.createdAt)}</p>
              <h2 className="mt-4 font-display text-4xl text-ivory">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-3 text-lg text-ivory/70">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex rounded-full border border-saffron px-5 py-2 text-xs uppercase tracking-[0.4em] text-saffron">
                Continue Reading
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
