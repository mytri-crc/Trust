import { useState } from 'react';
import { ArrowUpRight, Headphones, HeartHandshake, Theater } from 'lucide-react';
import {
  CORE_OUTREACH_CARDS,
  MINISTRY_PROGRAMS,
  OFFICIAL_OBJECTIVES,
  PILLAR_FILTERS,
  RELIGIOUS_AUDIO_LITERATURE,
  SIGNATURE_MEGA_EVENT,
  TRUST_REGISTRY,
  VISION_BANNER,
  type MinistryPillarKey,
  type OfficialObjectiveItem,
} from '../data/trustContent';
import { filterProgramsByPillar, type InquiryMode } from '../utils/trustLogic';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

function renderObjectiveIcon(id: OfficialObjectiveItem['id']) {
  switch (id) {
    case 'cultural-activities':
      return <Theater className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'religious-activities':
      return <Headphones className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'counselling-services':
      return <HeartHandshake className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
  }
}

interface VisionMissionSectionProps {
  onSelectProgramInquiry: (mode: InquiryMode, prefillSubject?: string) => void;
}

export function VisionMissionSection({ onSelectProgramInquiry }: VisionMissionSectionProps) {
  const [activePillar, setActivePillar] = useState<MinistryPillarKey>('all');
  const visiblePrograms = filterProgramsByPillar(MINISTRY_PROGRAMS, activePillar);

  return (
    <section id="vision-mission" className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-2">
            03 · Vision, Mission &amp; Signature Outreach
          </p>
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#0F2342] mb-3">
            {TRUST_REGISTRY.fullName} · {TRUST_REGISTRY.registeredShortTitle}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-4">
            Proclaiming the Holistic Gospel &amp; Preparing Hearts for Eternity
          </h2>
          <div className="w-16 h-0.5 bg-[#C59B27]" aria-hidden="true" />
        </div>
        </Reveal>

        {/* 1. Vision Banner */}
        <Reveal delay={0.05}>
        <div className="bg-[#0F2342] text-[#FAF9F6] rounded-md p-8 sm:p-12 mb-12 border border-[#17325C]">
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold tracking-widest uppercase text-[#D8B142]">
                {VISION_BANNER.heading}
              </h3>
              <span className="text-xs font-semibold tracking-widest uppercase text-[#E6E0D3]/85">
                {TRUST_REGISTRY.registeredShortTitle}
              </span>
            </div>
            <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-[2.15rem] leading-snug text-[#FAF9F6]">
              “{VISION_BANNER.quote}”
            </blockquote>
            <div className="pt-5 border-t border-[#FAF9F6]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm sm:text-base text-[#E6E0D3]">
              <p>{VISION_BANNER.registrationNote}</p>
              <p className="font-serif italic text-[#D8B142] shrink-0">
                “{TRUST_REGISTRY.scriptureMotto.verse}” — {TRUST_REGISTRY.scriptureMotto.reference}
              </p>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Official Trust Objectives (Cultural, Religious & Counselling) */}
        <Reveal delay={0.06}>
          <div className="mb-14">
            <div className="mb-7">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-1.5">
                Official Trust Mandate
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                Our Three Official Objectives
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] mt-1">
                Foundational activities guiding MYTRI CREATIONS C R C TRUST (R) across stage arts,
                Kannada Christian audio programmes, and Biblical counselling.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {OFFICIAL_OBJECTIVES.map((objective) => (
                <article
                  key={objective.id}
                  className="bg-white border border-[#E6E0D3] rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_8px_24px_-12px_rgba(15,35,66,0.08)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-11 h-11 rounded border border-[#E6E0D3] bg-[#F3F0E8] flex items-center justify-center shrink-0">
                        {renderObjectiveIcon(objective.id)}
                      </span>
                      <span className="text-xs font-semibold tracking-widest uppercase text-[#856108] tabular-nums">
                        Objective {objective.indexNumber}
                      </span>
                    </div>

                    <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2342]">
                      {objective.title}
                    </h4>

                    <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                      {objective.summary}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-[#E6E0D3] space-y-2 text-xs sm:text-sm text-[#4B5563]">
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
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 2. Signature Mega Event Spotlight */}
        <Reveal delay={0.08}>
        <article className="bg-white border border-[#E6E0D3] rounded-lg overflow-hidden mb-14 shadow-[0_10px_30px_-12px_rgba(15,35,66,0.1)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-[#09172d] min-h-[260px] flex items-center justify-center p-3">
              <EditorialImage
                src={SIGNATURE_MEGA_EVENT.imageSrc}
                alt={SIGNATURE_MEGA_EVENT.imageAlt}
                fallbackTitle={SIGNATURE_MEGA_EVENT.title}
                objectFit="contain"
                className="w-full h-full max-h-[520px]"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
                  <span className="font-semibold tracking-wider uppercase text-[#856108]">
                    {SIGNATURE_MEGA_EVENT.eyebrow}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{SIGNATURE_MEGA_EVENT.subtitle}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F2342]">
                  {SIGNATURE_MEGA_EVENT.title}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                  {SIGNATURE_MEGA_EVENT.description}
                </p>

                <ul className="pt-1 space-y-2 text-sm sm:text-base text-[#1F2937]">
                  {SIGNATURE_MEGA_EVENT.disciplines.map((item) => (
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
                <span className="text-xs font-serif italic text-[#4B5563]">
                  {SIGNATURE_MEGA_EVENT.imageCaption}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProgramInquiry('program', SIGNATURE_MEGA_EVENT.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                >
                  <span>Invite Flagship Program</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>
        </Reveal>

        {/* 3. Our Mission & Core Outreach (3-Column Clean Cards) */}
        <Reveal delay={0.08}>
        <div className="mb-14">
          <div className="mb-7">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              Our Mission &amp; Core Outreach
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] mt-1">
              Three foundational commitments guiding every dramatic performance, gathering, and script.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_OUTREACH_CARDS.map((card) => (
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

        {/* Interactive Pillar Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-10 pb-6 mb-8 border-t border-b border-[#E6E0D3]">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#0F2342]">
              Active Ministry Wings
            </h3>
            <p className="text-sm text-[#4B5563] mt-1">
              Filter by ministry discipline to review our ongoing public and pastoral programs.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter ministry programs by pillar"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F0E8] border border-[#E6E0D3] rounded-md"
          >
            {PILLAR_FILTERS.map((filter) => {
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
                ? 'Schedule Counselling Session'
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

        {/* Religious Activities (Kannada Christian Audio Literature) */}
        <Reveal delay={0.06}>
          <article className="mt-10 bg-white border border-[#E6E0D3] rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-11 h-11 rounded border border-[#E6E0D3] bg-[#FAF9F6] flex items-center justify-center shrink-0 mt-0.5">
                <Headphones className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#856108]">
                  {RELIGIOUS_AUDIO_LITERATURE.eyebrow}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2342]">
                  {RELIGIOUS_AUDIO_LITERATURE.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                  {RELIGIOUS_AUDIO_LITERATURE.description}
                </p>
                <p className="text-sm leading-relaxed text-[#0F2342] font-medium border-l-2 border-[#C59B27] pl-3.5">
                  {RELIGIOUS_AUDIO_LITERATURE.authorInvitation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectProgramInquiry(
                  'general',
                  'Religious Activities — Kannada Audio Book Permission / Literature'
                )
              }
              className="inline-flex items-center gap-1.5 self-start md:self-center px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
            >
              <span>Contact for Audio Book Permission</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
