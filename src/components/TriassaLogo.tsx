interface TriassaLogoProps {
  logoDataUrl?: string | null;
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Faithful vector rendering of the official "la Triassa" logo:
 * Inverted equilateral triangle interrupted by clean "la Triassa" wordmark,
 * with the stem of the "i" growing downward into organic roots inside the apex.
 */
export function TriassaLogo({
  logoDataUrl,
  inverted = false,
  size = 'md',
}: TriassaLogoProps) {
  if (logoDataUrl) {
    return (
      <img
        src={logoDataUrl}
        alt="la Triassa"
        className={`${
          size === 'lg' ? 'h-16' : size === 'sm' ? 'h-9' : 'h-11'
        } w-auto max-w-[180px] object-contain ${inverted ? 'brightness-0 invert' : ''}`}
      />
    );
  }

  const ink = inverted ? '#F4EFE6' : '#1C1A17';
  const heightClass = size === 'lg' ? 'h-20' : size === 'sm' ? 'h-10' : 'h-12';

  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0" aria-label="la Triassa">
      <svg
        viewBox="0 0 260 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClass} w-auto shrink-0`}
        role="img"
        aria-label="la Triassa — logotip triangle invertit amb arrels"
      >
        {/* Top bar + upper diagonal shoulders of inverted triangle */}
        <path
          d="M36 45 L18 18 L242 18 L224 45"
          stroke={ink}
          strokeWidth="2.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />

        {/* Lower diagonal legs meeting at the sharp bottom point */}
        <path
          d="M66 90 L130 180 L194 90"
          stroke={ink}
          strokeWidth="2.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />

        {/* Clean sans-serif wordmark "la Tr" and "assa" around the rooted "i" */}
        <text
          x="18"
          y="78"
          fill={ink}
          fontFamily="'DM Sans', sans-serif"
          fontWeight="400"
          fontSize="44"
          letterSpacing="-0.5"
        >
          la Tr
        </text>

        {/* Custom "i" with square dot and stem flowing into organic roots */}
        <rect x="123.5" y="45" width="4.4" height="4.8" fill={ink} />
        <path
          d="M125.7 56.5 L125.7 80.5 C125.7 89 124 94 116 98.5 C109 102 99 102 90 104.5"
          stroke={ink}
          strokeWidth="3.1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M125.7 80.5 C125.7 89 128 94.5 137 99 C145 103 156 103 166 106"
          stroke={ink}
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M125.7 81 C126.5 94 131 100 128 110 C125 119 116 125 112 135 C109.5 141 110 147 109 152"
          stroke={ink}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M127.5 104 C134 111 142 117 148 127 C151.5 133 152.5 139 154 144"
          stroke={ink}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M124.5 96 C117 104 109 111 103 120"
          stroke={ink}
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M127 112 C131 122 139 128 142 138 C143.5 143 142.5 149 144 154"
          stroke={ink}
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M121 122 C125 131 131 138 131 148 C131 154 128.5 159 129.5 164"
          stroke={ink}
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M113 101 C106 106 101 110 95 114"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M138 100 C146 106 152 111 159 116"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M116 128 C119 135 121 141 119.5 148"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M136 125 C139 131 144 134 148 138"
          stroke={ink}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />

        <text
          x="136"
          y="78"
          fill={ink}
          fontFamily="'DM Sans', sans-serif"
          fontWeight="400"
          fontSize="44"
          letterSpacing="-0.5"
        >
          assa
        </text>
      </svg>
    </span>
  );
}
