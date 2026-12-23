import {
  ArrowRight,
  BookOpen,
  Compass,
  HeartHandshake,
  History,
  Images,
  Mail,
  Users,
} from 'lucide-react';
import { HOME_WELCOME_CONTENT, type HomeQuickLinkCard } from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';

interface HomeOverviewSectionProps {
  onNavigateHref: (href: string) => void;
}

function renderCardIcon(id: HomeQuickLinkCard['id']) {
  switch (id) {
    case 'legacy':
      return <History className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'leadership':
      return <Users className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'vision-mission':
      return <Compass className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'counselling':
      return <HeartHandshake className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'media-gallery':
      return <Images className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'contact':
      return <Mail className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
  }
}

export function HomeOverviewSection({ onNavigateHref }: HomeOverviewSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="home-welcome-heading"
      className="py-16 sm:py-24 bg-[#FAF9F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Refined Executive Welcome Overview */}
        <Reveal>
          <div className="max-w-3xl mb-14 pb-8 border-b border-[#E6E0D3]">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
              <BookOpen className="w-3.5 h-3.5 text-[#C59B27]" aria-hidden="true" />
              <span>{t.homeOverview.eyebrow}</span>
            </div>
            <h2
              id="home-welcome-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-4 text-balance"
            >
              {t.homeOverview.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5563]">
              {t.homeOverview.welcomeSummary}
            </p>
          </div>
        </Reveal>

        {/* Balanced 6-Card (2 x 3) Quick-Navigation Grid */}
        <Reveal delay={0.06}>
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                  {t.homeOverview.exploreHeading}
                </h3>
                <p className="text-sm sm:text-base text-[#4B5563] mt-1">
                  {t.homeOverview.exploreSubtitle}
                </p>
              </div>
              <div className="hidden sm:block w-20 h-0.5 bg-[#C59B27]/80 shrink-0 mb-2" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {HOME_WELCOME_CONTENT.cards.map((card) => {
                const isPrimaryMandate = card.id === 'vision-mission';
                const cardCopy = t.homeOverview.cards[card.id];
                return (
                  <article
                    key={card.id}
                    className={`bg-white rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 ${
                      isPrimaryMandate
                        ? 'border border-[#C59B27]/85 border-t-4 border-t-[#C59B27] shadow-[0_12px_32px_-12px_rgba(15,35,66,0.14)] hover:shadow-[0_16px_38px_-14px_rgba(15,35,66,0.18)]'
                        : 'border border-[#E6E0D3] shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)] hover:border-[#C59B27]/85 hover:shadow-[0_14px_34px_-14px_rgba(15,35,66,0.14)]'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-11 h-11 rounded-md border flex items-center justify-center shrink-0 ${
                            isPrimaryMandate
                              ? 'border-[#C59B27]/60 bg-[#F3F0E8]'
                              : 'border-[#E6E0D3] bg-[#FAF9F6]'
                          }`}
                        >
                          {isPrimaryMandate ? (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              className="w-5 h-5 text-[#0F2342]"
                              aria-hidden="true"
                            >
                              <path
                                d="M12 4V20M7.5 9.5H16.5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            </svg>
                          ) : (
                            renderCardIcon(card.id)
                          )}
                        </span>
                        <div>
                          <p className="text-xs font-semibold tracking-wider uppercase text-[#856108]">
                            {cardCopy.kicker}
                          </p>
                          <h4 className="font-serif text-xl font-semibold text-[#0F2342]">
                            {cardCopy.title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                        {cardCopy.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E6E0D3]/80">
                      <button
                        type="button"
                        onClick={() => onNavigateHref(card.href)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2342] hover:text-[#856108] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                      >
                        <span>{cardCopy.actionLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
