import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookAudio,
  Film,
  Headphones,
  Mail,
  Theater,
  Tv,
  Video,
  Youtube,
} from 'lucide-react';
import {
  MEDIA_ARCHIVE_PILLARS,
  MEDIA_CENTRE_SECTIONS,
  OFFICIAL_DOMAIN_EMAILS,
  type MediaArchivePillar,
  type MediaCentreCategoryItem,
} from '../data/trustContent';
import { OFFICIAL_YOUTUBE_CHANNEL } from '../data/youtubeCatalog';
import { useLanguage } from '../context/LanguageContext';
import {
  KN_MEDIA_ARCHIVE_PILLARS,
  KN_MEDIA_ARCHIVE_UI,
  KN_MEDIA_CENTRE_SECTIONS,
} from '../i18n/kannadaContent';
import type { InquiryMode } from '../utils/trustLogic';
import { Reveal } from './Reveal';

interface MediaArchiveStripProps {
  onInquireArchive: (mode: InquiryMode, subject?: string) => void;
  onNavigateHref?: (href: string) => void;
}

function renderArchiveIcon(id: MediaArchivePillar['id']) {
  switch (id) {
    case 'stage':
      return <Theater className="w-5 h-5 text-[#D8B142]" aria-hidden="true" />;
    case 'television':
      return <Tv className="w-5 h-5 text-[#D8B142]" aria-hidden="true" />;
    case 'telefilm':
      return <Film className="w-5 h-5 text-[#D8B142]" aria-hidden="true" />;
  }
}

function renderMediaCentreIcon(id: MediaCentreCategoryItem['id']) {
  switch (id) {
    case 'official-videos':
      return <Video className="w-4 h-4 text-[#D8B142]" aria-hidden="true" />;
    case 'audio-programmes':
      return <Headphones className="w-4 h-4 text-[#D8B142]" aria-hidden="true" />;
    case 'stage-productions':
      return <Theater className="w-4 h-4 text-[#D8B142]" aria-hidden="true" />;
    case 'television-programmes':
      return <Tv className="w-4 h-4 text-[#D8B142]" aria-hidden="true" />;
    case 'future-audio-book-releases':
      return <BookAudio className="w-4 h-4 text-[#D8B142]" aria-hidden="true" />;
  }
}

