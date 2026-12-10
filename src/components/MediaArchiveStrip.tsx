import { ArrowUpRight, Film, Theater, Tv } from 'lucide-react';
import { MEDIA_ARCHIVE_PILLARS, type MediaArchivePillar } from '../data/trustContent';
import type { InquiryMode } from '../utils/trustLogic';
import { Reveal } from './Reveal';

interface MediaArchiveStripProps {
  onInquireArchive: (mode: InquiryMode, subject?: string) => void;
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

export function MediaArchiveStrip({ onInquireArchive }: MediaArchiveStripProps) {
  return (
    <section
      id="media-archive"
      aria-labelledby="media-archive-heading"
      className="scroll-mt-16 py-14 sm:py-18 bg-[#0F2342] text-[#FAF9F6] border-t border-[#17325C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#FAF9F6]/15">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D8B142] mb-2">
                Media &amp; Productions Archive
              </p>
              <h2
                id="media-archive-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF9F6]"
              >
                Three Pillars of Stage, Broadcast &amp; Tele-Film Ministry
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                onInquireArchive('general', 'Media & Productions Archive / Broadcast Library')
              }
              className="inline-flex items-center gap-1.5 self-start lg:self-auto px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
            >
              <span>Inquire About Archive</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MEDIA_ARCHIVE_PILLARS.map((item, idx) => (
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
      </div>
    </section>
  );
}
