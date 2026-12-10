import { Image as ImageIcon } from 'lucide-react';
import { MINISTRY_GALLERY_DATA, MINISTRY_GALLERY_SLOTS } from '../data/trustContent';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export function MinistryGallerySection() {
  return (
    <section
      id="gallery"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF9F6] border-t border-[#E6E0D3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
                {MINISTRY_GALLERY_DATA.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-3">
                {MINISTRY_GALLERY_DATA.heading}
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                {MINISTRY_GALLERY_DATA.subheading}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#4B5563] border-t lg:border-t-0 pt-3 lg:pt-0 border-[#E6E0D3]">
              <span>Archival Photo Gallery</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>4:3 Standardized Frames</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {MINISTRY_GALLERY_SLOTS.map((slot) => {
              const hasPhoto = Boolean(slot.imageSrc && slot.imageSrc.trim().length > 0);
              return (
                <figure
                  key={slot.id}
                  className="bg-white border border-[#E6E0D3] rounded-lg overflow-hidden flex flex-col h-full shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]"
                >
                  <div className="aspect-[4/3] w-full bg-gradient-to-b from-[#EAE4D7] to-[#DDD5C2] border-b border-[#E6E0D3] overflow-hidden shrink-0">
                    {hasPhoto ? (
                      <EditorialImage
                        src={slot.imageSrc}
                        alt={slot.imageAlt}
                        fallbackTitle={slot.title}
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={`${slot.imageAlt} — Photo Coming Soon (Trust Original)`}
                        className="w-full h-full p-5 sm:p-6 flex flex-col justify-between text-center"
                      >
                        <div className="flex items-center justify-between text-[11px] font-semibold tracking-widest uppercase text-[#856108]">
                          <span className="tabular-nums">Frame {slot.slotNumber}</span>
                          <span>{slot.category}</span>
                        </div>

                        <div className="border border-[#C59B27]/50 rounded-sm px-4 py-6 flex flex-col items-center justify-center bg-[#FAF9F6]/85">
                          <div className="w-11 h-11 rounded-full border border-[#C59B27]/60 bg-[#F3F0E8] flex items-center justify-center mb-3">
                            <ImageIcon className="w-5 h-5 text-[#856108]" aria-hidden="true" />
                          </div>
                          <p className="font-serif text-sm font-semibold text-[#0F2342] max-w-[22ch] text-balance">
                            {slot.title}
                          </p>
                          <p className="text-[11px] font-medium text-[#856108] mt-1">
                            Photo Coming Soon (Trust Original)
                          </p>
                        </div>

                        <div className="text-[11px] text-[#4B5563] tracking-wide">
                          {slot.aspectHint}
                        </div>
                      </div>
                    )}
                  </div>

                  <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#856108]">
                        <span className="tabular-nums">{slot.slotNumber}.</span>
                        <span>{slot.category}</span>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0F2342] text-balance">
                        {slot.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4B5563]">
                        {slot.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E6E0D3] text-xs text-[#4B5563]">
                      Mytri Creations Trust Archive
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
