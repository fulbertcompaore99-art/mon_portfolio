export const dynamic = 'force-dynamic';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { getProjectBySlug } from '../../../lib/data';

export async function generateMetadata({ params }) {
  const project = await getProjectBySlug(params.slug);
  return { title: `${project?.title || 'Projet'} — FCTech` };
}

export default async function ProjectPage({ params }) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16">
        <p className="text-surface-muted">Projet introuvable.</p>
        <Link href="/projets" className="inline-flex items-center gap-2 font-display font-semibold text-sm text-brand-orange hover:underline underline-offset-4 mt-4">
          <ArrowLeft size={16} /> retour aux projets
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-2xl mx-auto px-6 py-16">
      <Link href="/projets" className="inline-flex items-center gap-2 font-display font-semibold text-sm text-brand-orange hover:underline underline-offset-4">
        <ArrowLeft size={16} /> retour aux projets
      </Link>

      {project.category && (
        <p className="text-xs font-display font-semibold text-brand-orange uppercase tracking-wide mt-8 mb-3">
          {project.category}
        </p>
      )}
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-surface-text mb-6 leading-tight">
        {project.title}
      </h1>

      {project.image_url && (
        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-surface-line mb-8">
          <Image src={project.image_url} alt={project.title} fill className="object-cover" />
        </div>
      )}

      <p className="text-surface-muted leading-relaxed mb-6 whitespace-pre-line">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {project.tags?.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-medium text-brand-navy bg-surface-bg border border-surface-line rounded-full px-2.5 py-1"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.link_url && (
        <a
          href={project.link_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-display font-semibold text-sm bg-brand-orange text-white px-6 py-3.5 rounded-lg hover:bg-brand-orangedark transition-colors"
        >
          Voir le projet en ligne <ExternalLink size={16} />
        </a>
      )}
    </article>
  );
}
