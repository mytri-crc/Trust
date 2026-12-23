import { useState } from 'react';
import { ArrowUpRight, BookOpen, HeartHandshake, Mail, Theater, Youtube } from 'lucide-react';
import {
  AUTHORS_RESEARCHERS_INVITATION,
  CORE_OUTREACH_CARDS,
  MINISTRY_PROGRAMS,
  OFFICIAL_DOMAIN_EMAILS,
  OFFICIAL_OBJECTIVES,
  PILLAR_FILTERS,
  SIGNATURE_MEGA_EVENT,
  THREE_CORE_MINISTRY_WINGS,
  TRUST_REGISTRY,
  VISION_BANNER,
  type CoreMinistryWingCard,
  type MinistryPillarKey,
  type OfficialObjectiveItem,
} from '../data/trustContent';
import { OFFICIAL_YOUTUBE_CHANNEL } from '../data/youtubeCatalog';
import { filterProgramsByPillar, type InquiryMode } from '../utils/trustLogic';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';
import { UpcomingEventSection } from './UpcomingEventSection';
import { useLanguage } from '../context/LanguageContext';
import {
  KN_AUTHORS_INVITATION,
  KN_CORE_OUTREACH_CARDS,
  KN_MINISTRY_PROGRAMS,
  KN_OFFICIAL_OBJECTIVES,
  KN_PILLAR_FILTERS,
  KN_SIGNATURE_MEGA_EVENT,
  KN_THREE_CORE_WINGS,
  KN_VISION_BANNER,
  KN_VISION_UI_EXTRA,
} from '../i18n/kannadaContent';

function CrossVisionEmblem() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="w-7 h-7 text-[#D8B142]"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.45" />
      <path d="M18 7.5V28.5M12 14.5H24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function renderChristianObjectiveIcon(id: OfficialObjectiveItem['id']) {
  switch (id) {
    case 'religious-activities':
      // Open Bible with Cross & Audio Waves — Kannada Christian Audio Literature
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M4.5 9.5C4.5 8.4 5.4 7.5 6.5 7.5C9.8 7.5 13.4 8.5 16 10.4C18.6 8.5 22.2 7.5 25.5 7.5C26.6 7.5 27.5 8.4 27.5 9.5V23C27.5 24.1 26.6 25 25.5 25C22.2 25 18.6 25.8 16 27.2C13.4 25.8 9.8 25 6.5 25C5.4 25 4.5 24.1 4.5 23V9.5Z"
            stroke="#0F2342"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M16 10.4V27.2" stroke="#0F2342" strokeWidth="1.5" />
          <path d="M16 4V8M13.8 5.8H18.2" stroke="#C59B27" strokeWidth="1.9" strokeLinecap="round" />
          <path
            d="M21.2 13.5C22.2 14.4 22.8 15.6 22.8 16.9C22.8 18.2 22.2 19.4 21.2 20.3"
            stroke="#C59B27"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'cultural-activities':
      // Radiant Cross — Proclaiming the Second Coming through Stage, Sound & Light
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path d="M16 5.5V26.5M10.5 12.5H21.5" stroke="#0F2342" strokeWidth="2.1" strokeLinecap="round" />
          <path
            d="M8 7L11 10M24 7L21 10M6.5 16H8.5M23.5 16H25.5M9.5 23.5L12 21M22.5 23.5L20 21"
            stroke="#C59B27"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'counselling-services':
      // Cross & Care Dove / Peaceful Heart — Biblical & Family Counselling
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M16 26.8C16 26.8 6.5 20.8 6.5 13.2C6.5 9.8 9.2 7.2 12.4 7.2C14.2 7.2 15.3 8.1 16 9.3C16.7 8.1 17.8 7.2 19.6 7.2C22.8 7.2 25.5 9.8 25.5 13.2C25.5 20.8 16 26.8 16 26.8Z"
            stroke="#0F2342"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M16 12.2V21.2M12.5 15.8H19.5" stroke="#C59B27" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
  }
}

function AuthorScrollChristianIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#856108]" aria-hidden="true">
      <path
        d="M6 5.5H19.5C20.9 5.5 22 6.6 22 8V22.5H8.5C7.1 22.5 6 21.4 6 20V5.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M14 9.2V16.8M11 12.2H17" stroke="#0F2342" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9.5 19.5H18.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function renderCoreWingIcon(id: CoreMinistryWingCard['id']) {
  switch (id) {
    case 'cultural-sound-light':
      return <Theater className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'digital-library-audiobooks':
      return <BookOpen className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'online-counselling-centre':
      return <HeartHandshake className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
  }
}

interface VisionMissionSectionProps {
  onSelectProgramInquiry: (mode: InquiryMode, prefillSubject?: string) => void;
  onNavigateDonate?: () => void;
  onRegisterEventPass?: () => void;
}

export function VisionMissionSection({
  onSelectProgramInquiry,
  onNavigateDonate,
  onRegisterEventPass,
}: VisionMissionSectionProps) {
  const { t, language } = useLanguage();
  const isKn = language === 'kn';
  const [activePillar, setActivePillar] = useState<MinistryPillarKey>('all');

  const localizedObjectives = isKn
    ? OFFICIAL_OBJECTIVES.map((o) => ({ ...o, ...(KN_OFFICIAL_OBJECTIVES[o.id] ?? {}) }))
    : OFFICIAL_OBJECTIVES;
  const localizedVisionBanner = isKn
    ? {
        ...VISION_BANNER,
        quote: KN_VISION_BANNER.quote,
        registrationNote: KN_VISION_BANNER.registrationNote,
      }
    : VISION_BANNER;
  const localizedAuthorInvite = isKn
    ? { ...AUTHORS_RESEARCHERS_INVITATION, ...KN_AUTHORS_INVITATION }
    : AUTHORS_RESEARCHERS_INVITATION;
  const localizedMegaEvent = isKn
    ? { ...SIGNATURE_MEGA_EVENT, ...KN_SIGNATURE_MEGA_EVENT }
    : SIGNATURE_MEGA_EVENT;
  const localizedOutreachCards = isKn
    ? CORE_OUTREACH_CARDS.map((c) => ({ ...c, ...(KN_CORE_OUTREACH_CARDS[c.id] ?? {}) }))
    : CORE_OUTREACH_CARDS;
  const localizedCoreWings = isKn
    ? THREE_CORE_MINISTRY_WINGS.map((w) => ({ ...w, ...(KN_THREE_CORE_WINGS[w.id] ?? {}) }))
    : THREE_CORE_MINISTRY_WINGS;
  const localizedPillarFilters = isKn
    ? PILLAR_FILTERS.map((f) => ({ ...f, label: KN_PILLAR_FILTERS[f.key] ?? f.label }))
    : PILLAR_FILTERS;
  const localizedPrograms = isKn
    ? MINISTRY_PROGRAMS.map((p) => ({ ...p, ...(KN_MINISTRY_PROGRAMS[p.id] ?? {}) }))
    : MINISTRY_PROGRAMS;

  const visiblePrograms = filterProgramsByPillar(localizedPrograms, activePillar);

  const religiousObjective = localizedObjectives.find((o) => o.id === 'religious-activities');
  const secondaryObjectives = localizedObjectives.filter((o) => o.id !== 'religious-activities');

  return (
    <section id="vision-mission" className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Featured Card: Upcoming Mega Program */}
        <UpcomingEventSection
          variant="featured-card"
          onRegisterPasses={(mode, subject) => {
            if (onRegisterEventPass) {
              onRegisterEventPass();
            } else {
              onSelectProgramInquiry(mode, subject);
            }
          }}
          onSupportDonate={(mode, subject) => {
            if (onNavigateDonate) {
              onNavigateDonate();
            } else {
              onSelectProgramInquiry(mode, subject);
            }
          }}
        />

        {/* Section Heading */}
        <Reveal>
          <div className="max-w-4xl mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-2">
              {t.visionMission.eyebrow}
            </p>
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#0F2342] mb-3">
              {t.brand.fullName} · {TRUST_REGISTRY.registeredShortTitle}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#0F2342] leading-tight mb-4">
              {t.visionMission.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-5">
              {t.visionMission.subheading}
            </p>
            <div className="w-20 h-0.5 bg-[#C59B27]" aria-hidden="true" />
          </div>
        </Reveal>

        {/* 1. Prominent Executive Vision Banner */}
        <Reveal delay={0.04}>
          <div className="bg-[#0F2342] text-[#FAF9F6] rounded-xl overflow-hidden mb-12 border border-[#C59B27]/50 shadow-[0_18px_44px_-16px_rgba(15,35,66,0.35)]">
            <div className="h-1.5 w-full bg-[#C59B27]" aria-hidden="true" />
            <div className="p-8 sm:p-12">
              <div className="max-w-5xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CrossVisionEmblem />
                    <h3 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#D8B142]">
                      {t.visionMission.visionHeading}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-[#E6E0D3]/85">
                    {TRUST_REGISTRY.registeredShortTitle}
                  </span>
                </div>

                <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-[2.35rem] leading-snug text-[#FAF9F6]">
                  “{localizedVisionBanner.quote}”
                </blockquote>

                <div className="pt-5 border-t border-[#FAF9F6]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm sm:text-base text-[#E6E0D3]">
                  <p>{localizedVisionBanner.registrationNote}</p>
                  <p className="font-serif italic text-[#D8B142] shrink-0">
                    “{isKn ? KN_VISION_BANNER.mottoVerse : TRUST_REGISTRY.scriptureMotto.verse}” —{' '}
                    {isKn ? KN_VISION_BANNER.mottoReference : TRUST_REGISTRY.scriptureMotto.reference}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 2. PRIMARY FOCUS: Three Official Objectives (Religious Priority #1, Cultural Activities, Counselling Services) */}
        <Reveal delay={0.06}>
          <div className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-1.5">
                  {t.visionMission.mandateEyebrow}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                  {t.visionMission.mandateHeading}
                </h3>
                <p className="text-sm sm:text-base text-[#4B5563] mt-1.5">
                  {t.visionMission.mandateSubtitle}
                </p>
              </div>
              <div className="hidden md:block w-24 h-0.5 bg-[#C59B27] mb-2 shrink-0" aria-hidden="true" />
            </div>

            {/* Priority Objective Card 01: RELIGIOUS ACTIVITIES (Highest Priority after Vision Statement) */}
            {religiousObjective && (
              <article
                id="religious-activities"
                className="scroll-mt-20 bg-white border border-[#C59B27]/85 rounded-xl overflow-hidden mb-8 shadow-[0_14px_38px_-14px_rgba(15,35,66,0.14)]"
              >
                <div className="h-1.5 w-full bg-[#0F2342]" aria-hidden="true" />
                <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E6E0D3]">
                  <div className="flex items-start gap-4">
                    <span className="w-13 h-13 rounded-lg border border-[#C59B27]/50 bg-[#F3F0E8] flex items-center justify-center shrink-0">
                      {renderChristianObjectiveIcon('religious-activities')}
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-1">
                        {isKn ? KN_VISION_UI_EXTRA.objectivePrefix : 'Objective'}{' '}
                        {religiousObjective.indexNumber} · {religiousObjective.badge}
                      </p>
                      <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                        {religiousObjective.title}
                      </h4>
                    </div>
                  </div>
                  {OFFICIAL_YOUTUBE_CHANNEL.channelUrl.trim().length > 0 && (
                    <a
                      href={OFFICIAL_YOUTUBE_CHANNEL.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2342] bg-[#FAF9F6] border border-[#C59B27]/75 hover:bg-[#F3F0E8] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                    >
                      <Youtube className="w-4 h-4 text-[#C59B27]" aria-hidden="true" />
                      <span>{t.visionMission.visitYouTube}</span>
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Kannada Christian Literature Audio Programme Details */}
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-base sm:text-lg font-medium leading-relaxed text-[#0F2342]">
                      {religiousObjective.leadStatement}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[#4B5563]">
                      {religiousObjective.summary}
                    </p>

                    <ul className="pt-2 space-y-2.5 text-sm sm:text-base text-[#1F2937]">
                      {religiousObjective.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="inline-block w-2 h-2 rounded-full bg-[#C59B27] mt-2 shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="pt-2 text-xs sm:text-sm font-serif italic text-[#4B5563]">
                      {religiousObjective.closingStatement}
                    </p>
                  </div>

                  {/* Right: Highlighted "Authors & Researchers Invitation" Box */}
                  <div
                    aria-labelledby="authors-researchers-heading"
                    className="lg:col-span-5 bg-[#F3F0E8] border border-[#C59B27]/85 border-l-4 border-l-[#C59B27] rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-md bg-white border border-[#E6E0D3] flex items-center justify-center shrink-0">
                          <AuthorScrollChristianIcon />
                        </span>
                        <h5
                          id="authors-researchers-heading"
                          className="font-serif text-xl font-semibold text-[#0F2342]"
                        >
                          {localizedAuthorInvite.title}
                        </h5>
                      </div>

                      <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                        {localizedAuthorInvite.invitationLead}
                      </p>

                      <p className="text-sm sm:text-base font-medium leading-relaxed text-[#0F2342] bg-white/85 border border-[#E6E0D3] rounded-md p-3.5">
                        {localizedAuthorInvite.noCostPledge}
                      </p>
                    </div>

                    <div className="space-y-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectProgramInquiry(
                            'general',
                            'Authors & Researchers Invitation — Kannada Audio Book Permission'
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                      >
                        <span>{localizedAuthorInvite.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <div className="pt-2 border-t border-[#E6E0D3] flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                        <span className="font-medium text-[#4B5563]">
                          {t.visionMission.audiobooksDesk}
                        </span>
                        <a
                          href={`mailto:${OFFICIAL_DOMAIN_EMAILS.audiobooks.email}`}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/70 underline-offset-4 transition-colors break-all"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                          <span>{OFFICIAL_DOMAIN_EMAILS.audiobooks.email}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </article>
            )}

            {/* Prominent Two-Column Grid: Cultural Activities & Counselling Services */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {secondaryObjectives.map((objective) => {
                const isCounselling = objective.id === 'counselling-services';
                const targetMode: InquiryMode = isCounselling ? 'counselling' : 'program';
                const ctaText = isCounselling
                  ? isKn
                    ? KN_VISION_UI_EXTRA.requestBiblicalCounselling
                    : 'Request Biblical Counselling'
                  : isKn
                    ? KN_VISION_UI_EXTRA.inviteCulturalProgramme
                    : 'Invite Cultural Programme';

                return (
                  <article
                    key={objective.id}
                    id={objective.id}
                    className="scroll-mt-20 bg-white border border-[#C59B27]/65 rounded-xl overflow-hidden flex flex-col shadow-[0_12px_32px_-14px_rgba(15,35,66,0.1)]"
                  >
                    <div className="h-1.5 w-full bg-[#C59B27]" aria-hidden="true" />
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <div className="flex items-start gap-4 pb-4 border-b border-[#E6E0D3]">
                        <span className="w-13 h-13 rounded-lg border border-[#E6E0D3] bg-[#F3F0E8] flex items-center justify-center shrink-0">
                          {renderChristianObjectiveIcon(objective.id)}
                        </span>
                        <div>
                          <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-1">
                            {isKn ? KN_VISION_UI_EXTRA.objectivePrefix : 'Objective'}{' '}
                            {objective.indexNumber} · {objective.badge}
                          </p>
                          <h4 className="font-serif text-2xl font-semibold text-[#0F2342]">
                            {objective.title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-base font-medium leading-relaxed text-[#0F2342]">
                        {objective.leadStatement}
                      </p>

                      <p className="text-sm sm:text-base leading-relaxed text-[#4B5563]">
                        {objective.summary}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 bg-[#FAF9F6] border border-[#E6E0D3] rounded-lg p-4 text-sm font-medium text-[#0F2342]">
                        {objective.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="inline-block w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="text-sm leading-relaxed text-[#1F2937] border-l-2 border-[#C59B27] pl-3.5">
                        {objective.closingStatement}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E6E0D3] flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`mailto:${
                          isCounselling
                            ? OFFICIAL_DOMAIN_EMAILS.counselling.email
                            : OFFICIAL_DOMAIN_EMAILS.media.email
                        }`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                        <span>
                          {isCounselling
                            ? OFFICIAL_DOMAIN_EMAILS.counselling.email
                            : OFFICIAL_DOMAIN_EMAILS.media.email}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectProgramInquiry(targetMode, objective.title)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#0F2342] border border-[#0F2342]/30 hover:border-[#0F2342] hover:bg-[#F3F0E8] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                      >
                        <span>{ctaText}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 3. Signature Mega Event Spotlight */}
        <Reveal delay={0.08}>
          <article className="bg-white border border-[#E6E0D3] rounded-lg overflow-hidden mb-14 shadow-[0_10px_30px_-12px_rgba(15,35,66,0.1)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 bg-[#09172d] min-h-[260px] flex items-center justify-center p-3">
                <EditorialImage
                  src={localizedMegaEvent.imageSrc}
                  alt={localizedMegaEvent.imageAlt}
                  fallbackTitle={localizedMegaEvent.title}
                  objectFit="contain"
                  width={1054}
                  height={1492}
                  className="w-full h-full max-h-[520px] aspect-[1054/1492]"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
                    <span className="font-semibold tracking-wider uppercase text-[#856108]">
                      {localizedMegaEvent.eyebrow}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{localizedMegaEvent.subtitle}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F2342]">
                    {localizedMegaEvent.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                    {localizedMegaEvent.description}
                  </p>

                  <ul className="pt-1 space-y-2 text-sm sm:text-base text-[#1F2937]">
                    {localizedMegaEvent.disciplines.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="inline-block w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2.5 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#E6E0D3] flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="block text-xs font-serif italic text-[#4B5563]">
                      {localizedMegaEvent.imageCaption}
                    </span>
                    <a
                      href={`mailto:${OFFICIAL_DOMAIN_EMAILS.media.email}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                      <span>
                        {t.visionMission.soundLightBookings} {OFFICIAL_DOMAIN_EMAILS.media.email}
                      </span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProgramInquiry('program', localizedMegaEvent.title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                  >
                    <span>{t.visionMission.inviteFlagship}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* 4. Our Mission & Core Outreach (3-Column Clean Cards) */}
        <Reveal delay={0.08}>
          <div className="mb-14">
            <div className="mb-7">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                {isKn ? KN_VISION_UI_EXTRA.ourMissionHeading : 'Our Mission & Core Outreach'}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] mt-1">
                {isKn
                  ? KN_VISION_UI_EXTRA.ourMissionSubtitle
                  : 'Three foundational commitments guiding every dramatic performance, gathering, and script.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {localizedOutreachCards.map((card) => (
                <article
                  key={card.id}
                  className="bg-white border border-[#E6E0D3] rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-12px_rgba(15,35,66,0.08)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#4B5563]">
                      <span className="font-semibold text-[#856108] tabular-nums">
                        {card.editorialIndex}.
                      </span>
                      <span>{card.reference}</span>
                    </div>
                    <h4 className="font-serif text-xl font-semibold text-[#0F2342]">
                      {card.title}
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 4b. Three Core Ministry Wings (Clean 3-Card Sub-Section) */}
        <Reveal delay={0.09}>
          <div id="core-ministry-wings" className="scroll-mt-20 mb-14 pt-10 border-t border-[#E6E0D3]">
            <div className="max-w-3xl mb-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-1.5">
                {t.visionMission.coreWingsEyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                {t.visionMission.coreWingsHeading}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] mt-1.5">
                {t.visionMission.coreWingsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
              {localizedCoreWings.map((wing) => (
                <article
                  key={wing.id}
                  className="bg-white border border-[#C59B27]/55 rounded-xl overflow-hidden flex flex-col justify-between shadow-[0_10px_28px_-14px_rgba(15,35,66,0.1)]"
                >
                  <div>
                    <div className="h-1 w-full bg-[#0F2342]" aria-hidden="true" />
                    <div className="p-6 sm:p-7 space-y-4">
                      <div className="flex items-start gap-3.5">
                        <span className="w-11 h-11 rounded-lg border border-[#C59B27]/45 bg-[#F3F0E8] flex items-center justify-center shrink-0">
                          {renderCoreWingIcon(wing.id)}
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold tracking-widest uppercase text-[#856108]">
                            {isKn ? KN_VISION_UI_EXTRA.wingPrefix : 'Wing'} {wing.indexNumber} ·{' '}
                            {wing.subtitle}
                          </p>
                          <h4 className="font-serif text-xl font-semibold text-[#0F2342] mt-0.5 leading-snug">
                            {wing.title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                        {wing.description}
                      </p>

                      <ul className="space-y-2 text-xs sm:text-sm text-[#0F2342] bg-[#FAF9F6] border border-[#E6E0D3] rounded-lg p-3.5">
                        {wing.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="inline-block w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-1.5 shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#E6E0D3] flex flex-col gap-3">
                    <a
                      href={`mailto:${wing.contactEmail}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                      <span>{wing.contactEmail}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProgramInquiry(wing.inquiryMode, wing.inquirySubject)}
                      className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                    >
                      <span>{wing.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Interactive Pillar Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-10 pb-6 mb-8 border-t border-b border-[#E6E0D3]">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#0F2342]">
              {t.visionMission.activeWingsHeading}
            </h3>
            <p className="text-sm text-[#4B5563] mt-1">
              {t.visionMission.activeWingsSubtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter ministry programs by pillar"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F0E8] border border-[#E6E0D3] rounded-md"
          >
            {localizedPillarFilters.map((filter) => {
              const isSelected = activePillar === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActivePillar(filter.key)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C59B27] ${
                    isSelected
                      ? 'bg-[#0F2342] text-[#FAF9F6]'
                      : 'text-[#1F2937] hover:bg-[#FAF9F6]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visiblePrograms.map((program) => {
            const targetMode: InquiryMode =
              program.pillar === 'counselling' ? 'counselling' : 'program';
            const actionLabel =
              program.pillar === 'counselling'
                ? isKn
                  ? KN_VISION_UI_EXTRA.scheduleCounselling
                  : 'Schedule Counselling Session'
                : isKn
                  ? KN_VISION_UI_EXTRA.inviteMinistryWing
                  : 'Invite This Ministry Wing';

            return (
              <article
                key={program.id}
                className="bg-white border border-[#E6E0D3] rounded-lg overflow-hidden flex flex-col shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]"
              >
                <div className="aspect-[4/3] bg-[#0F2342] overflow-hidden">
                  <EditorialImage
                    src={program.imageSrc}
                    alt={program.imageAlt}
                    fallbackTitle={program.title}
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
                      <span className="font-semibold text-[#856108] tabular-nums">
                        {program.editorialIndex}. {program.pillarLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{program.audience}</span>
                    </div>

                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2342]">
                      {program.title}
                    </h4>

                    <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                      {program.description}
                    </p>

                    <ul className="pt-2 space-y-1.5 text-sm text-[#1F2937]">
                      {program.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="inline-block w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E6E0D3] flex items-center justify-between gap-4">
                    <span className="text-xs font-serif italic text-[#4B5563]">
                      {program.figureCaption}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProgramInquiry(targetMode, program.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#856108] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                    >
                      <span>{actionLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
