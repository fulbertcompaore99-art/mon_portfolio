export const dynamic = 'force-dynamic';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import TrustBadges from '../components/TrustBadges';
import ProjectCard from '../components/ProjectCard';
import PostCard from '../components/PostCard';
import ServiceCard from '../components/ServiceCard';
import { getProfile, getProjects, getServices, getPosts } from '../lib/data';

export default async function Home() {
  const [profile, projects, services, posts] = await Promise.all([
    getProfile(),
    getProjects(),
    getServices(),
    getPosts(),
  ]);

  return (
    <div>
      {/* Hero navy */}
      <section className="bg-brand-navy relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-24 grid sm:grid-cols-[1.2fr_1fr] gap-10 items-center relative">
          <div>
            <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-4">
              {profile?.role_title || 'Développeur Full-Stack & Ingénieur Réseaux'}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight text-white mb-6">
              {profile?.full_name || 'Votre Nom'}
            </h1>
            <p className="text-white/75 text-lg max-w-xl mb-8 leading-relaxed">
              {profile?.intro ||
                "Des solutions numériques complètes, rapides et fiables pour vos besoins professionnels."}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-display font-semibold text-sm bg-brand-orange text-white px-6 py-3.5 rounded-lg hover:bg-brand-orangedark transition-colors"
              >
                Voir mes services <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="font-display font-semibold text-sm border border-white/25 text-white px-6 py-3.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                Me contacter
              </Link>
            </div>
          </div>
          {profile?.photo_url && (
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-4 border-white/10 mx-auto shadow-2xl">
              <Image src={profile.photo_url} alt={profile.full_name} fill className="object-cover" />
            </div>
          )}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <TrustBadges />
      </div>

      {/* À propos */}
      {profile?.about_text && (
        <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
          <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-4">À propos</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-surface-text mb-4 max-w-xl">
            {profile.about_title || 'Disponible pour vos projets'}
          </h2>
          <p className="text-surface-muted leading-relaxed max-w-xl mb-8">{profile.about_text}</p>
          <div className="flex gap-10">
            <div>
              <p className="text-3xl font-display font-extrabold text-brand-orange">{projects.length}</p>
              <p className="text-surface-muted mt-1 text-sm">Projets réalisés</p>
            </div>
            <div>
              <p className="text-3xl font-display font-extrabold text-brand-orange">{posts.length}</p>
              <p className="text-surface-muted mt-1 text-sm">Articles publiés</p>
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      {services.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-2">Prestations</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-surface-text">Mes services</h2>
            </div>
            <Link href="/services" className="font-display font-semibold text-sm text-brand-orange hover:underline underline-offset-4 whitespace-nowrap">
              voir tout →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {services.slice(0, 4).map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </section>
      )}

      {/* Projets */}
      {projects.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-2">Mon travail</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-surface-text">Projets récents</h2>
            </div>
            <Link href="/projets" className="font-display font-semibold text-sm text-brand-orange hover:underline underline-offset-4 whitespace-nowrap">
              voir tout →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {projects.slice(0, 4).map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>
      )}

      {/* Blog */}
      {posts.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-2">Blog</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-surface-text">Derniers articles</h2>
            </div>
            <Link href="/blog" className="font-display font-semibold text-sm text-brand-orange hover:underline underline-offset-4 whitespace-nowrap">
              voir tout →
            </Link>
          </div>
          <div className="grid gap-4">
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Bandeau CTA */}
      <section className="bg-brand-navy mt-8">
        <div className="max-w-5xl mx-auto px-6 py-14 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
            Un projet en tête ? Parlons-en.
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-display font-semibold text-sm bg-brand-orange text-white px-6 py-3.5 rounded-lg hover:bg-brand-orangedark transition-colors"
          >
            Me contacter <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
