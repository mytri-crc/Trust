import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { resolveAssetPath } from '../utils/trustLogic';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: 'center' | 'top';
  objectFit?: 'cover' | 'contain';
  loading?: 'lazy' | 'eager';
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full',
  fallbackTitle = 'Mytri Creations Trust Archive',
  objectPosition = 'center',
  objectFit = 'cover',
  loading = 'lazy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const baseUrl =
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';
  const resolvedSrc = resolveAssetPath(src, baseUrl);
  const hasSrc = resolvedSrc.length > 0;

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (!hasSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={`${alt} — Photo Coming Soon (Trust Original)`}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EAE4D7] via-[#E5DEC9] to-[#DDD5C2] text-[#0F2342] border border-[#D6CEBE]"
      >
        <div className="w-12 h-12 rounded-full border border-[#C59B27]/60 bg-[#FAF9F6] flex items-center justify-center mb-3">
          <Camera className="w-5 h-5 text-[#856108]" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-1.5">
          Photo Coming Soon (Trust Original)
        </p>
        <p className="font-serif text-base font-semibold text-[#0F2342] max-w-xs text-balance">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  const positionClass = objectPosition === 'top' ? 'object-top' : 'object-center';
  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} ${fitClass} ${positionClass}`}
    />
  );
}
