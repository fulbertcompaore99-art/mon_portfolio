export const dynamic = 'force-dynamic';

import PostCard from '../../components/PostCard';
import { getPosts } from '../../lib/data';

export const metadata = { title: 'Blog — FCTech' };

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div>
      <div className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-3">Blog</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Tous les articles</h1>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-16">
        {posts.length === 0 ? (
          <p className="text-surface-muted">
            Aucun article publié pour le moment. Ajoutez-en depuis l&apos;espace admin.
          </p>
        ) : (
          <div className="grid gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
