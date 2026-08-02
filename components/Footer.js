import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-navy mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/60">
        <span>© {new Date().getFullYear()} FCTech — Solutions Informatiques. Tous droits réservés.</span>
        <Link href="/admin" className="hover:text-brand-orange transition-colors">
          Administration
        </Link>
      </div>
    </footer>
  );
}
