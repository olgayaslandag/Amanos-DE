'use client';

import { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: StaticImageData | string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  fallbackLabel?: string;
}

export default function SafeImage({
  src,
  alt,
  className = '',
  fill = false,
  width,
  height,
  priority = false,
  sizes,
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-primary-container via-light-primary to-[#102034] text-light-on-primary-container p-6 ${
          fill ? 'absolute inset-0 w-full h-full' : 'w-full h-full'
        }`}
      >
        <Building2 className="w-8 h-8 mb-2 text-light-secondary opacity-85" aria-hidden="true" />
        <span className="font-label text-xs uppercase tracking-wider text-center text-light-on-primary/80">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes || '100vw'}
        priority={priority}
        referrerPolicy="no-referrer"
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 600}
      sizes={sizes || '(max-width: 768px) 100vw, 33vw'}
      priority={priority}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
