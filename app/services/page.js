export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceCard from '../../components/ServiceCard';
import { getServices } from '../../lib/data';

export const metadata = { title: 'Services — FCTech' };

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div>
      <div className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-3">Prestations</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">Mes services</h1>
          <p className="text-white/70 max-w-xl">
            Création de solutions numériques sur mesure, de l&apos;idée au déploiement.
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-16">
        {services.length === 0 ? (
          <p className="text-surface-muted">
            Aucun service publié pour le moment. Ajoutez-en depuis l&apos;espace admin.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {services.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        )}
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 font-display font-semibold text-sm bg-brand-orange text-white px-6 py-3.5 rounded-lg hover:bg-brand-orangedark transition-colors"
        >
          Me contacter <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
