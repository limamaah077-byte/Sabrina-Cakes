import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Sabrina Cakes',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F3EFEA] text-[#594843] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8E354A]/70"
        >
          <path
            d="M18 5C19.5 7.5 21 9.5 18 12C15 9.5 16.5 7.5 18 5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="8"
            y="14"
            width="20"
            height="12"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8 19C10.5 21 13 18 15.5 20C18 22 20.5 18 23 20C25.5 22 26.5 20 28 19"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M5 29H31" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span className="font-display text-lg font-medium text-[#2A1E1B]">{fallbackTitle}</span>
        <span className="text-xs text-[#594843] mt-1">Confeitaria Artesanal</span>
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
