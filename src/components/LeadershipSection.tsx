import { Award, Mail, Phone, ShieldCheck, UserRound } from 'lucide-react';
import {
  BOARD_OF_TRUSTEES,
  EXECUTIVE_OFFICE_BEARERS,
  OFFICIAL_DOMAIN_EMAILS,
  TRUST_REGISTRY,
} from '../data/trustContent';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import {
  KN_LEADERSHIP_OFFICE_BEARERS,
  KN_LEADERSHIP_TRUSTEE_ROLE,
  KN_PHOTO_COMING_SOON,
} from '../i18n/kannadaContent';

interface PortraitPlaceholderProps {
  imageSrc: string;
  imageAlt: string;
  name: string;
  role: string;
  aspectClass?: string;
}

function PortraitPlaceholder({
  imageSrc,
  imageAlt,
  name,
  role,
  aspectClass = 'aspect-[4/3]',
}: PortraitPlaceholderProps) {
  const { language } = useLanguage();
  const hasPhoto = Boolean(imageSrc && imageSrc.trim().length > 0);
  const comingSoonText =
    language === 'kn' ? KN_PHOTO_COMING_SOON : 'Photo Coming Soon (Trust Original)';

  if (hasPhoto) {
    return (
      <div className={`${aspectClass} w-full bg-[#0F2342] overflow-hidden border-b border-[#E6E0D3]`}>
        <EditorialImage
          src={imageSrc}
          alt={imageAlt}
          fallbackTitle={name}
          objectPosition="top"
          className="w-full h-full"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${imageAlt} — ${comingSoonText}`}
      className={`${aspectClass} w-full bg-gradient-to-b from-[#EAE4D7] to-[#DDD5C2] border-b border-[#E6E0D3] p-5 flex flex-col items-center justify-between text-center`}
    >
      <span className="text-[10px] font-semibold tracking-widest uppercase text-[#856108]">
        {role}
      </span>

      <div className="flex flex-col items-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#C59B27]/65 bg-[#FAF9F6] flex items-center justify-center mb-2.5">
          <UserRound className="w-8 h-8 sm:w-9 sm:h-9 text-[#0F2342]" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold tracking-wide text-[#0F2342]">
          {comingSoonText}
        </span>
      </div>

      <span className="text-[11px] text-[#4B5563]">
        {TRUST_REGISTRY.shortName}
      </span>
    </div>
  );
}

export function LeadershipSection() {
  const { t, language } = useLanguage();
  const isKn = language === 'kn';
  const officeBearers = isKn
    ? EXECUTIVE_OFFICE_BEARERS.map((bearer) => ({
        ...bearer,
        ...(KN_LEADERSHIP_OFFICE_BEARERS[bearer.id] ?? {}),
      }))
    : EXECUTIVE_OFFICE_BEARERS;
  const trustees = isKn
    ? BOARD_OF_TRUSTEES.map((trustee) => ({
        ...trustee,
        role: KN_LEADERSHIP_TRUSTEE_ROLE,
      }))
    : BOARD_OF_TRUSTEES;
  return (
    <section id="leadership" className="scroll-mt-16 py-16 sm:py-24 bg-[#F3F0E8] border-y border-[#E6E0D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
                {t.leadership.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-4">
                {t.leadership.heading}
              </h2>
              <p className="text-base text-[#1F2937] leading-relaxed">
                {t.leadership.subheading}
              </p>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-1.5 text-xs sm:text-sm text-[#4B5563] border-t lg:border-t-0 pt-3 lg:pt-0 border-[#E6E0D3]">
              <div>
                <span>{t.leadership.registeredNote}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{t.leadership.location}</span>
              </div>
              <a
                href={`mailto:${OFFICIAL_DOMAIN_EMAILS.office.email}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                <span>
                  {t.leadership.officeGovernanceLabel} {OFFICIAL_DOMAIN_EMAILS.office.email}
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Tier 1: Executive Office Bearers (Featured 3-Column Card Grid) */}
        <Reveal delay={0.06}>
          <div className="mb-14">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#D6CEBE]">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                  {t.leadership.executiveHeading}
                </h3>
                <p className="text-sm text-[#4B5563] mt-1">
                  {t.leadership.executiveSubtitle}
                </p>
              </div>
              <span className="text-xs font-medium text-[#856108]">{t.leadership.executiveCount}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {officeBearers.map((bearer) => {
                const telHref = `tel:${bearer.phone.replace(/\s+/g, '')}`;
                return (
                  <article
                    key={bearer.id}
                    className="bg-white border border-[#E6E0D3] rounded-lg overflow-hidden flex flex-col h-full shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]"
                  >
                    <PortraitPlaceholder
                      imageSrc={bearer.imageSrc}
                      imageAlt={bearer.imageAlt}
                      name={bearer.name}
                      role={bearer.role}
                      aspectClass="aspect-[4/3]"
                    />

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-semibold tracking-widest uppercase text-[#856108]">
                            {bearer.role}
                          </p>
                          <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2342] mt-1">
                            {bearer.name}
                          </h4>
                          {bearer.credentials && (
                            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] mt-1.5">
                              <Award className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                              <span>{bearer.credentials}</span>
                            </p>
                          )}
                        </div>

                        <p className="text-sm leading-relaxed text-[#1F2937]">{bearer.bio}</p>

                        {bearer.highlights && bearer.highlights.length > 0 && (
                          <ul className="pt-1 space-y-1.5 text-xs sm:text-sm text-[#1F2937]">
                            {bearer.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="inline-block w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="pt-4 border-t border-[#E6E0D3] flex items-center justify-between gap-3 text-sm">
                        <span className="text-xs font-medium text-[#4B5563]">
                          {t.leadership.directPhone}
                        </span>
                        <a
                          href={telHref}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#0F2342] hover:text-[#856108] tabular-nums transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                          <span>{bearer.phone}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Tier 2: Board of Trustees (4-Column Card Grid) */}
        <Reveal delay={0.08}>
          <div className="mb-12">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#D6CEBE]">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                  {t.leadership.trusteesHeading}
                </h3>
                <p className="text-sm text-[#4B5563] mt-1">
                  {t.leadership.trusteesSubtitle}
                </p>
              </div>
              <span className="text-xs font-medium text-[#856108]">{t.leadership.trusteesCount}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {trustees.map((trustee) => (
                <article
                  key={trustee.id}
                  className="bg-white border border-[#E6E0D3] rounded-lg overflow-hidden flex flex-col h-full shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]"
                >
                  <PortraitPlaceholder
                    imageSrc={trustee.imageSrc}
                    imageAlt={trustee.imageAlt}
                    name={trustee.name}
                    role={trustee.role}
                    aspectClass="aspect-[4/3]"
                  />

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold tracking-widest uppercase text-[#856108]">
                        {trustee.role}
                      </p>
                      <h4 className="font-serif text-lg font-semibold text-[#0F2342] mt-1">
                        {trustee.name}
                      </h4>
                    </div>

                    <p className="pt-3 border-t border-[#E6E0D3] text-xs text-[#4B5563]">
                      {TRUST_REGISTRY.shortName}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Trust Stewardship Charter */}
        <Reveal delay={0.1}>
          <div className="bg-white border border-[#E6E0D3] rounded-lg p-6 sm:p-8 shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E6E0D3]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#C59B27] shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#0F2342]">
                  {t.leadership.charterHeading}
                </h3>
              </div>
              <a
                href={`mailto:${OFFICIAL_DOMAIN_EMAILS.office.email}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                <span>{OFFICIAL_DOMAIN_EMAILS.office.email}</span>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.leadership.stewardshipPillars.map((item) => (
                <div key={item.title} className="space-y-2">
                  <h4 className="font-serif text-base font-semibold text-[#0F2342]">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-[#4B5563]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
