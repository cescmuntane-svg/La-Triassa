interface ProvisionIllustrationProps {
  variant: 'breakfast' | 'brasa' | 'stargazing' | 'guide';
  title: string;
}

export function ProvisionIllustration({ variant, title }: ProvisionIllustrationProps) {
  return (
    <div
      role="img"
      aria-label={title}
      className="w-full h-full bg-[#ECEFE9] relative flex flex-col items-center justify-center overflow-hidden p-8 select-none"
    >
      {/* Subtle architectural contour background */}
      <svg
        viewBox="0 0 400 300"
        fill="none"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M-20 245 C 80 190, 170 230, 260 175 C 330 130, 380 155, 430 120"
          stroke="#9CA89E"
          strokeWidth="0.75"
        />
        <path
          d="M-20 265 C 95 215, 190 250, 285 198 C 350 160, 395 178, 430 150"
          stroke="#9CA89E"
          strokeWidth="0.75"
        />
        <path
          d="M-20 285 C 110 242, 210 272, 310 225 C 365 195, 405 205, 430 185"
          stroke="#9CA89E"
          strokeWidth="0.75"
        />
      </svg>

      {/* Center botanical / editorial plate emblem */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {variant === 'breakfast' && (
          <svg viewBox="0 0 120 96" className="w-28 h-24 text-[#1D3B2F]" fill="none" stroke="currentColor" strokeWidth="1.25">
            {/* Horizon sun rising over Puigdefrou */}
            <path d="M16 74 L104 74" />
            <path d="M36 74 A24 24 0 0 1 84 74" />
            <path d="M60 32 L60 22" />
            <path d="M34 44 L27 38" />
            <path d="M86 44 L93 38" />
            {/* Hand-thrown stoneware vessel */}
            <path d="M44 58 C44 46, 76 46, 76 58 L73 74 L47 74 Z" fill="#F8F9F7" />
            <path d="M76 59 C83 59, 83 68, 74 68" />
            <path d="M54 44 C52 38, 56 36, 54 31" strokeDasharray="2 2" />
            <path d="M64 44 C62 38, 66 36, 64 31" strokeDasharray="2 2" />
          </svg>
        )}

        {variant === 'brasa' && (
          <svg viewBox="0 0 120 96" className="w-28 h-24 text-[#1D3B2F]" fill="none" stroke="currentColor" strokeWidth="1.25">
            {/* Stone hearth & oak logs */}
            <ellipse cx="60" cy="70" rx="34" ry="9" fill="#F8F9F7" />
            <path d="M36 69 L84 61" />
            <path d="M36 61 L84 69" />
            {/* Flame geometry */}
            <path d="M60 22 C69 36, 74 48, 60 62 C46 48, 51 36, 60 22 Z" fill="#F8F9F7" />
            <path d="M60 36 C64 44, 66 51, 60 58 C54 51, 56 44, 60 36 Z" />
            {/* Cast-iron grate lines */}
            <path d="M30 82 L90 82" />
          </svg>
        )}

        {variant === 'stargazing' && (
          <svg viewBox="0 0 120 96" className="w-28 h-24 text-[#1D3B2F]" fill="none" stroke="currentColor" strokeWidth="1.25">
            {/* Celestial hemisphere */}
            <circle cx="60" cy="48" r="30" strokeDasharray="3 3" />
            <circle cx="60" cy="48" r="18" />
            <path d="M60 12 L60 84" strokeOpacity="0.45" />
            <path d="M24 48 L96 48" strokeOpacity="0.45" />
            {/* North star & constellation points */}
            <path d="M60 38 L62.5 45.5 L70 48 L62.5 50.5 L60 58 L57.5 50.5 L50 48 L57.5 45.5 Z" fill="#1D3B2F" />
            <circle cx="39" cy="30" r="2" fill="#1D3B2F" />
            <circle cx="82" cy="34" r="1.5" fill="#1D3B2F" />
            <circle cx="78" cy="66" r="2" fill="#1D3B2F" />
            <circle cx="42" cy="65" r="1.5" fill="#1D3B2F" />
          </svg>
        )}

        {variant === 'guide' && (
          <svg viewBox="0 0 120 96" className="w-28 h-24 text-[#1D3B2F]" fill="none" stroke="currentColor" strokeWidth="1.25">
            {/* Ridge elevation & compass needle */}
            <path d="M16 74 L44 36 L62 56 L78 28 L104 74 Z" fill="#F8F9F7" />
            <path d="M44 36 L52 50 L62 56" />
            <path d="M78 28 L72 46" />
            <circle cx="32" cy="28" r="10" />
            <path d="M32 21 L34 28 L32 35 L30 28 Z" fill="#1D3B2F" />
            <path d="M12 74 L108 74" />
          </svg>
        )}

        <div className="mt-4 text-[11px] font-mono tracking-wider text-[#525C56]">
          41°58′N · 2°35′E · LES GUILLERIES
        </div>
      </div>
    </div>
  );
}
