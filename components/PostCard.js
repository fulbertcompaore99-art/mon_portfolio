import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '../lib/data';

export default function PostCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block border border-surface-line rounded-xl overflow-hidden hover:shadow-md hover:border-brand-orange/50 transition-all bg-surface-panel"
    >
      {post.cover_image && (
        <div className="relative w-full aspect-[21/9] bg-surface-bg">
          <Image src={post.cover_image} alt={post.title} fill className="object-cover" />
        </div>
      )}
      <div className="p-5">
        <p className="text-xs text-surface-muted mb-3">{formatDate(post.created_at)}</p>
        <h3 className="font-display font-semibold text-lg text-surface-text group-hover:text-brand-orange transition-colors mb-2">
          {post.title}
        </h3>
        <p className="text-surface-muted text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="flex flex-wrap gap-2">
          {post.tags?.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium text-brand-navy bg-surface-bg border border-surface-line rounded-full px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
