import { ArrowRight } from 'lucide-react';
import { TRUST_REGISTRY } from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import { resolveAssetPath, type InquiryMode, type PageRoute } from '../utils/trustLogic';

interface HeroSectionProps {
  onExploreMission: (page: PageRoute) => void;
  onRequestCounselling: (mode: InquiryMode) => void;
}

export function HeroSection({ onExploreMission, onRequestCounselling }: HeroSectionProps) {
  const { language, t } = useLanguage();
  const baseUrl =
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';
  const heroEmblemSrc = resolveAssetPath(TRUST_REGISTRY.logoSrc, baseUrl);
  const isKannada = language === 'kn';

  return (
    <section id="home" className="scroll-mt-16 relative bg-[#071122]">
      {/* Executive Deep Navy / Charcoal Hero Banner with Soft Ambient Lighting */}
      <div className="relative flex items-center overflow-hidden bg-gradient-to-br from-[#071122] via-[#0F2342] to-[#13294B] border-b border-[#C59B27]/30">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_80%_28%,rgba(197,155,39,0.16),transparent_52%),radial-gradient(circle_at_12%_82%,rgba(37,72,138,0.28),transparent_55%)] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Executive Typography & CTAs */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium tracking-wide text-[#D8B142] mb-4">
                <span className="inline-block w-8 h-px bg-[#C59B27] shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">{t.hero.eyebrowPrimary}</span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">{t.hero.eyebrowSecondary}</span>
              </div>

              <h1
                className={`font-semibold text-[#FAF9F6] text-balance mb-3 ${
                  isKannada
                    ? 'text-2xl sm:text-4xl lg:text-[2.8rem] leading-[1.28]'
                    : 'font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] tracking-tight'
                }`}
              >
                {t.brand.fullName}
              </h1>

              <p
                className={`text-base sm:text-lg text-[#D8B142] mb-5 ${
                  isKannada ? 'font-medium' : 'font-serif italic'
                }`}
              >
                {t.brand.subtitle}
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-[#E6E0D3]/90 max-w-2xl mb-6">
                {t.hero.missionParagraph}
              </p>

              {/* Trust Scripture Motto */}
              <p
                className={`text-sm sm:text-base text-[#FAF9F6]/95 pb-6 border-b border-[#FAF9F6]/15 max-w-xl mb-7 ${
                  isKannada ? 'font-medium' : 'font-serif italic'
                }`}
              >
                “{t.hero.mottoVerse}”{' '}
                <span className="not-italic font-sans text-xs sm:text-sm font-semibold tracking-wide text-[#D8B142] ml-1.5">
                  — {t.hero.mottoReference}
                </span>
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="#vision-mission"
                  onClick={(e) => {
                    e.preventDefault();
                    onExploreMission('vision-mission');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded-md shadow-[0_8px_20px_-6px_rgba(197,155,39,0.45)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
                >
                  <span>{t.hero.exploreMissionCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onRequestCounselling('counselling')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FAF9F6] border border-[#FAF9F6]/50 hover:border-[#C59B27] hover:bg-[#FAF9F6]/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                >
                  {t.hero.requestCounsellingCta}
                </button>
              </div>
            </div>

            {/* Right Column: Professionally Framed Attached Trust Emblem Card */}
            <div className="lg:col-span-5">
              <figure className="bg-[#0B1931]/90 border border-[#C59B27]/35 rounded-xl p-5 sm:p-6 shadow-[0_24px_60px_-15px_rgba(3,9,20,0.85)]">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-widest uppercase text-[#D8B142] mb-4">
                  <span>{t.brand.registeredShort}</span>
                  <span className="text-[#E6E0D3]/80 tabular-nums">{t.hero.estLabel}</span>
                </div>

                <div className="bg-white rounded-lg p-6 sm:p-7 border border-[#E6E0D3] shadow-sm flex items-center justify-center">
                  <img
                    src={heroEmblemSrc}
                    alt="Mytri Creations Cultural, Religious and Counselling Trust official emblem"
                    width={1552}
                    height={640}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    className="w-full h-auto max-h-48 aspect-[1552/640] object-contain"
                  />
                </div>

                <figcaption className="mt-4 pt-4 border-t border-[#FAF9F6]/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E6E0D3]/90">
                  <span className={isKannada ? 'text-[#D8B142] font-medium' : 'font-serif italic text-[#D8B142]'}>
                    {t.hero.emblemTagline}
                  </span>
                  <span>{t.hero.location}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp White Institutional Overview Strip */}
      <div className="bg-white border-b border-[#E6E0D3] shadow-[0_4px_20px_-12px_rgba(15,35,66,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E6E0D3]">
            {t.hero.overviewItems.map((item, idx) => (
              <div
                key={item.label}
                className={`space-y-1 ${idx > 0 ? 'lg:pl-8' : ''} ${idx < 3 ? 'lg:pr-8' : ''}`}
              >
                <dt className="text-xs font-medium tracking-wide text-[#4B5563]">
                  {item.label}
                </dt>
                <dd className="font-serif text-base sm:text-lg font-semibold text-[#0F2342]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
