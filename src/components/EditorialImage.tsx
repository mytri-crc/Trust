import { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { KN_PHOTO_COMING_SOON } from '../i18n/kannadaContent';
import { resolveAssetPath } from '../utils/trustLogic';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: 'center' | 'top';
  objectFit?: 'cover' | 'contain';
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full',
  fallbackTitle = 'Mytri Creations Trust Archive',
  objectPosition = 'center',
  objectFit = 'cover',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width = 800,
  height = 600,
}: EditorialImageProps) {
  const { language } = useLanguage();
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const comingSoonText =
    language === 'kn' ? KN_PHOTO_COMING_SOON : 'Photo Coming Soon (Trust Original)';
  const baseUrl =
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';
  const resolvedSrc = resolveAssetPath(src, baseUrl);
  const hasSrc = resolvedSrc.length > 0;

  useEffect(() => {
    setHasError(false);
    // Avoid keeping already-cached images transparent across src swaps
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [resolvedSrc]);

  if (!hasSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={`${alt} — ${comingSoonText}`}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EAE4D7] via-[#E5DEC9] to-[#DDD5C2] text-[#0F2342] border border-[#D6CEBE]"
      >
        <div className="w-12 h-12 rounded-full border border-[#C59B27]/60 bg-[#FAF9F6] flex items-center justify-center mb-3">
          <Camera className="w-5 h-5 text-[#856108]" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-1.5">
          {comingSoonText}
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
      ref={imgRef}
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`${className} ${fitClass} ${positionClass} transition-opacity duration-500 ease-out ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
