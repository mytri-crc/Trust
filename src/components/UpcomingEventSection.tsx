import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Ticket,
} from 'lucide-react';
import { UPCOMING_MEGA_EVENT, UPCOMING_MEGA_EVENT_KN } from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import {
  EVENT_PASS_DONATE_HREF,
  resolveAssetPath,
  type InquiryMode,
} from '../utils/trustLogic';
import { Reveal } from './Reveal';

interface UpcomingEventSectionProps {
  variant?: 'home' | 'featured-card';
  onRegisterPasses: (mode: InquiryMode, prefillSubject?: string) => void;
  onSupportDonate: (mode: InquiryMode, prefillSubject?: string) => void;
}

type EventLanguage = 'kn' | 'en';

export function UpcomingEventSection({
  variant = 'home',
  onRegisterPasses,
  onSupportDonate,
}: UpcomingEventSectionProps) {
  const { language: globalLanguage } = useLanguage();
  const [language, setLanguage] = useState<EventLanguage>(globalLanguage);
  const [posterLoaded, setPosterLoaded] = useState(false);
  const posterRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setLanguage(globalLanguage);
  }, [globalLanguage]);

  const event = language === 'kn' ? UPCOMING_MEGA_EVENT_KN : UPCOMING_MEGA_EVENT;
  const isKannada = language === 'kn';

  const baseUrl =
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';
  const posterUrl = resolveAssetPath(event.posterSrc, baseUrl);
  const isHome = variant === 'home';

  useEffect(() => {
    if (posterRef.current?.complete && posterRef.current.naturalWidth > 0) {
      setPosterLoaded(true);
    } else {
      setPosterLoaded(false);
    }
  }, [posterUrl]);

  const languageToggle = (
    <div
      role="group"
      aria-label="Event banner language"
      className="inline-flex items-center rounded-md border border-[#C59B27]/55 bg-white p-0.5 shadow-sm shrink-0 self-start sm:self-end"
    >
      <button
        type="button"
        onClick={() => setLanguage('kn')}
        aria-pressed={isKannada}
        className={`px-3 py-1.5 text-xs font-semibold rounded-[5px] transition-colors cursor-pointer font-kannada ${
          isKannada
            ? 'bg-[#6E141D] text-[#FAF9F6] shadow-xs'
            : 'text-[#0F2342] hover:bg-[#F3F0E8]'
        }`}
      >
        ಕನ್ನಡ
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={!isKannada}
        className={`px-3 py-1.5 text-xs font-semibold rounded-[5px] transition-colors cursor-pointer ${
          !isKannada
            ? 'bg-[#0F2342] text-[#FAF9F6] shadow-xs'
            : 'text-[#0F2342] hover:bg-[#F3F0E8]'
        }`}
      >
        English
      </button>
    </div>
  );

  const cardBody = (
    <article
      lang={isKannada ? 'kn' : 'en'}
      className={`relative overflow-hidden rounded-xl border border-[#C59B27]/65 bg-white shadow-[0_20px_52px_-18px_rgba(15,35,66,0.24)] ${
        isKannada ? 'font-kannada' : ''
      }`}
      aria-labelledby={isHome ? 'upcoming-event-home-heading' : 'upcoming-event-programs-heading'}
    >
      {/* Top tri-tone accent ribbon echoing poster's Royal Blue, Gold & Deep Maroon */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#0F2342] via-[#C59B27] to-[#6E141D]"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column: Uncropped 16:9 Poster + Prayer Request Note */}
        <div className="lg:col-span-7 bg-[#0B1931] p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-4">
          <div className="w-full aspect-video overflow-hidden rounded-lg shadow-[0_14px_34px_-12px_rgba(3,9,20,0.65)] ring-1 ring-[#C59B27]/45 bg-gradient-to-br from-[#071122] via-[#0F2342] to-[#071122]">
            <img
              ref={posterRef}
              src={posterUrl}
              alt={event.posterAlt}
              width={event.posterWidth}
              height={event.posterHeight}
              loading={isHome ? 'lazy' : 'eager'}
              decoding={isHome ? 'async' : 'sync'}
              fetchPriority={isHome ? undefined : 'high'}
              onLoad={() => setPosterLoaded(true)}
              className={`block w-full h-full aspect-video object-cover object-center transition-opacity duration-500 ease-out ${
                posterLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>

          {/* Prayer Request Note */}
          <div className="rounded-lg bg-[#FAF9F6]/[0.07] border border-[#C59B27]/40 border-l-4 border-l-[#D8B142] p-3.5 sm:p-4">
            <p
              className={`font-semibold text-[#D8B142] mb-1.5 ${
                isKannada ? 'text-xs sm:text-sm tracking-normal' : 'text-[11px] tracking-wider uppercase'
              }`}
            >
              {event.prayerRequestHeading}
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-[#E6E0D3]">
              {event.prayerRequestNote}
            </p>
          </div>
        </div>

        {/* Right Column: Badge, Title, Scripture, Event Details, CTAs & Direct Contact */}
        <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-gradient-to-b from-[#FAF9F6] to-white">
          <div className="space-y-4">
            {/* Badge + Title + Scripture */}
            <div className="space-y-2.5">
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#6E141D] text-[#FAF9F6] font-semibold border border-[#C59B27]/50 ${
                  isKannada
                    ? 'text-xs tracking-normal'
                    : 'text-[11px] tracking-widest uppercase'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-block w-1.5 h-1.5 rounded-full bg-[#D8B142] shrink-0"
                />
                <span>{event.badge}</span>
              </span>

              <h3
                id={isHome ? 'upcoming-event-home-heading' : 'upcoming-event-programs-heading'}
                style={isKannada ? { fontFamily: 'var(--font-kannada)' } : undefined}
                className={`font-semibold text-[#0F2342] text-balance ${
                  isKannada
                    ? 'text-xl sm:text-[1.45rem] font-bold leading-snug'
                    : 'font-serif text-2xl sm:text-[1.65rem] leading-snug'
                }`}
              >
                {event.title}
              </h3>

              <p
                className={`text-[#6E141D] font-semibold leading-relaxed ${
                  isKannada
                    ? 'text-sm sm:text-base'
                    : 'font-serif italic text-base sm:text-lg font-medium'
                }`}
              >
                {event.scriptureQuote}{' '}
                <span
                  className={`text-[#856108] font-semibold whitespace-nowrap ${
                    isKannada ? 'text-xs sm:text-sm' : 'not-italic font-sans text-xs sm:text-sm'
                  }`}
                >
                  – {event.scriptureReference}
                </span>
              </p>
            </div>

            {/* Event Details with Clean Icons */}
            <dl className="grid grid-cols-1 gap-2.5 rounded-lg bg-[#0F2342] text-[#FAF9F6] p-4 border border-[#C59B27]/45 shadow-sm">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#D8B142] mt-1 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <dt
                    className={`text-[#D8B142] font-semibold ${
                      isKannada ? 'text-xs' : 'text-[11px] uppercase tracking-wider'
                    }`}
                  >
                    {event.dateLabel}
                  </dt>
                  <dd className="text-sm sm:text-base font-semibold text-[#FAF9F6] tabular-nums leading-snug">
                    {event.date}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2.5 border-t border-[#FAF9F6]/15">
                <Clock className="w-4 h-4 text-[#D8B142] mt-1 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <dt
                    className={`text-[#D8B142] font-semibold ${
                      isKannada ? 'text-xs' : 'text-[11px] uppercase tracking-wider'
                    }`}
                  >
                    {event.timeLabel}
                  </dt>
                  <dd className="text-sm sm:text-base font-semibold text-[#FAF9F6] leading-snug">
                    {event.time}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2.5 border-t border-[#FAF9F6]/15">
                <MapPin className="w-4 h-4 text-[#D8B142] mt-1 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <dt
                    className={`text-[#D8B142] font-semibold ${
                      isKannada ? 'text-xs' : 'text-[11px] uppercase tracking-wider'
                    }`}
                  >
                    {event.venueLabel}
                  </dt>
                  <dd className="text-sm sm:text-base font-semibold text-[#FAF9F6] leading-snug">
                    {event.venue}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Call-to-Action Buttons + Direct Contact Strip */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-col gap-2">
              <a
                href={event.whatsappPrayerGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded-md shadow-sm transition-colors text-center leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2342]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{event.whatsappPrayerGroupLabel}</span>
              </a>

              <a
                href={EVENT_PASS_DONATE_HREF}
                onClick={(e) => {
                  e.preventDefault();
                  onRegisterPasses('program', event.registerSubject);
                }}
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded-md transition-colors cursor-pointer text-center leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
              >
                <Ticket className="w-4 h-4 text-[#D8B142] shrink-0" aria-hidden="true" />
                <span>{event.registerCtaLabel}</span>
              </a>

              <button
                type="button"
                onClick={() => onSupportDonate('general', event.supportSubject)}
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#6E141D] hover:bg-[#530E15] rounded-md transition-colors cursor-pointer text-center leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
              >
                <HeartHandshake className="w-4 h-4 text-[#D8B142] shrink-0" aria-hidden="true" />
                <span>{event.supportCtaLabel}</span>
              </button>
            </div>

            {/* Direct Phone & Donate Email Links */}
            <div className="pt-2.5 border-t border-[#E6E0D3] flex flex-col gap-1.5 text-xs text-[#4B5563]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Phone className="w-3.5 h-3.5 text-[#856108] shrink-0" aria-hidden="true" />
                <span className="font-semibold text-[#0F2342]">{event.passesInfoLabel}</span>
                {event.phones.map((phone, idx) => (
                  <span key={phone} className="inline-flex items-center gap-2 tabular-nums">
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="font-medium text-[#0F2342] hover:text-[#6E141D] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors"
                    >
                      {phone}
                    </a>
                    {idx === 0 && (
                      <span aria-hidden="true" className="text-[#9CA3AF]">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Mail className="w-3.5 h-3.5 text-[#856108] shrink-0" aria-hidden="true" />
                <span className="font-semibold text-[#0F2342]">{event.donateLabel}</span>
                <a
                  href={`mailto:${event.donateEmail}`}
                  className="font-medium text-[#6E141D] hover:text-[#0F2342] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
                >
                  {event.donateEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );

  if (!isHome) {
    return (
      <div id="upcoming-event" className="scroll-mt-20 mb-14">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <p
                className={`font-semibold text-[#6E141D] mb-1 ${
                  isKannada
                    ? 'font-kannada text-xs sm:text-sm tracking-normal'
                    : 'text-xs tracking-widest uppercase'
                }`}
              >
                {event.sectionEyebrow}
              </p>
              <h2
                style={isKannada ? { fontFamily: 'var(--font-kannada)' } : undefined}
                className={`font-semibold text-[#0F2342] ${
                  isKannada
                    ? 'text-xl sm:text-2xl lg:text-3xl font-bold leading-snug'
                    : 'font-serif text-2xl sm:text-3xl'
                }`}
              >
                {event.programsHeading}
              </h2>
            </div>
            {languageToggle}
          </div>
          {cardBody}
        </Reveal>
      </div>
    );
  }

  return (
    <section
      id="upcoming-event"
      aria-label={isKannada ? 'ಮುಂದಿನ ಬೃಹತ್ ಕಾರ್ಯಕ್ರಮ' : 'Upcoming Mega Program'}
      className="scroll-mt-16 py-12 sm:py-16 bg-gradient-to-b from-[#F3F0E8] to-[#FAF9F6] border-b border-[#E6E0D3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p
                className={`font-semibold text-[#6E141D] mb-1.5 ${
                  isKannada
                    ? 'font-kannada text-xs sm:text-sm tracking-normal'
                    : 'text-xs tracking-widest uppercase'
                }`}
              >
                {event.sectionEyebrow}
              </p>
              <h2
                style={isKannada ? { fontFamily: 'var(--font-kannada)' } : undefined}
                className={`font-semibold text-[#0F2342] ${
                  isKannada
                    ? 'text-2xl sm:text-3xl font-bold leading-snug'
                    : 'font-serif text-2xl sm:text-3xl lg:text-4xl'
                }`}
              >
                {event.homeHeading}
              </h2>
            </div>
            {languageToggle}
          </div>
          {cardBody}
        </Reveal>
      </div>
    </section>
  );
}
