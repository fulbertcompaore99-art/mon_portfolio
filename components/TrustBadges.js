import { Briefcase, Zap, ShieldCheck, Lock, BadgeDollarSign } from 'lucide-react';

const badges = [
  { icon: Briefcase, label: 'Professionnel' },
  { icon: Zap, label: 'Rapide' },
  { icon: ShieldCheck, label: 'Fiable' },
  { icon: Lock, label: 'Sécurisé' },
  { icon: BadgeDollarSign, label: 'Abordable' },
];

export default function TrustBadges() {
  return (
    <div className="bg-surface-panel border border-surface-line rounded-xl shadow-sm grid grid-cols-3 sm:grid-cols-5 divide-x divide-surface-line -mt-10 relative z-10 mx-6 max-w-6xl sm:mx-auto overflow-hidden">
      {badges.map(({ icon: Icon, label }) => (
        <div key={label} className="flex flex-col items-center justify-center gap-2 py-5 px-2 text-center">
          <div className="w-10 h-10 rounded-full bg-brand-navy flex items-center justify-center">
            <Icon size={18} className="text-brand-orange" />
          </div>
          <span className="font-display text-xs font-semibold text-surface-text">{label}</span>
        </div>
      ))}
    </div>
  );
}
