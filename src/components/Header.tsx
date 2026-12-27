import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TriassaLogo } from './TriassaLogo';

interface HeaderProps {
  logoDataUrl: string | null;
  addonCount: number;
  onWaitlistClick: () => void;
}

const NAV_LINKS = [
  { href: '#refugis', label: 'Refugis' },
  { href: '#experiencies', label: 'Experiències i Tallers' },
  { href: '#empreses-escoles', label: 'Empreses i Escoles' },
  { href: '#rebost', label: 'Rebost' },
];

export function Header({ logoDataUrl, addonCount, onWaitlistClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F4EFE6]/95 backdrop-blur-sm border-b border-[#DDD4C5]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Official brand mark */}
        <a href="#top" className="inline-flex items-center shrink-0">
          <TriassaLogo logoDataUrl={logoDataUrl} size="sm" />
        </a>

        {/* Zone 2: 4 exact Catalan navigation links */}
        <nav
          aria-label="Navegació principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#524C43]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1C1A17] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA in muted gold */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onWaitlistClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            {addonCount > 0 ? `Llista d’espera (${addonCount})` : 'Llista d’espera'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tancar el menú' : 'Obrir el menú'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1A17] hover:bg-[#EAE3D6] rounded-sm transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DDD4C5] bg-[#F4EFE6] px-6 py-4">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#1C1A17] border-b border-[#E5DEC9] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onWaitlistClick();
              }}
              className="mt-2 w-full py-3 px-4 text-sm font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer"
            >
              {addonCount > 0 ? `Llista d’espera (${addonCount})` : 'Llista d’espera'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
