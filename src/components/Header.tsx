import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Arquitetura', href: '#arquitetura' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-2xl">
      <nav className="container flex h-20 items-center justify-between" aria-label="Navegação principal">
        <a href="#inicio" className="group flex items-center gap-3 font-display text-sm font-semibold text-white">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-300/30 bg-white/10 text-cyanx shadow-glow">
            LS
          </span>
          <span className="hidden sm:inline">Lorran Software Lab</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <a href="#contato" className="hidden rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-cyan-100 lg:inline-flex">
          Entrar em contato
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white lg:hidden"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <div className="container pb-5 lg:hidden">
          <div className="rounded-lg border border-white/10 bg-panel/95 p-3 shadow-card">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              className="mt-2 flex justify-center rounded-lg bg-white px-4 py-3 text-sm font-semibold text-ink"
              onClick={() => setIsOpen(false)}
            >
              Entrar em contato
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
