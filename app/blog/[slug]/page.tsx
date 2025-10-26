import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { prisma } from '../../../lib/prisma';
import { formatDate } from '../../../lib/format';

interface BlogPostPageProps {
  params: { slug: string };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await prisma.post.findUnique({ where: { slug: params.slug } });

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-ebony">
      <article className="mx-auto max-w-4xl px-6 py-20 prose prose-invert prose-headings:font-display prose-a:text-saffron">
        <p className="text-xs uppercase tracking-[0.4em] text-saffron">{formatDate(post.createdAt)}</p>
        <h1 className="font-display text-5xl text-ivory">{post.title}</h1>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>
    </div>
  );
}
