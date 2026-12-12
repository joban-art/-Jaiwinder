import { useState } from 'react';
import { Box } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackSubLabel?: string;
  fallbackGradient?: string;
  loading?: 'lazy' | 'eager';
  transparentFallback?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackSubLabel,
  fallbackGradient,
  loading = 'eager',
  transparentFallback = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (transparentFallback) {
      return null;
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col justify-between p-6 bg-[#111215] text-[#D7E2EA] border border-[#D7E2EA]/12 overflow-hidden ${className}`}
        style={
          fallbackGradient
            ? { backgroundImage: fallbackGradient }
            : undefined
        }
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 200 120"
          className="absolute right-4 top-4 w-28 h-20 opacity-15 pointer-events-none"
          fill="none"
        >
          <circle cx="135" cy="52" r="36" stroke="#BBCCD7" strokeWidth="1.2" />
          <ellipse
            cx="135"
            cy="52"
            rx="56"
            ry="18"
            transform="rotate(-22 135 52)"
            stroke="#BBCCD7"
            strokeWidth="1"
          />
        </svg>

        <div className="flex items-center justify-between">
          <Box className="w-5 h-5 text-[#BBCCD7]/60" aria-hidden="true" />
          {fallbackSubLabel ? (
            <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/55 font-light">
              {fallbackSubLabel}
            </span>
          ) : null}
        </div>

        {fallbackLabel ? (
          <div>
            <span className="text-lg sm:text-xl font-bold uppercase tracking-wide text-[#D7E2EA]/90 block leading-tight">
              {fallbackLabel}
            </span>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
