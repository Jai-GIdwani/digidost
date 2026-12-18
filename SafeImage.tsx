import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-parchment border border-line p-8 text-center ${className}`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-light text-teal">
          <ShieldCheck className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="max-w-xs font-serif text-base font-medium text-navy">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
