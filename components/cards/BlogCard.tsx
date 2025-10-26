import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@prisma/client';
import { formatDate } from '../../lib/format';

interface BlogCardProps {
  post: Post;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-ivory/10 bg-ebony/90 shadow-lg transition hover:-translate-y-1">
      <div className="relative h-56">
        <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
      </div>
      <div className="space-y-3 p-6">
        <p className="text-xs uppercase tracking-[0.4em] text-saffron">{formatDate(post.createdAt)}</p>
        <h3 className="font-display text-2xl text-ivory">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="text-sm text-ivory/70">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="text-sm uppercase tracking-[0.4em] text-saffron">
          Read Story →
        </Link>
      </div>
    </article>
  );
}
