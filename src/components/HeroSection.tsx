import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA, TRUST_REGISTRY } from '../data/trustContent';
import { EditorialImage } from './EditorialImage';
import type { InquiryMode, PageRoute } from '../utils/trustLogic';

interface HeroSectionProps {
  onExploreMission: (page: PageRoute) => void;
  onRequestCounselling: (mode: InquiryMode) => void;
}

const OVERVIEW_ITEMS = [
  { label: 'Ministry Heritage', value: 'Nearly 30 Years' },
  { label: 'Theatrical Outreach', value: 'Drama & Cultural Arts' },
  { label: 'Media Stewardship', value: 'Christian Television' },
  { label: 'Pastoral Care', value: 'Confidential Counselling' },
];

export function HeroSection({ onExploreMission, onRequestCounselling }: HeroSectionProps) {
  return (
    <section id="home" className="scroll-mt-16 relative bg-[#0F2342]">
      {/* Full-width Hero Banner with clean, minimal deep navy gradient background */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden bg-gradient-to-br from-[#09172d] via-[#0F2342] to-[#17325C]">
        {HERO_MEDIA.imageSrc ? (
          <div className="absolute inset-0">
            <EditorialImage
              src={HERO_MEDIA.imageSrc}
              alt={HERO_MEDIA.imageAlt}
              fallbackTitle={TRUST_REGISTRY.fullName}
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0F2342]/95 via-[#0F2342]/88 to-[#0F2342]/70"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,155,39,0.12),transparent_58%)] pointer-events-none"
          />
        )}

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            {/* Unboxed editorial kicker (no pill border) */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium tracking-wide text-[#D8B142] mb-4">
              <span className="inline-block w-6 sm:w-8 h-px bg-[#C59B27] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Registered Charitable Trust</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Nearly 30 Years of Ministry</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.12] tracking-tight text-[#FAF9F6] mb-3">
              {TRUST_REGISTRY.fullName}
            </h1>

            <p className="font-serif italic text-base sm:text-lg text-[#D8B142] mb-5">
              {TRUST_REGISTRY.subtitle}
            </p>

            <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#FAF9F6]/90 max-w-2xl mb-6">
              Proclaiming the holistic Gospel through Drama, Cultural Programs, Television, and
              Counselling — preparing the Church and the world for purposeful living and the Second
              Coming of Lord Jesus Christ.
            </p>

            {/* Trust Scripture Motto */}
            <p className="text-sm sm:text-base font-serif italic text-[#FAF9F6]/95 pb-7 border-b border-[#FAF9F6]/15 max-w-xl mb-8">
              “{TRUST_REGISTRY.scriptureMotto.verse}”{' '}
              <span className="not-italic font-sans text-xs sm:text-sm font-semibold tracking-wide text-[#D8B142] ml-1.5">
                — {TRUST_REGISTRY.scriptureMotto.reference}
              </span>
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#vision-mission"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreMission('vision-mission');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
              >
                <span>Explore Our Mission</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onRequestCounselling('counselling')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FAF9F6] border border-[#FAF9F6]/65 hover:border-[#C59B27] hover:bg-[#FAF9F6]/10 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
              >
                Request Counselling
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Overview Strip directly beneath hero */}
      <div className="bg-[#F3F0E8] border-y border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {OVERVIEW_ITEMS.map((item) => (
              <div key={item.label} className="space-y-1">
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
