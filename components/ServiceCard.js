import * as Icons from 'lucide-react';

export default function ServiceCard({ service }) {
  const Icon = Icons[service.icon] || Icons.CheckCircle2;

  return (
    <div className="border border-surface-line rounded-xl p-6 bg-surface-panel hover:shadow-md hover:border-brand-orange/50 transition-all">
      <div className="w-11 h-11 rounded-lg bg-brand-navy flex items-center justify-center mb-4">
        <Icon size={20} className="text-brand-orange" />
      </div>
      <h3 className="font-display font-semibold text-lg text-surface-text mb-2">{service.title}</h3>
      <p className="text-surface-muted text-sm leading-relaxed">{service.description}</p>
    </div>
  );
}
