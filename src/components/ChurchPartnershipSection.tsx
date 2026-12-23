import { ArrowRight, Church, HeartHandshake, Mail, Mic, PenTool, Theater } from 'lucide-react';
import {
  CHURCH_PARTNERSHIP_JOIN_DATA,
  OFFICIAL_DOMAIN_EMAILS,
  type JoinMinistryRoleCard,
} from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import { KN_CHURCH_PARTNERSHIP } from '../i18n/kannadaContent';
import type { InquiryMode } from '../utils/trustLogic';
import { Reveal } from './Reveal';

interface ChurchPartnershipSectionProps {
  onJoinMission: (mode: InquiryMode, prefillSubject?: string) => void;
}

function renderRoleIcon(id: JoinMinistryRoleCard['id']) {
  switch (id) {
    case 'writers':
      return <PenTool className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'actors':
      return <Theater className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'voice':
      return <Mic className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
    case 'counsellors':
      return <HeartHandshake className="w-5 h-5 text-[#0F2342]" aria-hidden="true" />;
  }
}

export function ChurchPartnershipSection({ onJoinMission }: ChurchPartnershipSectionProps) {
  const { language } = useLanguage();
  const isKn = language === 'kn';
  const roles = isKn
    ? CHURCH_PARTNERSHIP_JOIN_DATA.roles.map((r) => ({
        ...r,
        ...(KN_CHURCH_PARTNERSHIP.roles[r.id] ?? {}),
      }))
    : CHURCH_PARTNERSHIP_JOIN_DATA.roles;

  return (
    <section
      id="partnership"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#F3F0E8] border-t border-[#E6E0D3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Church Partnership Note */}
        <Reveal>
          <div className="bg-white border border-[#E6E0D3] rounded-lg p-6 sm:p-10 mb-14 shadow-[0_8px_26px_-12px_rgba(15,35,66,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#856108]">
                  <Church className="w-4 h-4 text-[#C59B27]" aria-hidden="true" />
                  <span>
                    {isKn ? KN_CHURCH_PARTNERSHIP.eyebrow : CHURCH_PARTNERSHIP_JOIN_DATA.eyebrow}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                  {isKn ? KN_CHURCH_PARTNERSHIP.heading : CHURCH_PARTNERSHIP_JOIN_DATA.heading}
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#1F2937]">
                  {isKn
                    ? KN_CHURCH_PARTNERSHIP.churchPartnershipNote
                    : CHURCH_PARTNERSHIP_JOIN_DATA.churchPartnershipNote}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#4B5563]">
                  {isKn
                    ? KN_CHURCH_PARTNERSHIP.supporterPartnershipNote
                    : CHURCH_PARTNERSHIP_JOIN_DATA.supporterPartnershipNote}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onJoinMission('partnership', 'Church Partnership & Cooperation')
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F2342] border border-[#0F2342] hover:bg-[#0F2342] hover:text-[#FAF9F6] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                >
                  <span>
                    {isKn
                      ? KN_CHURCH_PARTNERSHIP.churchInquiryCta
                      : 'Church Partnership Inquiry'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={`mailto:${OFFICIAL_DOMAIN_EMAILS.donate.email}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/70 underline-offset-4 transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                  <span>
                    {isKn ? KN_CHURCH_PARTNERSHIP.donationsSupportLabel : 'Donations & Support:'}{' '}
                    {OFFICIAL_DOMAIN_EMAILS.donate.email}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* We Invite You to Join Us! 4-Card Grid */}
        <Reveal delay={0.06}>
          <div>
            <div className="max-w-2xl mb-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342] mb-2">
                {isKn
                  ? KN_CHURCH_PARTNERSHIP.inviteHeading
                  : CHURCH_PARTNERSHIP_JOIN_DATA.inviteHeading}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563]">
                {isKn
                  ? KN_CHURCH_PARTNERSHIP.inviteSubtitle
                  : 'Believers gifted in Christian writing, drama, audio reading, or pastoral care are warmly invited to serve alongside the Trust.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 items-stretch">
              {roles.map((role, index) => (
                <article
                  key={role.id}
                  className="bg-white border border-[#E6E0D3] rounded-lg p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-12px_rgba(15,35,66,0.08)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-11 h-11 rounded border border-[#E6E0D3] bg-[#F3F0E8] flex items-center justify-center shrink-0">
                        {renderRoleIcon(role.id)}
                      </span>
                      <span className="text-xs font-semibold text-[#856108] tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#0F2342]">
                        {role.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#4B5563]">{role.description}</p>
                    </div>
                  </div>

                  {role.actionHint && (
                    <div className="pt-3 border-t border-[#E6E0D3] space-y-1.5">
                      <a
                        href="tel:+919611128551"
                        className="block text-xs font-semibold text-[#0F2342] hover:text-[#856108] underline decoration-[#C59B27]/60 underline-offset-4 tabular-nums"
                      >
                        {role.actionHint}
                      </a>
                      {role.id === 'voice' && (
                        <a
                          href={`mailto:${OFFICIAL_DOMAIN_EMAILS.audiobooks.email}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#856108] hover:text-[#0F2342] underline decoration-[#C59B27]/60 underline-offset-4 break-all"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                          <span>{OFFICIAL_DOMAIN_EMAILS.audiobooks.email}</span>
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Highlighted Quote + Join Our Mission CTA */}
            <div className="bg-[#0F2342] text-[#FAF9F6] border border-[#17325C] rounded-md p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#D8B142]">
                “
                {isKn
                  ? KN_CHURCH_PARTNERSHIP.highlightedQuote
                  : CHURCH_PARTNERSHIP_JOIN_DATA.highlightedQuote}
                ”
              </blockquote>

              <button
                type="button"
                onClick={() => onJoinMission('volunteer', 'Volunteer / Join Our Mission')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
              >
                <span>{isKn ? KN_CHURCH_PARTNERSHIP.joinMissionCta : 'Join Our Mission'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
