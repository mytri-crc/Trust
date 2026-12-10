import { ArrowRight, BookOpen, Compass, HeartHandshake, History, Mail, Users } from 'lucide-react';
import { HOME_WELCOME_CONTENT, type HomeQuickLinkCard } from '../data/trustContent';
import type { PageRoute } from '../utils/trustLogic';
import { Reveal } from './Reveal';

interface HomeOverviewSectionProps {
  onNavigatePage: (page: PageRoute) => void;
}

function renderCardIcon(route: HomeQuickLinkCard['route']) {
  switch (route) {
    case 'legacy':
      return <History className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'leadership':
      return <Users className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'vision-mission':
      return <Compass className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'counselling':
      return <HeartHandshake className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'contact':
      return <Mail className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
  }
}

export function HomeOverviewSection({ onNavigatePage }: HomeOverviewSectionProps) {
  return (
    <section
      aria-labelledby="home-welcome-heading"
      className="py-16 sm:py-24 bg-[#FAF9F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Short 2-3 Line Welcome Overview */}
        <Reveal>
          <div className="max-w-3xl mb-12 pb-8 border-b border-[#E6E0D3]">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
              <BookOpen className="w-3.5 h-3.5 text-[#C59B27]" aria-hidden="true" />
              <span>{HOME_WELCOME_CONTENT.eyebrow}</span>
            </div>
            <h2
              id="home-welcome-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-4 text-balance"
            >
              {HOME_WELCOME_CONTENT.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5563]">
              {HOME_WELCOME_CONTENT.welcomeSummary}
            </p>
          </div>
        </Reveal>

        {/* Clean Quick-Navigation Cards */}
        <Reveal delay={0.06}>
          <div>
            <div className="mb-7">
              <h3 className="font-serif text-2xl font-semibold text-[#0F2342]">
                Explore Sections of the Trust
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] mt-1">
                Select any section below to view detailed history, leadership profiles, outreach
                programs, counselling guidance, or contact details.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {HOME_WELCOME_CONTENT.cards.map((card) => (
                <article
                  key={card.route}
                  className="bg-[#F3F0E8] border border-[#E6E0D3] rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors hover:border-[#C59B27]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-11 h-11 rounded border border-[#E6E0D3] bg-[#FAF9F6] flex items-center justify-center shrink-0">
                        {renderCardIcon(card.route)}
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide uppercase text-[#856108]">
                          {card.kicker}
                        </p>
                        <h4 className="font-serif text-xl font-semibold text-[#0F2342]">
                          {card.title}
                        </h4>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-[#1F2937]">
                      {card.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E6E0D3]">
                    <button
                      type="button"
                      onClick={() => onNavigatePage(card.route)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2342] hover:text-[#856108] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                    >
                      <span>{card.actionLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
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
