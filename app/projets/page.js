export const dynamic = 'force-dynamic';

import ProjectCard from '../../components/ProjectCard';
import { getProjects } from '../../lib/data';

export const metadata = { title: 'Projets — FCTech' };

export default async function ProjetsPage() {
  const projects = await getProjects();

  return (
    <div>
      <div className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-3">Portfolio</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Tous mes projets</h1>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-16">
        {projects.length === 0 ? (
          <p className="text-surface-muted">
            Aucun projet publié pour le moment. Ajoutez-en depuis l&apos;espace admin.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
