export const dynamic = 'force-dynamic';

import { Mail, Phone, MessageCircle, MapPin, Github, Linkedin } from 'lucide-react';
import ContactForm from '../../components/ContactForm';
import { getProfile } from '../../lib/data';

export const metadata = { title: 'Contact — FCTech' };

export default async function ContactPage() {
  const profile = await getProfile();

  const links = [
    profile?.email && { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    profile?.phone && { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
    profile?.whatsapp && {
      icon: MessageCircle,
      label: `WhatsApp : ${profile.whatsapp}`,
      href: `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`,
      external: true,
    },
    profile?.github_url && { icon: Github, label: profile.github_url, href: profile.github_url, external: true },
    profile?.linkedin_url && { icon: Linkedin, label: profile.linkedin_url, href: profile.linkedin_url, external: true },
  ].filter(Boolean);

  return (
    <div>
      <div className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-brand-orange font-display font-semibold text-sm tracking-wide uppercase mb-3">Contact</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">Parlons de votre projet</h1>
          <p className="text-white/70 max-w-xl">
            Laissez-moi un message via le formulaire ou contactez-moi directement. Je réponds généralement sous 48 heures.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16 grid sm:grid-cols-[1fr_1.3fr] gap-10">
        <div className="space-y-5">
          {profile?.location && (
            <div className="flex items-start gap-3 text-surface-muted text-sm">
              <MapPin size={18} className="text-brand-orange shrink-0 mt-0.5" />
              <span>{profile.location}</span>
            </div>
          )}
          {links.length > 0 ? (
            links.map(({ icon: Icon, label, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="flex items-start gap-3 text-surface-text text-sm hover:text-brand-orange transition-colors"
              >
                <Icon size={18} className="text-brand-orange shrink-0 mt-0.5" />
                <span className="break-all">{label}</span>
              </a>
            ))
          ) : (
            <p className="text-surface-muted text-sm">
              Ajoutez vos coordonnées depuis l&apos;espace admin (section Profil).
            </p>
          )}
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
