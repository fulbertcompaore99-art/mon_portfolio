import Link from 'next/link';
import Image from 'next/image';

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projets/${project.slug}`}
      className="group block border border-surface-line rounded-xl overflow-hidden hover:shadow-md hover:border-brand-orange/50 transition-all bg-surface-panel"
    >
      {project.image_url && (
        <div className="relative w-full aspect-video bg-surface-bg">
          <Image src={project.image_url} alt={project.title} fill className="object-cover" />
        </div>
      )}
      <div className="p-5">
        {project.category && (
          <p className="text-xs font-display font-semibold text-brand-orange mb-2 uppercase tracking-wide">
            {project.category}
          </p>
        )}
        <h3 className="font-display font-semibold text-lg text-surface-text group-hover:text-brand-orange transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-surface-muted text-sm leading-relaxed line-clamp-2 mb-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags?.map((tag) => (
            <span key={tag} className="text-[11px] font-medium text-brand-navy bg-surface-bg border border-surface-line rounded-full px-2.5 py-1">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
