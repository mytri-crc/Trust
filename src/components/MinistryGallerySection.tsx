import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon, X } from 'lucide-react';
import {
  MINISTRY_GALLERY_DATA,
  MINISTRY_GALLERY_SLOTS,
  VERIFIED_UPLOADED_PHOTOS,
} from '../data/trustContent';
import {
  filterGalleryItemsByCategory,
  getGalleryCategoryFilters,
  getGalleryDisplayItems,
  resolveAssetPath,
} from '../utils/trustLogic';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export function MinistryGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxImgLoaded, setLightboxImgLoaded] = useState(false);
  const lightboxImgRef = useRef<HTMLImageElement | null>(null);

  const allGalleryItems = useMemo(
    () => getGalleryDisplayItems(MINISTRY_GALLERY_SLOTS, VERIFIED_UPLOADED_PHOTOS),
    []
  );
  const categoryFilters = useMemo(
    () => getGalleryCategoryFilters(allGalleryItems),
    [allGalleryItems]
  );
  const visibleItems = useMemo(
    () => filterGalleryItemsByCategory(allGalleryItems, selectedCategory),
    [allGalleryItems, selectedCategory]
  );

  const uploadedCount = allGalleryItems.filter((item) => item.imageSrc.length > 0).length;
  const hasRealPhotos = uploadedCount > 0;
  const baseUrl =
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';

  const activeLightboxItem =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;
  const activeLightboxSrc = activeLightboxItem
    ? resolveAssetPath(activeLightboxItem.imageSrc, baseUrl)
    : '';

  useEffect(() => {
    if (!activeLightboxSrc) {
      setLightboxImgLoaded(false);
      return;
    }
    if (lightboxImgRef.current?.complete && lightboxImgRef.current.naturalWidth > 0) {
      setLightboxImgLoaded(true);
    } else {
      setLightboxImgLoaded(false);
    }
  }, [activeLightboxSrc]);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % Math.max(1, visibleItems.length)
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + Math.max(1, visibleItems.length)) % Math.max(1, visibleItems.length)
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF9F6] border-t border-[#E6E0D3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#E6E0D3]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
                {MINISTRY_GALLERY_DATA.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-3">
                {MINISTRY_GALLERY_DATA.heading}
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                {MINISTRY_GALLERY_DATA.subheading}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#4B5563] border-t lg:border-t-0 pt-3 lg:pt-0 border-[#E6E0D3] shrink-0">
              <span>
                {hasRealPhotos
                  ? `${uploadedCount} Original Trust Photograph${uploadedCount === 1 ? '' : 's'}`
                  : 'Archival Photo Gallery'}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{Math.max(1, categoryFilters.length - 1)} Gallery Categories</span>
            </p>
          </div>
        </Reveal>

        {hasRealPhotos && categoryFilters.length > 1 && (
          <Reveal delay={0.04}>
            <div className="mb-10">
              <div
                role="group"
                aria-label="Filter original Trust photographs by category"
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3F0E8] border border-[#E6E0D3] rounded-md w-full lg:w-fit"
              >
                {categoryFilters.map((tab) => {
                  const isSelected = selectedCategory === tab.category;
                  return (
                    <button
                      key={tab.category}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectCategory(tab.category)}
                      className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C59B27] ${
                        isSelected
                          ? 'bg-[#0F2342] text-[#FAF9F6]'
                          : 'text-[#1F2937] hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`ml-1.5 text-[11px] tabular-nums ${
                          isSelected ? 'text-[#D8B142]' : 'text-[#4B5563]'
                        }`}
                      >
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}

        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {visibleItems.map((item, idx) => {
              const hasPhoto = Boolean(item.imageSrc && item.imageSrc.trim().length > 0);
              const frameBgClass =
                hasPhoto && item.objectFit === 'contain'
                  ? 'bg-[#09172d] p-2'
                  : 'bg-gradient-to-b from-[#EAE4D7] to-[#DDD5C2]';

              return (
                <figure
                  key={item.id}
                  className="bg-white border border-[#E6E0D3] rounded-lg overflow-hidden flex flex-col h-full shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]"
                >
                  <div
                    className={`aspect-[4/3] w-full ${frameBgClass} border-b border-[#E6E0D3] overflow-hidden shrink-0 relative group`}
                  >
                    {hasPhoto ? (
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`View full photograph: ${item.title}`}
                        className="w-full h-full block relative cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                      >
                        <EditorialImage
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          fallbackTitle={item.title}
                          objectPosition={item.objectPosition}
                          objectFit={item.objectFit}
                          className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded bg-[#0F2342]/80 border border-[#C59B27]/60 text-[#FAF9F6] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Expand className="w-4 h-4" />
                        </span>
                      </button>
                    ) : (
                      <div
                        role="img"
                        aria-label={`${item.imageAlt} — Photo Coming Soon (Trust Original)`}
                        className="w-full h-full p-5 sm:p-6 flex flex-col justify-between text-center"
                      >
                        <div className="flex items-center justify-between text-[11px] font-semibold tracking-widest uppercase text-[#856108]">
                          <span className="tabular-nums">Frame {item.slotNumber}</span>
                          <span>{item.category}</span>
                        </div>

                        <div className="border border-[#C59B27]/50 rounded-sm px-4 py-6 flex flex-col items-center justify-center bg-[#FAF9F6]/85">
                          <div className="w-11 h-11 rounded-full border border-[#C59B27]/60 bg-[#F3F0E8] flex items-center justify-center mb-3">
                            <ImageIcon className="w-5 h-5 text-[#856108]" aria-hidden="true" />
                          </div>
                          <p className="font-serif text-sm font-semibold text-[#0F2342] max-w-[22ch] text-balance">
                            {item.title}
                          </p>
                          <p className="text-[11px] font-medium text-[#856108] mt-1">
                            Photo Coming Soon (Trust Original)
                          </p>
                        </div>

                        <div className="text-[11px] text-[#4B5563] tracking-wide">
                          {item.aspectHint}
                        </div>
                      </div>
                    )}
                  </div>

                  <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#856108]">
                        <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}.</span>
                        <span>{item.category}</span>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0F2342] text-balance">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="text-sm leading-relaxed text-[#4B5563]">{item.caption}</p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#E6E0D3] flex items-center justify-between gap-2 text-xs text-[#4B5563]">
                      <span>Mytri Creations Trust Archive</span>
                      {hasPhoto && (
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="font-semibold text-[#0F2342] hover:text-[#856108] transition-colors cursor-pointer"
                        >
                          View Original
                        </button>
                      )}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Accessible Lightbox Modal for Uncropped Original Photo Inspection */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#071122]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-[#C59B27]/50 rounded-xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="bg-[#0F2342] text-[#FAF9F6] px-5 py-3.5 flex items-center justify-between gap-4 border-b border-[#C59B27]/30">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-[#D8B142]">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-serif text-base sm:text-lg font-semibold truncate">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
                className="p-2 rounded text-[#FAF9F6] hover:bg-[#17325C] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C59B27]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#09172d] flex-1 min-h-[240px] flex items-center justify-center p-3 overflow-hidden relative">
              <img
                ref={lightboxImgRef}
                src={activeLightboxSrc}
                alt={activeLightboxItem.imageAlt}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                onLoad={() => setLightboxImgLoaded(true)}
                className={`max-h-[65vh] w-auto h-auto max-w-full object-contain rounded-sm transition-opacity duration-300 ease-out ${
                  lightboxImgLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F2342]/85 border border-[#C59B27]/60 text-[#FAF9F6] hover:bg-[#17325C] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % visibleItems.length
                      )
                    }
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F2342]/85 border border-[#C59B27]/60 text-[#FAF9F6] hover:bg-[#17325C] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-[#FAF9F6] border-t border-[#E6E0D3] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#4B5563]">
              <p>{activeLightboxItem.caption || activeLightboxItem.imageAlt}</p>
              <span className="tabular-nums font-medium text-[#0F2342]">
                {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
