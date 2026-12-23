import { ArrowRight, Compass, HeartHandshake, Lock, Mail, Sun } from 'lucide-react';
import {
  COUNSELLING_SECTION_DATA,
  OFFICIAL_DOMAIN_EMAILS,
  type CounsellingFocusArea,
} from '../data/trustContent';
import type { InquiryMode } from '../utils/trustLogic';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { KN_COUNSELLING_CONTENT } from '../i18n/kannadaContent';

interface CounsellingSectionProps {
  onRequestCounselling: (mode: InquiryMode, prefillSubject?: string) => void;
}

function renderFocusIcon(id: CounsellingFocusArea['id']) {
  switch (id) {
    case 'family':
      return <HeartHandshake className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'youth':
      return <Compass className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'recovery':
      return <Sun className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
  }
}

export function CounsellingSection({ onRequestCounselling }: CounsellingSectionProps) {
  const { t, language } = useLanguage();
  const isKn = language === 'kn';
  const content = isKn
    ? {
        ...COUNSELLING_SECTION_DATA,
        urgentNeedParagraph: KN_COUNSELLING_CONTENT.urgentNeedParagraph,
        counsellingCentreGoal: KN_COUNSELLING_CONTENT.counsellingCentreGoal,
        confidentialityNote: KN_COUNSELLING_CONTENT.confidentialityNote,
        imageCaption: KN_COUNSELLING_CONTENT.imageCaption,
        servicesList: KN_COUNSELLING_CONTENT.servicesList,
        focusAreas: COUNSELLING_SECTION_DATA.focusAreas.map((area) => ({
          ...area,
          ...(KN_COUNSELLING_CONTENT.focusAreas[area.id] ?? {}),
        })),
      }
    : COUNSELLING_SECTION_DATA;
  return (
    <section
      id="counselling"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#F3F0E8] border-t border-[#E6E0D3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
            {t.counselling.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-3">
            {t.counselling.heading}
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-[#4B5563] mb-5">
            {t.counselling.subheading}
          </p>
          <div className="w-16 h-0.5 bg-[#C59B27]" aria-hidden="true" />
        </div>
        </Reveal>

        {/* Two-Column Pastoral Need & Sanctuary Study Photo */}
        <Reveal delay={0.06}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-[#1F2937]">
              {content.urgentNeedParagraph}
            </p>

            <p className="text-base leading-relaxed text-[#0F2342] font-medium">
              {content.counsellingCentreGoal}
            </p>

            <div className="bg-white border border-[#E6E0D3] border-l-4 border-l-[#C59B27] rounded-lg p-5 sm:p-6 shadow-[0_6px_20px_-10px_rgba(15,35,66,0.07)]">
              <h3 className="font-serif text-base sm:text-lg font-semibold text-[#0F2342] mb-3">
                {t.counselling.servicesHeading}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#1F2937]">
                {content.servicesList.map((service) => (
                  <li key={service} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-block w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E6E0D3] rounded-lg p-5 sm:p-6 flex items-start gap-3.5 shadow-[0_6px_20px_-10px_rgba(15,35,66,0.07)]">
              <div className="w-10 h-10 rounded border border-[#E6E0D3] bg-[#F3F0E8] flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 text-[#C59B27]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-[#0F2342]">
                  {t.counselling.confidentialityHeading}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B5563] mt-1">
                  {content.confidentialityNote}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onRequestCounselling('counselling', 'Personal or Family Counselling Session')
                }
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
              >
                <span>{t.counselling.requestCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={`mailto:${OFFICIAL_DOMAIN_EMAILS.counselling.email}`}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#0F2342] bg-white border border-[#C59B27]/75 hover:bg-[#FAF9F6] rounded transition-colors break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
              >
                <Mail className="w-4 h-4 text-[#C59B27] shrink-0" aria-hidden="true" />
                <span>{OFFICIAL_DOMAIN_EMAILS.counselling.email}</span>
              </a>
            </div>
          </div>

          <figure className="lg:col-span-5 bg-white border border-[#E6E0D3] rounded-lg overflow-hidden shadow-[0_10px_28px_-12px_rgba(15,35,66,0.1)]">
            <div className="aspect-[4/3] bg-[#0F2342]">
              <EditorialImage
                src={COUNSELLING_SECTION_DATA.imageSrc}
                alt={COUNSELLING_SECTION_DATA.imageAlt}
                fallbackTitle={t.counselling.heading}
              />
            </div>
            <figcaption className="px-5 py-3.5 text-xs font-serif italic text-[#4B5563] border-t border-[#E6E0D3]">
              {content.imageCaption}
            </figcaption>
          </figure>
        </div>
        </Reveal>

        {/* Key Focus Areas: 3 Clean Icon Cards */}
        <Reveal delay={0.08}>
        <div>
          <div className="mb-7">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              {t.counselling.focusAreasHeading}
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] mt-1">
              {t.counselling.focusAreasSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.focusAreas.map((area) => (
              <article
                key={area.id}
                className="bg-white border border-[#E6E0D3] rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-12px_rgba(15,35,66,0.08)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded border border-[#E6E0D3] bg-[#F3F0E8] flex items-center justify-center shrink-0">
                      {renderFocusIcon(area.id)}
                    </div>
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-[#0F2342]">
                        {area.title}
                      </h4>
                      <p className="text-xs font-medium text-[#856108]">{area.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                    {area.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
