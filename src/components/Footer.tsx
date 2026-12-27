import { Lock } from 'lucide-react';
import { TriassaLogo } from './TriassaLogo';

interface FooterProps {
  logoDataUrl: string | null;
  contactEmail: string;
  contactPhone: string;
  onOpenAdminLogin: () => void;
}

export function Footer({
  logoDataUrl,
  contactEmail,
  contactPhone,
  onOpenAdminLogin,
}: FooterProps) {
  return (
    <footer className="bg-[#1C1A17] text-[#C5BDB0] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <TriassaLogo logoDataUrl={logoDataUrl} inverted size="md" />
          <p className="text-sm text-[#A39A8D] leading-relaxed max-w-sm">
            Dormir sota la feixa, descobrir el cel del Pasteral. Dos refugis soterrats i cúpula
            d’observació astronòmica en 12,9 hectàrees d’alzinar a la Cellera de Ter.
          </p>
          <p className="text-xs font-mono text-[#7D756A]">
            la Cellera de Ter · el Pasteral · Girona
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <div className="text-xs font-mono text-[#7D756A] mb-3">Navegació</div>
          <a href="#refugis" className="block hover:text-white transition-colors">
            Els 2 Refugis soterrats
          </a>
          <a href="#experiencies" className="block hover:text-white transition-colors">
            Repte 72 h, Baguls i Cúpula
          </a>
          <a href="#empreses-escoles" className="block hover:text-white transition-colors">
            Empreses i Escoles
          </a>
          <a href="#rebost" className="block hover:text-white transition-colors">
            El Rebost i la Caixa
          </a>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <div className="text-xs font-mono text-[#7D756A] mb-3">Accés i transparència</div>
          <a href="#llista-espera" className="block hover:text-white transition-colors">
            Finestres trimestrals i Llista d’espera
          </a>
          {(contactEmail || contactPhone) && (
            <p className="text-xs text-[#A39A8D] pt-2">
              {[contactEmail, contactPhone].filter(Boolean).join(' · ')}
            </p>
          )}
          <div className="pt-3">
            <button
              type="button"
              onClick={onOpenAdminLogin}
              className="inline-flex items-center gap-2 text-xs text-[#C8A97E] hover:text-white transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Accés Administrador</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7D756A]">
          <span>© {new Date().getFullYear()} la Triassa · la Cellera de Ter · el Pasteral</span>
          <span>Fase de validació · Recreacions del projecte</span>
        </div>
      </div>
    </footer>
  );
}
