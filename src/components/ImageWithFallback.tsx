import React, {useState} from 'react';
import {Sparkles} from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E9D9CB] via-[#F8F3ED] to-[#E9D9CB] text-[#302522] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#C6A16B] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-lg tracking-wide text-[#302522]">
          {fallbackTitle ?? 'Poomagal Atelier'}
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
