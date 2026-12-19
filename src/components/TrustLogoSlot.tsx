import { resolveAssetPath } from '../utils/trustLogic';

interface TrustLogoSlotProps {
  src?: string;
  alt?: string;
  shape?: 'square' | 'circle';
  size?: 'sm' | 'md';
  tone?: 'light' | 'dark';
  priority?: boolean;
}

const DEFAULT_CREST_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="8" fill="#0F2342"/>
  <rect x="4" y="4" width="56" height="56" rx="6" stroke="#C59B27" stroke-opacity="0.75" stroke-width="1.5"/>
  <circle cx="32" cy="32" r="18" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="2 2"/>
  <path d="M32 17V47M22 27H42" stroke="#D8B142" stroke-width="2.4" stroke-linecap="round"/>
</svg>
`.trim());

const DEFAULT_LOGO_DATA_URI = `data:image/svg+xml;utf8,${DEFAULT_CREST_SVG}`;

export function TrustLogoSlot({
  src,
  alt = 'Trust Logo',
  shape = 'square',
  size = 'sm',
  tone = 'light',
  priority = false,
}: TrustLogoSlotProps) {
  const baseUrl =
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';
  const resolvedSrc = resolveAssetPath(src, baseUrl);
  const hasUploadedLogo = resolvedSrc.length > 0;
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-md';

  if (hasUploadedLogo) {
    const uploadedSizeClass =
      size === 'md' ? 'h-14 w-auto max-w-[190px] px-2.5 py-1' : 'h-9 w-auto max-w-[116px] px-1.5 py-0.5';
    const uploadedFrameClass =
      tone === 'dark'
        ? 'border-[#C59B27]/60 bg-white'
        : 'border-[#E6E0D3] bg-transparent';

    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 overflow-hidden border ${shapeClass} ${uploadedSizeClass} ${uploadedFrameClass}`}
      >
        <img
          src={resolvedSrc}
          alt={alt}
          width={1552}
          height={640}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          className="h-full w-auto max-w-full aspect-[1552/640] object-contain"
        />
      </span>
    );
  }

  const sizeClass = size === 'md' ? 'w-12 h-12' : 'w-9 h-9';
  const frameClass =
    tone === 'dark'
      ? 'border-[#C59B27]/50 bg-[#17325C]'
      : 'border-[#D6CEBE] bg-[#0F2342]';

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden border p-0.5 ${shapeClass} ${sizeClass} ${frameClass}`}
    >
      <img
        src={DEFAULT_LOGO_DATA_URI}
        alt={alt}
        width={64}
        height={64}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        referrerPolicy="no-referrer"
        className={`w-full h-full aspect-square object-contain ${shape === 'circle' ? 'rounded-full' : 'rounded-[4px]'}`}
      />
    </span>
  );
}
