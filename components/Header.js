import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="bg-brand-navy sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-display font-extrabold text-lg tracking-tight text-white">
          FC<span className="text-brand-orange">Tech</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-7 font-display text-sm font-medium text-white/80">
          <Link href="/" className="hover:text-brand-orange transition-colors">Accueil</Link>
          <Link href="/projets" className="hover:text-brand-orange transition-colors">Projets</Link>
          <Link href="/services" className="hover:text-brand-orange transition-colors">Services</Link>
          <Link href="/blog" className="hover:text-brand-orange transition-colors">Blog</Link>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden sm:inline-block font-display text-sm font-semibold bg-brand-orange text-white px-4 py-2 rounded-md hover:bg-brand-orangedark transition-colors"
          >
            Me contacter
          </Link>
        </div>
      </div>
      <nav className="sm:hidden flex items-center justify-center gap-5 pb-3 font-display text-xs font-medium text-white/80">
        <Link href="/" className="hover:text-brand-orange">Accueil</Link>
        <Link href="/projets" className="hover:text-brand-orange">Projets</Link>
        <Link href="/services" className="hover:text-brand-orange">Services</Link>
        <Link href="/blog" className="hover:text-brand-orange">Blog</Link>
        <Link href="/contact" className="hover:text-brand-orange">Contact</Link>
      </nav>
    </header>
  );
}
