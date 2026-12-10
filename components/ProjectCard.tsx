import type { Project } from '@/lib/data';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <p className="pt-0.5 text-sm tabular-nums text-zinc-500 dark:text-zinc-400">{project.date}</p>
      <div>
        <h3 className="font-semibold">{project.title}</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{project.organization}</p>
        <p className="mt-2 leading-relaxed text-zinc-700 dark:text-zinc-300">{project.description}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tools.map((tool) => (
            <li
              key={tool}
              className="rounded border border-zinc-200 px-2 py-0.5 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
