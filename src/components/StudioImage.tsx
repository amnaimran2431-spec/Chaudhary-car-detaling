import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function StudioImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14151B] via-[#0B0C0F] to-[#17140E] border border-white/10 p-6 text-center ${className}`}
      >
        <ShieldCheck className="w-8 h-8 text-[#C8A45D] mb-2 opacity-80" />
        <span className="text-xs font-medium tracking-wide text-[#D4D7DD] max-w-[22ch]">{alt}</span>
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
      style={{ objectPosition }}
      className={className}
    />
  );
}
