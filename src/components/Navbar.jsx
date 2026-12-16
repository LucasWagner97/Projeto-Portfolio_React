import React, { useState } from 'react';
import { Code2, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Trajetória', href: '#trajetoria' },
  { label: 'Contato', href: '#contato' },
];

export default function Navbar() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#" className="flex items-center gap-2 font-bold text-white">
          <span className="rounded-lg bg-blue-600/20 p-1.5 text-blue-400">
            <Code2 className="h-5 w-5" />
          </span>
          <span>Lucas<span className="text-blue-400">.dev</span></span>
        </a>

        <ul className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-blue-400">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setAberto(!aberto)}
          aria-label="Abrir menu"
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
        >
          {aberto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {aberto && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-3 text-sm font-medium text-slate-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setAberto(false)}
                  className="block rounded-lg px-2 py-1.5 hover:bg-slate-900 hover:text-blue-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
