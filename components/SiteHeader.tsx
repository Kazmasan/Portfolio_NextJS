import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import { personalInfo } from '@/lib/data';

const nav = [
  { href: '/#experiences', label: 'Expériences' },
  { href: '/#projets', label: 'Projets' },
  { href: '/#competences', label: 'Compétences' },
  { href: '/#parcours', label: 'Parcours' },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-5">
        <Link href="/" className="font-semibold tracking-tight">
          {personalInfo.name}
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden rounded-md px-3 py-1.5 text-zinc-600 hover:text-zinc-900 sm:block dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-md px-3 py-1.5 font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Contact
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
