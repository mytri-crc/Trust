import { useMemo, useState } from 'react';
import { Mail } from 'lucide-react';
import { LEGACY_MILESTONES, OFFICIAL_DOMAIN_EMAILS } from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import { KN_LEGACY_MILESTONES } from '../i18n/kannadaContent';
import { getMilestoneById } from '../utils/trustLogic';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export function LegacySection() {
  const { t, language } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(LEGACY_MILESTONES[0].id);
  const milestones = useMemo(
    () =>
      language === 'kn'
        ? LEGACY_MILESTONES.map((m) => ({
            ...m,
            ...(KN_LEGACY_MILESTONES[m.id] ?? {}),
          }))
        : LEGACY_MILESTONES,
    [language]
  );
  const activeMilestone = getMilestoneById(milestones, selectedId);

  return (
    <section id="legacy" className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Editorial Intro */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 pb-10 border-b border-[#E6E0D3]">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
                {t.legacy.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-5">
                {t.legacy.heading}
              </h2>
              <div className="w-16 h-0.5 bg-[#C59B27]" aria-hidden="true" />
            </div>

            <div className="lg:col-span-6 space-y-4 text-base leading-relaxed text-[#1F2937] max-w-prose">
              <p
                className={
                  language === 'kn'
                    ? 'text-base leading-relaxed'
                    : 'first-letter:text-[3.1rem] first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#0F2342]'
                }
              >
                {t.legacy.leadParagraph}
              </p>
              <p className="text-sm sm:text-base text-[#0F2342] font-medium border-l-2 border-[#C59B27] pl-4">
                {t.legacy.heritageNote}
              </p>
              <p className="text-sm sm:text-base text-[#4B5563]">{t.legacy.supportingParagraph}</p>
            </div>
          </div>
        </Reveal>

        {/* Historical Milestones Timeline + Interactive Archival Plate */}
        <Reveal delay={0.08}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: All 3 Key Historical Milestones with Clean Year Badges */}
          <div className="lg:col-span-7 space-y-5" role="list" aria-label={t.legacy.milestonesAria}>
            {milestones.map((milestone, index) => {
              const isSelected = milestone.id === activeMilestone.id;
              return (
                <article
                  key={milestone.id}
                  role="listitem"
                  className={`rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-white border-[#C59B27] shadow-[0_10px_28px_-12px_rgba(15,35,66,0.12)]'
                      : 'bg-white/80 border-[#E6E0D3] hover:bg-white hover:border-[#C59B27]/70 shadow-[0_4px_16px_-10px_rgba(15,35,66,0.06)]'
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(milestone.id)}
                    className="w-full text-left p-5 sm:p-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-block px-2.5 py-1 text-xs font-semibold tracking-wider uppercase bg-[#0F2342] text-[#D8B142] rounded-sm tabular-nums whitespace-nowrap shrink-0">
                          {milestone.year}
                        </span>
                        <span className="text-xs font-semibold tracking-wide uppercase text-[#856108]">
                          0{index + 1}. {milestone.eraLabel}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#4B5563] tabular-nums">
                        {milestone.impactFigure}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2342] mb-2">
                      {milestone.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                      {milestone.summary}
                    </p>
                  </button>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky Archival Plate & Selected Milestone Context */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <figure
              aria-live="polite"
              className="bg-white border border-[#E6E0D3] rounded-lg p-5 sm:p-6 space-y-4 shadow-[0_10px_30px_-12px_rgba(15,35,66,0.1)]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#0F2342]">
                <EditorialImage
                  key={activeMilestone.id}
                  src={activeMilestone.imageSrc}
                  alt={activeMilestone.imageAlt}
                  fallbackTitle={activeMilestone.title}
                  objectPosition={activeMilestone.objectPosition}
                />
              </div>

              <figcaption className="text-xs font-serif italic text-[#4B5563]">
                {activeMilestone.figureCaption}
              </figcaption>

              <div className="pt-4 border-t border-[#E6E0D3] flex flex-col gap-2">
                <span className="font-serif text-2xl font-semibold text-[#0F2342] tabular-nums">
                  {activeMilestone.impactFigure}
                </span>
                <span className="text-xs sm:text-sm text-[#4B5563]">
                  {activeMilestone.impactContext}
                </span>
                <div className="pt-2 mt-1 border-t border-[#E6E0D3]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#4B5563]">{t.legacy.mediaInquiries}</span>
                  <a
                    href={`mailto:${OFFICIAL_DOMAIN_EMAILS.media.email}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                    <span>{OFFICIAL_DOMAIN_EMAILS.media.email}</span>
                  </a>
                </div>
              </div>
            </figure>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
