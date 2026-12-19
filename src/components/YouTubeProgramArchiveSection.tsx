import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, ExternalLink, Film, Mail, Video, Youtube } from 'lucide-react';
import { OFFICIAL_DOMAIN_EMAILS } from '../data/trustContent';
import {
  OFFICIAL_YOUTUBE_CHANNEL,
  OFFICIAL_YOUTUBE_VIDEOS_RAW,
  YOUTUBE_ARCHIVE_META,
} from '../data/youtubeCatalog';
import {
  CORE_PROGRAMME_LABELS,
  CORE_PROGRAMME_ORDER,
  filterVerifiedVideos,
  getAvailableProgrammeFilters,
  getVerifiedYouTubeVideos,
  type ProgrammeFilterKey,
  type VerifiedYouTubeVideo,
} from '../utils/youtubeLogic';
import { Reveal } from './Reveal';

interface YouTubeVideoCardProps {
  video: VerifiedYouTubeVideo;
}

function YouTubeVideoCard({ video }: YouTubeVideoCardProps) {
  const [embedBlocked, setEmbedBlocked] = useState(!video.embeddable);
  const [thumbSrc, setThumbSrc] = useState(video.thumbnailUrl);
  const [thumbLoaded, setThumbLoaded] = useState(false);
  const thumbRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (thumbRef.current?.complete && thumbRef.current.naturalWidth > 0) {
      setThumbLoaded(true);
    } else {
      setThumbLoaded(false);
    }
  }, [thumbSrc]);

  return (
    <article className="bg-[#FAF9F6] border border-[#E6E0D3] rounded-lg overflow-hidden flex flex-col h-full shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]">
      <div className="aspect-video w-full bg-[#09172d] relative overflow-hidden border-b border-[#E6E0D3] shrink-0">
        {embedBlocked ? (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-5 text-center text-[#FAF9F6]">
            <img
              ref={thumbRef}
              src={thumbSrc}
              alt={video.title}
              width={480}
              height={360}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setThumbLoaded(true)}
              onError={() => {
                if (thumbSrc !== video.fallbackThumbnailUrl) {
                  setThumbSrc(video.fallbackThumbnailUrl);
                }
              }}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                thumbLoaded ? 'opacity-25' : 'opacity-0'
              }`}
            />
            <div className="relative z-10 max-w-xs space-y-2.5">
              <div className="w-10 h-10 rounded-full border border-[#D8B142]/60 bg-[#0F2342]/90 flex items-center justify-center mx-auto">
                <AlertCircle className="w-5 h-5 text-[#D8B142]" aria-hidden="true" />
              </div>
              <p className="text-xs sm:text-sm font-medium leading-snug text-[#FAF9F6]">
                Embedded playback is restricted by YouTube for this video.
              </p>
              <a
                href={video.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded transition-colors"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <iframe
            src={video.embedUrl}
            title={video.title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onError={() => setEmbedBlocked(true)}
            className="w-full h-full border-0"
          />
        )}
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase bg-[#0F2342] text-[#D8B142] rounded-sm">
            {video.programmeLabel}
          </span>
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0F2342] leading-snug text-balance">
            {video.title}
          </h3>
        </div>

        <div className="pt-3 border-t border-[#E6E0D3] flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#4B5563]">
            {embedBlocked ? 'External playback link' : 'Click player above to play'}
          </span>

          <a
            href={video.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#856108] hover:text-[#0F2342] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
          >
            <span>Watch on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function YouTubeProgramArchiveSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProgrammeFilterKey>('all');

  const verifiedVideos = useMemo(
    () => getVerifiedYouTubeVideos(OFFICIAL_YOUTUBE_VIDEOS_RAW),
    []
  );
  const filterTabs = useMemo(
    () => getAvailableProgrammeFilters(verifiedVideos),
    [verifiedVideos]
  );
  const filteredVideos = useMemo(
    () => filterVerifiedVideos(verifiedVideos, selectedCategory),
    [verifiedVideos, selectedCategory]
  );

  const selectedLabel =
    filterTabs.find((tab) => tab.key === selectedCategory)?.label ?? 'All Programmes';

  return (
    <section
      id="videos"
      aria-labelledby="official-videos-heading"
      className="scroll-mt-16 py-16 sm:py-24 bg-white border-t border-[#E6E0D3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#E6E0D3]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
                {YOUTUBE_ARCHIVE_META.eyebrow}
              </p>
              <h2
                id="official-videos-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-3"
              >
                {YOUTUBE_ARCHIVE_META.heading}
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                {YOUTUBE_ARCHIVE_META.subheading}
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2 border-t lg:border-t-0 pt-3 lg:pt-0 border-[#E6E0D3] shrink-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                {OFFICIAL_YOUTUBE_CHANNEL.channelUrl.trim().length > 0 && (
                  <a
                    href={OFFICIAL_YOUTUBE_CHANNEL.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                  >
                    <Youtube className="w-4 h-4 text-[#D8B142]" aria-hidden="true" />
                    <span>Visit Our YouTube Channel</span>
                  </a>
                )}
                <p className="text-xs sm:text-sm text-[#4B5563]">
                  <span>
                    {verifiedVideos.length > 0
                      ? `${verifiedVideos.length} Verified Video${verifiedVideos.length === 1 ? '' : 's'}`
                      : 'Verified YouTube Archive'}
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>16:9 Responsive Player</span>
                </p>
              </div>

              <a
                href={`mailto:${OFFICIAL_DOMAIN_EMAILS.media.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                <span>Media &amp; Broadcasts: {OFFICIAL_DOMAIN_EMAILS.media.email}</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Programme Category Filter Controls */}
        <Reveal delay={0.04}>
          <div className="mb-10">
            <div
              role="group"
              aria-label="Filter official videos by programme category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3F0E8] border border-[#E6E0D3] rounded-md w-full sm:w-fit"
            >
              {filterTabs.map((tab) => {
                const isSelected = selectedCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(tab.key)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C59B27] ${
                      isSelected
                        ? 'bg-[#0F2342] text-[#FAF9F6]'
                        : 'text-[#1F2937] hover:bg-[#FAF9F6]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {verifiedVideos.length > 0 && (
                      <span
                        className={`ml-1.5 text-[11px] tabular-nums ${
                          isSelected ? 'text-[#D8B142]' : 'text-[#4B5563]'
                        }`}
                      >
                        ({tab.count})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {filteredVideos.length > 0 ? (
          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {filteredVideos.map((video) => (
                <YouTubeVideoCard key={video.id} video={video} />
              ))}
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.08}>
            <div className="bg-[#FAF9F6] border border-[#E6E0D3] rounded-lg p-6 sm:p-10 shadow-[0_8px_26px_-12px_rgba(15,35,66,0.06)] space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-[#E6E0D3]">
                <div className="w-12 h-12 rounded-full border border-[#C59B27]/60 bg-white flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5 text-[#856108]" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#856108]">
                    {selectedCategory === 'all' ? 'Prepared Archive' : selectedLabel}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2342]">
                    {selectedCategory === 'all'
                      ? 'Prepared for Official Trust YouTube Broadcasts'
                      : `${selectedLabel} — Video Section Ready`}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B5563] max-w-2xl leading-relaxed">
                    {YOUTUBE_ARCHIVE_META.emptyArchiveNote}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CORE_PROGRAMME_ORDER.map((programmeKey) => {
                  const programmeLabel = CORE_PROGRAMME_LABELS[programmeKey];
                  const isActiveCard = selectedCategory === programmeKey;
                  return (
                    <button
                      key={programmeKey}
                      type="button"
                      onClick={() => setSelectedCategory(programmeKey)}
                      className={`text-left p-5 rounded-md border transition-all cursor-pointer flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] ${
                        isActiveCard
                          ? 'bg-white border-[#C59B27] shadow-[0_8px_24px_-12px_rgba(15,35,66,0.12)]'
                          : 'bg-white border-[#E6E0D3] hover:border-[#C59B27]/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-8 h-8 rounded border border-[#E6E0D3] bg-[#FAF9F6] flex items-center justify-center shrink-0">
                          <Film className="w-4 h-4 text-[#0F2342]" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold tracking-wider uppercase text-[#856108]">
                          Category Ready
                        </span>
                      </div>
                      <div>
                        <p className="font-serif text-lg font-semibold text-[#0F2342] text-balance">
                          {programmeLabel}
                        </p>
                        <p className="text-xs text-[#4B5563] mt-1">
                          Awaiting verified video links
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
