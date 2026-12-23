import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Expand,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import {
  MINISTRY_GALLERY_SLOTS,
  VERIFIED_UPLOADED_PHOTOS,
} from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import { KN_GALLERY_CATEGORIES, KN_PHOTO_COMING_SOON } from '../i18n/kannadaContent';
import {
  filterGalleryItemsByCategory,
  getGalleryCategoryFilters,
  getGalleryDisplayItems,
  resolveAssetPath,
} from '../utils/trustLogic';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export function MinistryGallerySection() {
  const { t, language } = useLanguage();
  const isKn = language === 'kn';
  const getCategoryLabel = (category: string, fallbackLabel?: string) =>
    isKn ? KN_GALLERY_CATEGORIES[category] ?? fallbackLabel ?? category : fallbackLabel ?? category;
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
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
  const categoryBreakdown = useMemo(
    () => categoryFilters.filter((tab) => tab.category !== 'All'),
    [categoryFilters]
  );
  const previewPhotos = useMemo(() => {
    const pick = (cat: string) =>
      allGalleryItems.find((item) => item.category === cat && item.imageSrc.length > 0);
    const curated = [
      pick('History'),
      pick('Stage Programmes'),
      pick('Sound & Light Shows'),
    ].filter((item): item is NonNullable<typeof item> => Boolean(item));
    if (curated.length >= 3) {
      return curated;
    }
    return allGalleryItems.filter((item) => item.imageSrc.length > 0).slice(0, 3);
  }, [allGalleryItems]);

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

  const handleOpenFolderAtCategory = (category: string) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
    setIsExpanded(true);
  };

  const handleToggleFolder = () => {
    setIsExpanded((prev) => {
      if (prev) {
        setLightboxIndex(null);
      }
      return !prev;
    });
  };

  return (
    <section
      id="gallery"
      aria-labelledby="ministry-gallery-heading"
      className="scroll-mt-16 py-16 sm:py-20 bg-[#FAF9F6] border-t border-[#E6E0D3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Single Consolidated "Ministry in Pictures" Folder / Expandable Card */}
          <div className="bg-white border border-[#C59B27]/50 rounded-xl overflow-hidden shadow-[0_12px_36px_-16px_rgba(15,35,66,0.14)]">
            <div
              aria-hidden="true"
              className="h-1 w-full bg-gradient-to-r from-[#0F2342] via-[#C59B27] to-[#0F2342]"
            />

            {/* Folder Header & Summary */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#856108]">
                    {isExpanded ? (
                      <FolderOpen className="w-4 h-4 text-[#C59B27] shrink-0" aria-hidden="true" />
                    ) : (
                      <Folder className="w-4 h-4 text-[#C59B27] shrink-0" aria-hidden="true" />
                    )}
                    <span>{t.gallery.eyebrow}</span>
                  </div>

                  <div>
                    <h2
                      id="ministry-gallery-heading"
                      className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-2"
                    >
                      {t.gallery.heading}
                    </h2>
                    <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-2xl">
                      {t.gallery.subheading}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-[#0F2342]">
                    <span>
                      {hasRealPhotos
                        ? `${uploadedCount} ${t.gallery.photosUnit}`
                        : t.gallery.eyebrow}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-[#C59B27]">
                      ·
                    </span>
                    <span>
                      {Math.max(1, categoryBreakdown.length)} {t.gallery.categoriesUnit}
                    </span>
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleToggleFolder}
                      aria-expanded={isExpanded}
                      aria-controls="ministry-gallery-content"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                    >
                      {isExpanded ? (
                        <>
                          <FolderOpen className="w-4 h-4 text-[#D8B142] shrink-0" aria-hidden="true" />
                          <span>{t.gallery.hideBtn}</span>
                          <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <Folder className="w-4 h-4 text-[#D8B142] shrink-0" aria-hidden="true" />
                          <span>{t.gallery.openBtn}</span>
                          <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Compact 3-Thumbnail Folder Preview */}
                {previewPhotos.length > 0 && (
                  <div className="lg:col-span-5">
                    <button
                      type="button"
                      onClick={() => handleOpenFolderAtCategory('All')}
                      aria-label="Open Ministry in Pictures photo archive"
                      className="w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] rounded-lg"
                    >
                      <div className="grid grid-cols-3 gap-2.5 p-2.5 rounded-lg bg-[#F3F0E8] border border-[#E6E0D3] group-hover:border-[#C59B27]/70 transition-colors">
                        {previewPhotos.map((photo) => (
                          <div
                            key={photo.id}
                            className="aspect-[4/3] overflow-hidden rounded bg-[#0F2342] border border-[#E6E0D3]"
                          >
                            <EditorialImage
                              src={photo.imageSrc}
                              alt={photo.imageAlt}
                              fallbackTitle={photo.title}
                              objectPosition={photo.objectPosition}
                              objectFit="cover"
                              className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        ))}
                      </div>
                      <p className="text-[11px] font-medium text-[#4B5563] mt-2 text-left lg:text-right group-hover:text-[#0F2342] transition-colors">
                        {t.gallery.previewHint}
                      </p>
                    </button>
                  </div>
                )}
              </div>

              {/* Single Unified Clickable Category Breakdown Inside the Folder */}
              {hasRealPhotos && categoryFilters.length > 0 && (
                <div className="mt-7 pt-6 border-t border-[#E6E0D3]">
                  <p className="text-[11px] font-semibold tracking-widest uppercase text-[#856108] mb-3">
                    {t.gallery.categoryBreakdownLabel}
                  </p>
                  <div
                    role="group"
                    aria-label="Browse Ministry in Pictures by category"
                    className="flex flex-wrap items-center gap-2"
                  >
                    {(isExpanded ? categoryFilters : categoryBreakdown).map((tab) => {
                      const isActive = isExpanded && selectedCategory === tab.category;
                      return (
                        <button
                          key={tab.category}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => handleOpenFolderAtCategory(tab.category)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C59B27] ${
                            isActive
                              ? 'bg-[#0F2342] border-[#0F2342] text-[#FAF9F6]'
                              : 'bg-[#FAF9F6] border-[#E6E0D3] text-[#1F2937] hover:border-[#C59B27] hover:text-[#0F2342]'
                          }`}
                        >
                          <span>{getCategoryLabel(tab.category, tab.label)}</span>
                          <span
                            className={`text-[11px] tabular-nums ${
                              isActive ? 'text-[#D8B142]' : 'text-[#4B5563]'
                            }`}
                          >
                            ({tab.count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Expandable Full Gallery Grid */}
            {isExpanded && (
              <div
                id="ministry-gallery-content"
                className="border-t border-[#E6E0D3] bg-[#FAF9F6] p-6 sm:p-8 lg:p-10"
              >
                {hasRealPhotos && (
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E6E0D3]">
                    <p className="text-xs sm:text-sm font-medium text-[#0F2342]">
                      <span>
                        {selectedCategory === 'All'
                          ? t.gallery.allCategories
                          : getCategoryLabel(selectedCategory)}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#C59B27]">
                        ·
                      </span>
                      <span className="text-[#4B5563] tabular-nums">
                        {t.gallery.showingLabel} {visibleItems.length} {t.gallery.ofLabel}{' '}
                        {uploadedCount}
                      </span>
                    </p>
                    {selectedCategory !== 'All' && (
                      <button
                        type="button"
                        onClick={() => handleSelectCategory('All')}
                        className="text-xs font-semibold text-[#856108] hover:text-[#0F2342] underline underline-offset-4 cursor-pointer"
                      >
                        {t.gallery.showAllPrefix} {uploadedCount}
                      </button>
                    )}
                  </div>
                )}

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
                              aria-label={`${item.imageAlt} — ${isKn ? KN_PHOTO_COMING_SOON : 'Photo Coming Soon (Trust Original)'}`}
                              className="w-full h-full p-5 sm:p-6 flex flex-col justify-between text-center"
                            >
                              <div className="flex items-center justify-between text-[11px] font-semibold tracking-widest uppercase text-[#856108]">
                                <span className="tabular-nums">Frame {item.slotNumber}</span>
                                <span>{getCategoryLabel(item.category)}</span>
                              </div>

                              <div className="border border-[#C59B27]/50 rounded-sm px-4 py-6 flex flex-col items-center justify-center bg-[#FAF9F6]/85">
                                <div className="w-11 h-11 rounded-full border border-[#C59B27]/60 bg-[#F3F0E8] flex items-center justify-center mb-3">
                                  <ImageIcon className="w-5 h-5 text-[#856108]" aria-hidden="true" />
                                </div>
                                <p className="font-serif text-sm font-semibold text-[#0F2342] max-w-[22ch] text-balance">
                                  {item.title}
                                </p>
                                <p className="text-[11px] font-medium text-[#856108] mt-1">
                                  {isKn ? KN_PHOTO_COMING_SOON : 'Photo Coming Soon (Trust Original)'}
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
                              <span>{getCategoryLabel(item.category)}</span>
                            </div>
                            <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0F2342] text-balance">
                              {item.title}
                            </h3>
                            {item.caption && (
                              <p className="text-sm leading-relaxed text-[#4B5563]">{item.caption}</p>
                            )}
                          </div>

                          <div className="pt-3 border-t border-[#E6E0D3] flex items-center justify-between gap-2 text-xs text-[#4B5563]">
                            <span>{t.gallery.archiveLabel}</span>
                            {hasPhoto && (
                              <button
                                type="button"
                                onClick={() => setLightboxIndex(idx)}
                                className="font-semibold text-[#0F2342] hover:text-[#856108] transition-colors cursor-pointer"
                              >
                                {t.gallery.viewOriginal}
                              </button>
                            )}
                          </div>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>

                <div className="mt-8 pt-6 border-t border-[#E6E0D3] flex justify-center">
                  <button
                    type="button"
                    onClick={handleToggleFolder}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2342] bg-white hover:bg-[#F3F0E8] border border-[#D6CEBE] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                  >
                    <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.gallery.collapseBtn}</span>
                  </button>
                </div>
              </div>
            )}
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
                  {getCategoryLabel(activeLightboxItem.category)}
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
