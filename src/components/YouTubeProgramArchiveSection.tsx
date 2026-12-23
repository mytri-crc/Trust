import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Film,
  Mail,
  Play,
  Video,
  X,
  Youtube,
} from 'lucide-react';
import { OFFICIAL_DOMAIN_EMAILS } from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import {
  KN_YOUTUBE_PROGRAMME_LABELS,
  KN_YOUTUBE_UI_EXTRA,
} from '../i18n/kannadaContent';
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
  type TrustVideoProgramme,
  type VerifiedYouTubeVideo,
} from '../utils/youtubeLogic';
import { Reveal } from './Reveal';

interface VideoThumbnailCardProps {
  video: VerifiedYouTubeVideo;
  isActive: boolean;
  onPlay: (video: VerifiedYouTubeVideo) => void;
}

function VideoThumbnailCard({ video, isActive, onPlay }: VideoThumbnailCardProps) {
  const { t, language } = useLanguage();
  const isKn = language === 'kn';
  const displayProgrammeLabel = isKn
    ? KN_YOUTUBE_PROGRAMME_LABELS[video.programme] ?? video.programmeLabel
    : video.programmeLabel;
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
    <article
      className={`rounded-lg overflow-hidden border flex flex-col h-full transition-all ${
        isActive
          ? 'bg-[#FAF9F6] border-[#C59B27] ring-1 ring-[#C59B27]/60 shadow-[0_12px_28px_-14px_rgba(15,35,66,0.2)]'
          : 'bg-[#FAF9F6] border-[#E6E0D3] hover:border-[#C59B27]/75 shadow-[0_6px_20px_-12px_rgba(15,35,66,0.08)]'
      }`}
    >
      <button
        type="button"
        onClick={() => onPlay(video)}
        aria-label={`Play embedded video: ${video.title}`}
        className="group relative aspect-video w-full bg-[#09172d] overflow-hidden border-b border-[#E6E0D3] shrink-0 block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C59B27]"
      >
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
          className={`w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
            thumbLoaded ? 'opacity-90 group-hover:opacity-100' : 'opacity-0'
          }`}
        />

        <span
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-t from-[#071122]/80 via-[#071122]/15 to-transparent transition-opacity ${
            isActive ? 'opacity-85' : 'opacity-70 group-hover:opacity-80'
          }`}
        />

        <span
          aria-hidden="true"
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110 ${
            isActive
              ? 'bg-[#C59B27] text-[#0F2342]'
              : 'bg-[#0F2342]/90 border border-[#D8B142]/80 text-[#FAF9F6]'
          }`}
        >
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </span>

        {isActive && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-sm bg-[#C59B27] text-[#0F2342] text-[10px] font-bold tracking-wider uppercase">
            {t.videos.nowPlaying}
          </span>
        )}
      </button>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <span className="inline-block text-[10px] font-semibold tracking-wider uppercase text-[#856108]">
            {displayProgrammeLabel}
          </span>
          <h4 className="font-serif text-[15px] sm:text-base font-semibold text-[#0F2342] leading-snug line-clamp-2">
            {video.title}
          </h4>
        </div>

        <div className="pt-2.5 border-t border-[#E6E0D3] flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onPlay(video)}
            className="inline-flex items-center gap-1 font-semibold text-[#0F2342] hover:text-[#856108] transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
            <span>{isActive ? t.videos.nowPlaying : t.videos.watchHere}</span>
          </button>

          <a
            href={video.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#4B5563] hover:text-[#0F2342] transition-colors"
          >
            <span>{t.videos.youTubeShort}</span>
            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

interface VideoGroup {
  key: TrustVideoProgramme;
  label: string;
  videos: VerifiedYouTubeVideo[];
}

export function YouTubeProgramArchiveSection() {
  const { t, language } = useLanguage();
  const isKn = language === 'kn';
  const getProgrammeLabel = (key: string, fallbackLabel?: string) =>
    isKn
      ? KN_YOUTUBE_PROGRAMME_LABELS[key] ?? fallbackLabel ?? key
      : fallbackLabel ?? key;
  const [selectedCategory, setSelectedCategory] = useState<ProgrammeFilterKey>('all');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState<boolean>(false);
  const [embedBlocked, setEmbedBlocked] = useState<boolean>(false);
  const playerStageRef = useRef<HTMLDivElement | null>(null);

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

  // Group channel videos cleanly by programme series
  const groupedVideos = useMemo<VideoGroup[]>(() => {
    const order: TrustVideoProgramme[] = [...CORE_PROGRAMME_ORDER, 'other-verified'];
    const map = new Map<TrustVideoProgramme, VerifiedYouTubeVideo[]>();
    for (const v of filteredVideos) {
      const list = map.get(v.programme) ?? [];
      list.push(v);
      map.set(v.programme, list);
    }

    const groups: VideoGroup[] = [];
    for (const key of order) {
      const list = map.get(key);
      if (list && list.length > 0) {
        groups.push({
          key,
          label: isKn
            ? KN_YOUTUBE_PROGRAMME_LABELS[key] ?? t.videos.otherProgrammes
            : key === 'other-verified'
              ? t.videos.otherProgrammes
              : CORE_PROGRAMME_LABELS[key],
          videos: list,
        });
      }
    }
    return groups;
  }, [filteredVideos, isKn, t.videos.otherProgrammes]);

  const activeVideo = useMemo(() => {
    if (activeVideoId) {
      return verifiedVideos.find((v) => v.id === activeVideoId) ?? filteredVideos[0] ?? null;
    }
    return filteredVideos[0] ?? verifiedVideos[0] ?? null;
  }, [activeVideoId, verifiedVideos, filteredVideos]);

  const [stageThumbSrc, setStageThumbSrc] = useState(activeVideo?.thumbnailUrl ?? '');
  useEffect(() => {
    setStageThumbSrc(activeVideo?.thumbnailUrl ?? '');
    setEmbedBlocked(activeVideo ? !activeVideo.embeddable : false);
  }, [activeVideo]);

  const handlePlayVideo = (video: VerifiedYouTubeVideo) => {
    setActiveVideoId(video.id);
    setEmbedBlocked(!video.embeddable);
    setIsPlayerOpen(true);
    window.requestAnimationFrame(() => {
      playerStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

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
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-8 border-b border-[#E6E0D3]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
                {t.videos.eyebrow}
              </p>
              <h2
                id="official-videos-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-3"
              >
                {t.videos.heading}
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                {t.videos.subheading}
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
                    <span>{t.videos.visitChannel}</span>
                  </a>
                )}
                <p className="text-xs sm:text-sm text-[#4B5563]">
                  <span>
                    {verifiedVideos.length > 0
                      ? `${verifiedVideos.length} ${t.videos.verifiedLabel}`
                      : t.videos.verifiedLabel}
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{t.videos.embeddedLabel}</span>
                </p>
              </div>

              <a
                href={`mailto:${OFFICIAL_DOMAIN_EMAILS.media.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                <span>
                  {t.videos.mediaBroadcastsLabel} {OFFICIAL_DOMAIN_EMAILS.media.email}
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Programme Category Filter Controls */}
        <Reveal delay={0.04}>
          <div className="mb-8">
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
                    <span>
                      {tab.key === 'all'
                        ? t.videos.allProgrammes
                        : getProgrammeLabel(tab.key, tab.label)}
                    </span>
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

        {filteredVideos.length > 0 && activeVideo ? (
          <div className="space-y-10">
            {/* Single Clean Featured Embedded Player Stage (Click-to-play keeps layout uncluttered) */}
            <Reveal delay={0.06}>
              <div
                ref={playerStageRef}
                className="scroll-mt-20 rounded-xl overflow-hidden border border-[#C59B27]/50 bg-[#0B1931] shadow-[0_18px_46px_-18px_rgba(15,35,66,0.28)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-8 bg-[#071122] aspect-video relative overflow-hidden">
                    {isPlayerOpen ? (
                      embedBlocked ? (
                        <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#FAF9F6]">
                          <img
                            src={stageThumbSrc}
                            alt={activeVideo.title}
                            width={480}
                            height={360}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover opacity-25"
                          />
                          <div className="relative z-10 max-w-sm space-y-3">
                            <div className="w-11 h-11 rounded-full border border-[#D8B142]/60 bg-[#0F2342]/90 flex items-center justify-center mx-auto">
                              <AlertCircle className="w-5 h-5 text-[#D8B142]" aria-hidden="true" />
                            </div>
                            <p className="text-sm font-medium leading-snug text-[#FAF9F6]">
                              {isKn
                                ? KN_YOUTUBE_UI_EXTRA.embedBlocked
                                : 'Embedded playback is restricted by YouTube for this video.'}
                            </p>
                            <a
                              href={activeVideo.originalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded transition-colors"
                            >
                              <span>
                                {isKn ? KN_YOUTUBE_UI_EXTRA.watchOnYouTube : 'Watch on YouTube'}
                              </span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      ) : (
                        <iframe
                          key={activeVideo.videoId}
                          src={`${activeVideo.embedUrl}?autoplay=1&rel=0`}
                          title={activeVideo.title}
                          referrerPolicy="strict-origin-when-cross-origin"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          onError={() => setEmbedBlocked(true)}
                          className="w-full h-full border-0"
                        />
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlayVideo(activeVideo)}
                        aria-label={`Play featured video: ${activeVideo.title}`}
                        className="group relative w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D8B142]"
                      >
                        <img
                          src={stageThumbSrc}
                          alt={activeVideo.title}
                          width={480}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => {
                            if (stageThumbSrc !== activeVideo.fallbackThumbnailUrl) {
                              setStageThumbSrc(activeVideo.fallbackThumbnailUrl);
                            }
                          }}
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#071122]/85 via-[#071122]/25 to-transparent"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C59B27] text-[#0F2342] flex items-center justify-center shadow-[0_14px_36px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:scale-110"
                        >
                          <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-6 text-[#FAF9F6]">
                    <div className="space-y-3">
                      <span className="inline-block px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase bg-[#C59B27]/15 border border-[#C59B27]/50 text-[#D8B142] rounded-sm">
                        {isPlayerOpen ? t.videos.nowPlaying : t.videos.selectedPrefix} ·{' '}
                        {getProgrammeLabel(activeVideo.programme, activeVideo.programmeLabel)}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF9F6] leading-snug text-balance">
                        {activeVideo.title}
                      </h3>
                      <p className="text-sm text-[#E6E0D3]/80 leading-relaxed">
                        {t.videos.stageHint}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5 pt-4 border-t border-[#FAF9F6]/15">
                      {!isPlayerOpen ? (
                        <button
                          type="button"
                          onClick={() => handlePlayVideo(activeVideo)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded-md transition-colors cursor-pointer"
                        >
                          <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                          <span>{t.videos.playEmbedded}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsPlayerOpen(false)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#FAF9F6]/10 hover:bg-[#FAF9F6]/20 border border-[#FAF9F6]/25 rounded-md transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t.videos.closePlayer}</span>
                        </button>
                      )}

                      <a
                        href={activeVideo.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#D8B142] hover:text-[#FAF9F6] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors"
                      >
                        <span>{t.videos.openOnYouTube}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Videos Cleanly Grouped Together by Programme Series */}
            <div className="space-y-10">
              {groupedVideos.map((group) => (
                <Reveal key={group.key} delay={0.05}>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#E6E0D3]">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-5 rounded-full bg-[#C59B27] shrink-0"
                        />
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2342]">
                          {group.label}
                        </h3>
                      </div>
                      <span className="text-xs font-semibold text-[#856108] tabular-nums shrink-0">
                        {group.videos.length}{' '}
                        {group.videos.length === 1 ? t.videos.videoSingular : t.videos.videoPlural}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                      {group.videos.map((video) => (
                        <VideoThumbnailCard
                          key={video.id}
                          video={video}
                          isActive={isPlayerOpen && activeVideo.id === video.id}
                          onPlay={handlePlayVideo}
                        />
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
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
