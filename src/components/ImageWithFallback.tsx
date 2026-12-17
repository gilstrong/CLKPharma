import { useState } from 'react';
import { FlaskConical } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-sky-50 border border-slate-200 p-8 text-center ${className}`}
      >
        <FlaskConical className="h-8 w-8 text-sky-700 mb-3" strokeWidth={1.5} />
        <p className="text-sm font-semibold text-slate-900">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-slate-500 max-w-xs">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
