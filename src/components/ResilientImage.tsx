import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'La Triassa',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E7ECE6] text-[#1D3B2F] p-8 ${className}`}
      >
        <Mountain className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.25} />
        <span className="font-serif text-lg tracking-wide text-[#151B18]">{fallbackTitle}</span>
        <span className="text-xs text-[#525C56] mt-1">Les Guilleries · Girona</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