export function MediaArchiveStrip({
  onInquireArchive,
  onNavigateHref,
}: MediaArchiveStripProps) {
  const { language } = useLanguage();
  const isKn = language === 'kn';
  const [activeCentreId, setActiveCentreId] = useState<MediaCentreCategoryItem['id']>(
    MEDIA_CENTRE_SECTIONS[0].id
  );
  const archivePillars = useMemo(
    () =>
      isKn
        ? MEDIA_ARCHIVE_PILLARS.map((item) => ({
            ...item,
            ...(KN_MEDIA_ARCHIVE_PILLARS[item.id] ?? {}),
          }))
        : MEDIA_ARCHIVE_PILLARS,
    [isKn]
  );
  const centreSections = useMemo(
    () =>
      isKn
        ? MEDIA_CENTRE_SECTIONS.map((item) => ({
            ...item,
            ...(KN_MEDIA_CENTRE_SECTIONS[item.id] ?? {}),
          }))
        : MEDIA_CENTRE_SECTIONS,
    [isKn]
  );
  const activeCentreItem =
    centreSections.find((item) => item.id === activeCentreId) ?? centreSections[0];
  const officialChannelUrl = OFFICIAL_YOUTUBE_CHANNEL.channelUrl.trim();

  const handleCentreAction = (item: MediaCentreCategoryItem) => {
    if (item.inquiryMode) {
      onInquireArchive(item.inquiryMode, item.inquirySubject);
      return;
    }
    if (item.actionHref) {
      if (onNavigateHref) {
        onNavigateHref(item.actionHref);
      } else if (typeof document !== 'undefined') {
        document.getElementById(item.actionHref.replace(/^#/, ''))?.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        });
      }
    }
  };

  return (
    <section
      id="media-archive"
      aria-labelledby="media-archive-heading"
      className="scroll-mt-16 py-14 sm:py-20 bg-[#0F2342] text-[#FAF9F6] border-t border-[#17325C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#FAF9F6]/15">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D8B142] mb-2">
                {isKn ? KN_MEDIA_ARCHIVE_UI.eyebrow : 'Media Centre & Productions Archive'}
              </p>
              <h2
                id="media-archive-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF9F6]"
              >
                {isKn
                  ? KN_MEDIA_ARCHIVE_UI.heading
                  : 'Three Pillars of Stage, Broadcast & Tele-Film Ministry'}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#E6E0D3]/90 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>
                  {isKn
                    ? KN_MEDIA_ARCHIVE_UI.mediaInquiriesLabel
                    : 'Media & Broadcast Inquiries:'}
                </span>
                <a
                  href={`mailto:${OFFICIAL_DOMAIN_EMAILS.media.email}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#D8B142] hover:text-[#FAF9F6] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{OFFICIAL_DOMAIN_EMAILS.media.email}</span>
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              {officialChannelUrl && (
                <a
                  href={officialChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF9F6] border border-[#C59B27]/70 hover:bg-[#17325C] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                >
                  <Youtube className="w-4 h-4 text-[#D8B142]" aria-hidden="true" />
                  <span>{isKn ? KN_MEDIA_ARCHIVE_UI.visitYouTube : 'Visit Our YouTube Channel'}</span>
                </a>
              )}

              <button
                type="button"
                onClick={() =>
                  onInquireArchive('general', 'Media & Productions Archive / Broadcast Library')
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
              >
                <span>{isKn ? KN_MEDIA_ARCHIVE_UI.inquireArchive : 'Inquire About Archive'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {archivePillars.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} className="h-full">
              <article className="h-full bg-[#17325C]/45 border border-[#FAF9F6]/15 rounded-md p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded border border-[#C59B27]/40 bg-[#09172d]/60 flex items-center justify-center shrink-0">
                        {renderArchiveIcon(item.id)}
                      </span>
                      <span className="text-xs font-semibold tracking-wider uppercase text-[#D8B142]">
                        {item.pillarLabel}
                      </span>
                    </div>
                    <span className="font-serif text-base sm:text-lg font-semibold text-[#FAF9F6] tabular-nums whitespace-nowrap">
                      {item.metric}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#FAF9F6]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#D8B142] mt-1">{item.venuesOrNetwork}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#E6E0D3]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Media Centre: 5 Official Ministry Media Divisions */}
        <Reveal delay={0.1}>
          <div className="pt-10 border-t border-[#FAF9F6]/15">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D8B142] mb-1.5">
                  {isKn ? KN_MEDIA_ARCHIVE_UI.officialMediaCentre : 'Official Media Centre'}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF9F6]">
                  {isKn
                    ? KN_MEDIA_ARCHIVE_UI.exploreHeading
                    : 'Explore Official Videos, Audio, Stage & Television Programmes'}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#E6E0D3]/80">
                {isKn ? KN_MEDIA_ARCHIVE_UI.divisionsCount : '5 Verified Media Divisions'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div
                className="lg:col-span-5 flex flex-col gap-2.5"
                role="tablist"
                aria-label={isKn ? KN_MEDIA_ARCHIVE_UI.tablistAria : 'Media Centre categories'}
              >
                {centreSections.map((item) => {
                  const isActive = item.id === activeCentreItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCentreId(item.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-md border transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] ${
                        isActive
                          ? 'bg-[#17325C] border-[#C59B27] text-[#FAF9F6]'
                          : 'bg-[#09172d]/45 border-[#FAF9F6]/15 text-[#E6E0D3] hover:border-[#C59B27]/55 hover:bg-[#17325C]/40'
                      }`}
                    >
                      <span className="inline-flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded border border-[#C59B27]/40 bg-[#09172d]/80 flex items-center justify-center shrink-0">
                          {renderMediaCentreIcon(item.id)}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-serif text-base font-semibold text-[#FAF9F6] truncate">
                            {item.title}
                          </span>
                          <span className="block text-xs text-[#D8B142] truncate">
                            {item.badge}
                          </span>
                        </span>
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-[#E6E0D3]/75 shrink-0">
                        {item.indexNumber}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                aria-live="polite"
                className="lg:col-span-7 bg-[#09172d]/70 border border-[#C59B27]/35 rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#D8B142]">
                      {renderMediaCentreIcon(activeCentreItem.id)}
                      <span>
                        {activeCentreItem.indexNumber} · {activeCentreItem.badge}
                      </span>
                    </span>
                  </div>

                  <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF9F6]">
                    {activeCentreItem.title}
                  </h4>

                  <p className="text-sm sm:text-base leading-relaxed text-[#E6E0D3]">
                    {activeCentreItem.summary}
                  </p>

                  <ul className="pt-2 space-y-2 text-sm text-[#FAF9F6]/90">
                    {activeCentreItem.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="inline-block w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#FAF9F6]/15 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="text-[#E6E0D3]/85">
                      {isKn
                        ? `${KN_MEDIA_ARCHIVE_UI.directEmailPrefix} (${activeCentreItem.title}):`
                        : `Direct Email for ${activeCentreItem.title}:`}
                    </span>
                    <a
                      href={`mailto:${activeCentreItem.contactEmail}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#D8B142] hover:text-[#FAF9F6] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{activeCentreItem.contactEmail}</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleCentreAction(activeCentreItem)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
                    >
                      <span>{activeCentreItem.actionLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {officialChannelUrl && (
                      <a
                        href={officialChannelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF9F6] border border-[#FAF9F6]/40 hover:border-[#C59B27] rounded transition-colors whitespace-nowrap shrink-0"
                      >
                        <Youtube className="w-4 h-4 text-[#D8B142]" aria-hidden="true" />
                        <span>{isKn ? KN_MEDIA_ARCHIVE_UI.visitYouTube : 'Visit Our YouTube Channel'}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
