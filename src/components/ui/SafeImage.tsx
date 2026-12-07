import { useState, type CSSProperties } from 'react';
import { Film } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1A1C20] via-[#121316] to-[#0C0C0C] text-[#D7E2EA]/60 select-none ${className}`}
      >
        <Film className="w-7 h-7 text-[#FFB400]/80" />
        <span className="text-xs font-medium tracking-wider uppercase px-4 text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={style}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
