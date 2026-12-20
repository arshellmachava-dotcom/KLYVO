import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { href: '#pilares', label: 'K.L.Y.V.O.' },
  { href: '#institucional', label: 'Identidade' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#precos', label: 'Preços' },
];

export function Navbar({ onStartProject }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onStartProject();
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#1203BE]/95 backdrop-blur-md border-b border-white/15">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Brand mark only */}
        <a
          href="#topo"
          aria-label="Klyvo — Início"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-lg"
        >
          <BrandLogo size="sm" />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-white/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#1203BE] transition-colors duration-150 hover:bg-[#ECEEFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Iniciar Projeto
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-[#1203BE] text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-b border-white/15 bg-[#1203BE] px-6 py-5">
          <nav aria-label="Menu móvel" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileAction}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1203BE] cursor-pointer"
            >
              Iniciar Projeto
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
