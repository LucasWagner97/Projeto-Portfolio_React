import React, { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Briefcase,
  GraduationCap,
  ChevronRight,
  Terminal,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import {
  profile,
  skills,
  projects,
  experiences,
  education,
} from './data/portfolioData';

export default function App() {
  const [filtro, setFiltro] = useState('Todos');
  const categorias = ['Todos', 'Front-end', 'Full Stack / Back-end', 'Automação & Eficiência'];

  const projetosFiltrados =
    filtro === 'Todos'
      ? projects
      : projects.filter((p) => p.categoria === filtro);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      {/* HERO SECTION */}
      <section id="sobre" className="relative overflow-hidden border-b border-slate-900 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-300">
            <Terminal className="h-3.5 w-3.5" />
            <span>Disponível para oportunidades em Desenvolvimento Front-end & Full Stack</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Olá, eu sou <span className="text-blue-400">Lucas Wagner</span>
          </h1>
          <p className="mt-3 text-xl font-medium text-slate-300 sm:text-2xl">
            {profile.titulo}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
            {profile.resumo}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              <span>Ver Projetos</span>
              <ChevronRight className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs text-slate-500">
            <MapPin className="h-4 w-4 text-blue-400" />
            <span>{profile.localizacao}</span>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="habilidades" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Habilidades Técnicas</h2>
        <p className="mt-2 text-sm text-slate-400">
          Tecnologias e ferramentas que utilizo para construir interfaces, APIs e automações.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {skills.map((grupo) => (
            <div
              key={grupo.categoria}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h3 className="text-base font-semibold text-blue-400">{grupo.categoria}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {grupo.itens.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projetos" className="border-t border-slate-900 bg-slate-900/20 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Projetos em Destaque</h2>
              <p className="mt-2 text-sm text-slate-400">
                Aplicações práticas integrando Front-end responsivo, APIs REST e automações.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categorias.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFiltro(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    filtro === cat
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {projetosFiltrados.map((projeto) => (
              <ProjectCard key={projeto.id} projeto={projeto} />
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section id="trajetoria" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="flex items-center gap-2.5 text-2xl font-bold text-white">
              <Briefcase className="h-6 w-6 text-blue-400" />
              Experiência Profissional
            </h2>
            <div className="mt-6 space-y-6">
              {experiences.map((exp) => (
                <div
                  key={exp.empresa}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
                >
                  <span className="text-xs font-semibold text-blue-400">{exp.periodo}</span>
                  <h3 className="mt-1 text-base font-bold text-white">{exp.cargo}</h3>
                  <p className="text-sm text-slate-400">{exp.empresa}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-300">
                    {exp.destaques.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="flex items-center gap-2.5 text-2xl font-bold text-white">
              <GraduationCap className="h-6 w-6 text-blue-400" />
              Formação Acadêmica & Cursos
            </h2>
            <div className="mt-6 space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.curso}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
                >
                  <h3 className="text-base font-bold text-white">{edu.curso}</h3>
                  <p className="mt-0.5 text-sm text-slate-300">{edu.instituicao}</p>
                  <span className="mt-2 inline-block rounded-md bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300">
                    {edu.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FOOTER */}
      <footer id="contato" className="border-t border-slate-800 bg-slate-900/40 py-14">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-white">Vamos conversar?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
            Estou aberto a oportunidades de estágio e desenvolvimento em Front-end e Full Stack.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              <Mail className="h-4 w-4" />
              <span>{profile.email}</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-500"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-500"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>

          <p className="mt-10 text-xs text-slate-500">
            © {new Date().getFullYear()} {profile.nome} • Desenvolvido com React & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
