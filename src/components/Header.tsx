import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { INSTITUTION } from '../data/academyData';

interface HeaderProps {
  onOpenEnroll: () => void;
}

const NAV_LINKS = [
  { href: '#instituicao', label: 'Instituição' },
  { href: '#cursos', label: 'Cursos' },
  { href: '#metodologia', label: 'Metodologia' },
  { href: '#calendario', label: 'Calendário' },
  { href: '#contactos', label: 'Contactos' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenEnroll }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#DDD6C9]'
          : 'bg-[#FAF9F6] border-b border-[#DDD6C9]/70'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-serif text-[1.45rem] font-semibold tracking-tight text-[#051933] hover:text-[#0C2649] transition-colors whitespace-nowrap shrink-0"
        >
          {INSTITUTION.shortName}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[14px] font-medium text-[#374252] hover:text-[#051933] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#B88728] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEnroll}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors whitespace-nowrap shrink-0"
          >
            Pré-Inscrição
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#051933] rounded-[4px] hover:bg-[#F2EFE8] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DDD6C9] bg-[#FAF9F6] px-5 pb-5 pt-3">
          <nav aria-label="Navegação móvel" className="flex flex-col divide-y divide-[#DDD6C9]/60">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 text-[15px] font-medium text-[#17202D] hover:text-[#8C6416] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenEnroll();
            }}
            className="mt-4 w-full py-3 px-5 text-[14px] font-semibold text-[#FAF9F6] bg-[#051933] hover:bg-[#0C2649] rounded-[4px] transition-colors"
          >
            Pré-Inscrição
          </button>
        </div>
      )}
    </header>
  );
};
