import { FormEvent, useState } from 'react';
import { Lock, X } from 'lucide-react';

interface AdminLoginModalProps {
  onSuccess: () => void;
  onClose: () => void;
}

const ADMIN_PASSCODE = 'triassa';

export function AdminLoginModal({ onSuccess, onClose }: AdminLoginModalProps) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (passcode.trim().toLowerCase() === ADMIN_PASSCODE) {
      onSuccess();
    } else {
      setError('Clau incorrecta. Utilitzeu «triassa» per accedir a l’administració.');
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14120F]/72 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-[#F4EFE6] border border-[#DDD4C5] rounded-sm max-w-md w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#FAF7F1] border-b border-[#DDD4C5] flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#6B645A]">
            <Lock className="w-3.5 h-3.5 text-[#4A5D4E]" />
            <span>Portal d’Administració</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tancar accés administrador"
            className="w-8 h-8 inline-flex items-center justify-center text-[#5C554B] hover:text-[#1C1A17] rounded-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <h2
              id="admin-login-title"
              className="font-serif text-2xl font-medium text-[#1C1A17] mb-1"
            >
              Accés Administrador
            </h2>
            <p className="text-xs text-[#5C554B] leading-relaxed">
              Gestioneu el calendari Gantt R7.5, l’elasticitat de preus, el registre de la llista
              d’espera i els preus del Rebost.
            </p>
          </div>

          <div>
            <label
              htmlFor="admin-passcode"
              className="block text-xs font-medium text-[#1C1A17] mb-1.5"
            >
              Clau d’accés
            </label>
            <input
              id="admin-passcode"
              type="password"
              autoFocus
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setError(null);
              }}
              placeholder="Introduïu la clau"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17] focus:border-[#4A5D4E] focus:outline-none"
            />
            <p className="mt-1.5 text-[11px] font-mono text-[#6B645A]">
              Clau de demostració: <span className="text-[#1C1A17]">triassa</span>
            </p>
          </div>

          {error && (
            <p role="alert" className="text-xs text-[#8C3725]">
              {error}
            </p>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer"
            >
              Entrar a Administració
            </button>
            <button
              type="button"
              onClick={onSuccess}
              className="py-2.5 px-4 text-xs font-medium text-[#1C1A17] bg-white border border-[#CFC6B6] hover:border-[#4A5D4E] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              Accés ràpid
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
