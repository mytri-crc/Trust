import { Youtube } from 'lucide-react';
import { TRUST_REGISTRY } from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import { KN_TRUST_INFO } from '../i18n/kannadaContent';
import { OFFICIAL_YOUTUBE_CHANNEL } from '../data/youtubeCatalog';
import { TrustLogoSlot } from './TrustLogoSlot';

interface FooterProps {
  onNavigateHref: (href: string) => void;
}

export function Footer({ onNavigateHref }: FooterProps) {
  const { t, language } = useLanguage();

  const quickLinks = [
    { label: t.footer.quickLinks.home, href: '#home' },
    { label: t.footer.quickLinks.legacy, href: '#legacy' },
    { label: t.footer.quickLinks.mediaArchive, href: '#media-archive' },
    { label: t.footer.quickLinks.gallery, href: '#gallery' },
    { label: t.footer.quickLinks.leadership, href: '#leadership' },
    { label: t.footer.quickLinks.visionMission, href: '#vision-mission' },
    { label: t.footer.quickLinks.counselling, href: '#counselling' },
    { label: t.footer.quickLinks.donate, href: '#donate' },
    { label: t.footer.quickLinks.contact, href: '#contact' },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#0B1931] to-[#071122] text-[#FAF9F6] border-t border-[#C59B27]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#FAF9F6]/15 items-start">
          {/* Trust Identity with Logo Slot */}
          <div className="md:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D8B142]">
              {t.brand.registrationLabel}
            </p>
            <div className="flex items-start gap-4">
              <TrustLogoSlot
                src={TRUST_REGISTRY.logoSrc}
                alt="Trust Logo"
                shape="square"
                size="md"
                tone="dark"
              />
              <div className="space-y-1">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF9F6] leading-snug">
                  {t.brand.fullName}
                </h2>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D8B142]">
                  {t.brand.registeredShort}
                </p>
              </div>
            </div>
            <p className="font-serif italic text-sm text-[#D8B142]">
              {t.brand.subtitle}
            </p>
            <p className="text-sm leading-relaxed text-[#E6E0D3]/85 max-w-md">
              {t.footer.missionBlurb}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#D8B142] pb-2 border-b border-[#FAF9F6]/10">
              {t.footer.quickNavHeading}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-sm text-[#FAF9F6]/90">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHref(link.href);
                    }}
                    className="inline-block py-0.5 hover:text-[#D8B142] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clean Trust Information Block */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#D8B142] pb-2 border-b border-[#FAF9F6]/10">
              {t.footer.trustInfoHeading}
            </h3>
            <dl className="space-y-3.5 text-sm text-[#FAF9F6]/90">
              {TRUST_REGISTRY.registrationNumber && (
                <div className="pb-3 border-b border-[#FAF9F6]/10">
                  <dt className="text-xs text-[#FAF9F6]/70">{t.footer.registrationNo}</dt>
                  <dd className="tabular-nums mt-0.5">{TRUST_REGISTRY.registrationNumber}</dd>
                </div>
              )}
              <div className="pb-3 border-b border-[#FAF9F6]/10">
                <dt className="text-xs text-[#FAF9F6]/70">{t.footer.registeredTitle}</dt>
                <dd className="mt-0.5 font-medium text-[#FAF9F6]">
                  {t.brand.registeredShort}
                </dd>
              </div>
              <div className="pb-3 border-b border-[#FAF9F6]/10">
                <dt className="text-xs text-[#FAF9F6]/70">{t.footer.officeAddress}</dt>
                <dd className="mt-0.5 leading-relaxed">
                  {language === 'kn' ? KN_TRUST_INFO.officialAddress : TRUST_REGISTRY.officialAddress}
                </dd>
              </div>
              <div className="pb-3 border-b border-[#FAF9F6]/10">
                <dt className="text-xs text-[#FAF9F6]/70">{t.footer.officialEmail}</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${TRUST_REGISTRY.email}`}
                    className="hover:text-[#D8B142] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors"
                  >
                    {TRUST_REGISTRY.email}
                  </a>
                </dd>
              </div>
              <div className="pb-3 border-b border-[#FAF9F6]/10">
                <dt className="text-xs text-[#FAF9F6]/70">{t.footer.contactNumbers}</dt>
                <dd className="tabular-nums mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href={`tel:${TRUST_REGISTRY.secondaryPhone.replace(/\s+/g, '')}`}
                    className="hover:text-[#D8B142] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors"
                  >
                    {TRUST_REGISTRY.secondaryPhone}
                  </a>
                  <span aria-hidden="true" className="text-[#FAF9F6]/45">/</span>
                  <a
                    href={`tel:${TRUST_REGISTRY.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#D8B142] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors"
                  >
                    {TRUST_REGISTRY.phone}
                  </a>
                </dd>
              </div>
              {OFFICIAL_YOUTUBE_CHANNEL.channelUrl.trim().length > 0 && (
                <div>
                  <dt className="text-xs text-[#FAF9F6]/70">{t.footer.youtubeChannel}</dt>
                  <dd className="mt-1">
                    <a
                      href={OFFICIAL_YOUTUBE_CHANNEL.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#FAF9F6] hover:text-[#D8B142] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors"
                    >
                      <Youtube className="w-4 h-4 text-[#D8B142] shrink-0" aria-hidden="true" />
                      <span>{t.footer.visitYouTube}</span>
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#E6E0D3]/75">
          <p>
            © {new Date().getFullYear()} {t.brand.fullName}. {t.footer.allRightsReserved}
          </p>
          <p>{t.footer.ministryTagline}</p>
        </div>
      </div>
    </footer>
  );
}
