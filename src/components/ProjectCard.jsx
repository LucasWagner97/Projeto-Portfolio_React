import React from 'react';
import { Github, ArrowUpRight, FolderGit2 } from 'lucide-react';

export default function ProjectCard({ projeto }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5">
      <div>
        <div className="flex items-center justify-between">
          <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-400">
            <FolderGit2 className="h-5 w-5" />
          </div>
          <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
            {projeto.categoria}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-white group-hover:text-blue-400">
          {projeto.titulo}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {projeto.descricao}
        </p>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap gap-1.5">
          {projeto.tecnologias.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-950 px-2.5 py-1 text-xs font-medium text-blue-300 ring-1 ring-slate-800"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 border-t border-slate-800/80 pt-4">
          <a
            href={projeto.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 transition hover:text-blue-400"
          >
            <Github className="h-4 w-4" />
            <span>Ver código no GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
