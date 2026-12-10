import './globals.css'
import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import { personalInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: `${personalInfo.name} · ${personalInfo.title}`,
  description: `${personalInfo.title}. ${personalInfo.subtitle}. Projets, compétences et contact.`,
}

const themeScript = `
(() => {
  try {
    const saved = localStorage.getItem('theme');
    const isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (_) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader />
        {children}
        <footer className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}
          </div>
        </footer>
      </body>
    </html>
  )
}
