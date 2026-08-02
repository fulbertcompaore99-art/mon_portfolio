export const dynamic = 'force-dynamic';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { remark } from 'remark';
import html from 'remark-html';
import { getPostBySlug, formatDate } from '../../../lib/data';

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  return { title: `${post?.title || 'Article'} — FCTech` };
}

export default async function BlogPostPage({ params }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16">
        <p className="text-surface-muted">Article introuvable.</p>
        <Link href="/blog" className="inline-flex items-center gap-2 font-display font-semibold text-sm text-brand-orange hover:underline underline-offset-4 mt-4">
          <ArrowLeft size={16} /> retour aux articles
        </Link>
      </div>
    );
  }

  const processed = await remark().use(html).process(post.content || '');
  const contentHtml = processed.toString();

  return (
    <article className="max-w-2xl mx-auto px-6 py-16">
      <Link href="/blog" className="inline-flex items-center gap-2 font-display font-semibold text-sm text-brand-orange hover:underline underline-offset-4">
        <ArrowLeft size={16} /> retour aux articles
      </Link>

      <p className="text-xs text-surface-muted mt-8 mb-4">{formatDate(post.created_at)}</p>

      <h1 className="font-display text-3xl sm:text-4xl font-bold text-surface-text mb-4 leading-tight">
        {post.title}
      </h1>

      {post.cover_image && (
        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-surface-line mb-8">
          <Image src={post.cover_image} alt={post.title} fill className="object-cover" />
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-10">
        {post.tags?.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-medium text-brand-navy bg-surface-bg border border-surface-line rounded-full px-2.5 py-1"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="prose-post" dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </article>
  );
}
