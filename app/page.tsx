import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo, skills, project, school_project, timeline } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

const byNewest = <T extends { id: number }>(list: T[]) => [...list].sort((a, b) => b.id - a.id);

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-zinc-200 py-14 dark:border-zinc-800">
      <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-5">
      {/* Présentation */}
      <section className="flex flex-col-reverse gap-10 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-24">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{personalInfo.name}</h1>
          <p className="mt-3 text-lg text-zinc-700 dark:text-zinc-300">{personalInfo.title}</p>
          <p className="mt-1 font-medium text-blue-600 dark:text-blue-400">{personalInfo.subtitle}</p>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            <MapPin size={14} /> {personalInfo.location}, mobilité possible
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              Me contacter <ArrowRight size={16} />
            </Link>
            <a
              href={personalInfo.cvLink}
              download
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 px-4 py-2.5 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
            >
              Télécharger le CV <Download size={16} />
            </a>
          </div>

          <div className="mt-6 flex gap-4 text-zinc-500 dark:text-zinc-400">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              <Linkedin size={20} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              <Github size={20} />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-zinc-200 bg-zinc-100 sm:h-44 sm:w-44 dark:border-zinc-800 dark:bg-zinc-900">
          <Image src={personalInfo.photo} alt={`Photo de ${personalInfo.name}`} fill sizes="176px" priority className="object-cover" />
        </div>
      </section>

      <Section id="a-propos" title="À propos">
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">{personalInfo.bio}</p>
      </Section>

      <Section id="experiences" title="Expériences professionnelles">
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {byNewest(project).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Section>

      <Section id="projets" title="Projets d'école">
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {byNewest(school_project).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Section>

      <Section id="competences" title="Compétences">
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {skills.technicalCategories.map((category) => (
            <div key={category.title}>
              <dt className="mb-2 font-semibold">{category.title}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-zinc-200 px-2 py-0.5 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="mb-4 mt-12 font-semibold">Savoir-être</h3>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-3">
          {skills.softCategories.map((category) => (
            <div key={category.title}>
              <dt className="mb-1 text-sm font-medium text-zinc-500 dark:text-zinc-400">{category.title}</dt>
              <dd>
                <ul className="space-y-1 text-zinc-700 dark:text-zinc-300">
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="parcours" title="Parcours">
        <ol className="space-y-6 border-l border-zinc-200 pl-6 dark:border-zinc-800">
          {timeline.map((item) => (
            <li key={item.title} className="relative">
              <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600 dark:border-zinc-950" />
              <p className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{item.date}</p>
              <p className="font-semibold">{item.title}</p>
              <p className="text-zinc-700 dark:text-zinc-300">{item.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section className="border-t border-zinc-200 py-16 dark:border-zinc-800">
        <h2 className="text-2xl font-bold tracking-tight">Un stage ou un contrat pro pour 2026-2027 ?</h2>
        <p className="mt-2 text-zinc-700 dark:text-zinc-300">Je réponds en général sous 24h.</p>
        <Link
          href="/contact"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Me contacter <ArrowRight size={16} />
        </Link>
      </section>
    </main>
  );
}
