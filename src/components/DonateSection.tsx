import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  HeartHandshake,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { DONATION_DATA, TRUST_REGISTRY } from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import { buildDonationWhatsAppUrl, resolveAssetPath } from '../utils/trustLogic';
import { Reveal } from './Reveal';

interface DonateSectionProps {
  initialPurpose?: string;
  purposeNonce?: number;
}

export function DonateSection({ initialPurpose, purposeNonce = 0 }: DonateSectionProps) {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [qrLoaded, setQrLoaded] = useState(false);
  const qrImgRef = useRef<HTMLImageElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const validInitialPurpose =
    initialPurpose && DONATION_DATA.purposes.some((p) => p.value === initialPurpose)
      ? initialPurpose
      : DONATION_DATA.purposes[0].value;

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amountInr, setAmountInr] = useState('');
  const [purpose, setPurpose] = useState(validInitialPurpose);
  const [utrNumber, setUtrNumber] = useState('');

  useEffect(() => {
    if (initialPurpose && DONATION_DATA.purposes.some((p) => p.value === initialPurpose)) {
      setPurpose(initialPurpose);
    }
  }, [initialPurpose, purposeNonce]);

  const isEventPassSelected = purpose === DONATION_DATA.eventPassPurposeValue;

  const baseUrl =
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';
  const qrUrl = resolveAssetPath(DONATION_DATA.qrImageSrc, baseUrl);

  useEffect(() => {
    if (qrImgRef.current?.complete && qrImgRef.current.naturalWidth > 0) {
      setQrLoaded(true);
    } else {
      setQrLoaded(false);
    }
  }, [qrUrl]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyUpi = async () => {
    setCopyError(false);
    let success = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(DONATION_DATA.upiId);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success && typeof document !== 'undefined') {
      try {
        const temp = document.createElement('textarea');
        temp.value = DONATION_DATA.upiId;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        success = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } else {
      setCopyError(true);
    }
  };

  const whatsappUrl = buildDonationWhatsAppUrl(
    {
      fullName,
      phoneNumber,
      amountInr,
      purpose,
      utrNumber,
    },
    language,
    t.donate.purposeLabels[purpose] ?? purpose
  );

  return (
    <section
      id="donate"
      aria-labelledby="donate-section-heading"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF9F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-12 pb-8 border-b border-[#E6E0D3]">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
              {t.donate.eyebrow}
            </p>
            <h1
              id="donate-section-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0F2342] leading-tight mb-4"
            >
              {t.donate.heading}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5563]">
              {t.donate.subheading}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Centered Canara Bank BHIM UPI QR Card */}
          <Reveal className="lg:col-span-5">
            <article className="bg-white border border-[#C59B27]/55 rounded-xl overflow-hidden shadow-[0_18px_46px_-18px_rgba(15,35,66,0.18)]">
              <div
                aria-hidden="true"
                className="h-1.5 w-full bg-gradient-to-r from-[#0F2342] via-[#C59B27] to-[#6E141D]"
              />
              <div className="p-6 sm:p-8 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0F2342] text-[#D8B142] text-[11px] font-semibold tracking-widest uppercase mb-5">
                  <HeartHandshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.donate.bankName}</span>
                </div>

                {/* Crisp White QR Frame with Exact Aspect Ratio */}
                <div className="w-full max-w-[320px] mx-auto bg-white rounded-lg border border-[#E6E0D3] p-2.5 shadow-[0_8px_24px_-12px_rgba(15,35,66,0.14)]">
                  <img
                    ref={qrImgRef}
                    src={qrUrl}
                    alt={DONATION_DATA.qrImageAlt}
                    width={DONATION_DATA.qrWidth}
                    height={DONATION_DATA.qrHeight}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setQrLoaded(true)}
                    className={`block w-full h-auto aspect-[1131/1600] object-contain rounded-[4px] transition-opacity duration-500 ease-out ${
                      qrLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>

                {/* UPI ID & Copy Button */}
                <div className="w-full mt-6 pt-5 border-t border-[#E6E0D3] space-y-3">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#856108]">
                    {t.donate.officialUpiLabel}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                    <code className="px-3.5 py-2 rounded-md bg-[#F3F0E8] border border-[#E6E0D3] text-sm sm:text-[15px] font-semibold text-[#0F2342] tracking-wide select-all break-all">
                      {DONATION_DATA.upiId}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] ${
                        copied
                          ? 'bg-[#166534] text-white'
                          : 'bg-[#0F2342] text-[#FAF9F6] hover:bg-[#17325C]'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t.donate.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#D8B142] shrink-0" aria-hidden="true" />
                          <span>{t.donate.copyUpi}</span>
                        </>
                      )}
                    </button>
                  </div>
                  {copyError && (
                    <p role="alert" className="text-xs text-[#6E141D]">
                      {t.donate.copyError} {DONATION_DATA.upiId}
                    </p>
                  )}

                  <p className="text-sm text-[#4B5563] leading-relaxed pt-1">
                    {t.donate.scanNote}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Right Column: Payment Confirmation Helper + Official Receipt Email */}
          <Reveal delay={0.06} className="lg:col-span-7 space-y-6">
            <div
              id="payment-confirmation"
              className="scroll-mt-20 bg-white border border-[#E6E0D3] rounded-xl p-6 sm:p-8 shadow-[0_12px_34px_-16px_rgba(15,35,66,0.12)]"
            >
              <div className="pb-5 mb-6 border-b border-[#E6E0D3]">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-1.5">
                  {t.donate.helperEyebrow}
                </p>
                <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#0F2342] mb-2">
                  {t.donate.helperHeading}
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {t.donate.helperIntroBefore}
                  <strong className="font-semibold text-[#0F2342]">
                    {t.donate.helperIntroStrong}
                  </strong>
                  {t.donate.helperIntroAfter}
                </p>
              </div>

              {isEventPassSelected && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-lg bg-[#F3F0E8] border border-[#C59B27]/70 border-l-4 border-l-[#6E141D] px-4 py-3 text-sm text-[#0F2342]"
                >
                  <Calendar
                    className="w-4 h-4 text-[#6E141D] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 leading-snug">
                    <span className="font-semibold text-[#6E141D] uppercase tracking-wider text-[11px] mr-2">
                      {t.donate.selectedEventLabel}:
                    </span>
                    <span className="font-medium text-[#0F2342]">
                      {t.donate.selectedEventDetails}
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="donate-full-name"
                      className="block text-sm font-semibold text-[#0F2342]"
                    >
                      {t.donate.fullNameLabel}
                    </label>
                    <input
                      id="donate-full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.donate.fullNamePlaceholder}
                      autoComplete="name"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2937] bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/55 focus:border-[#C59B27] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="donate-phone"
                      className="block text-sm font-semibold text-[#0F2342]"
                    >
                      {t.donate.phoneLabel}
                    </label>
                    <input
                      id="donate-phone"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder={t.donate.phonePlaceholder}
                      autoComplete="tel"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2937] bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/55 focus:border-[#C59B27] transition-colors tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="donate-amount"
                      className="block text-sm font-semibold text-[#0F2342]"
                    >
                      {t.donate.amountLabel}
                    </label>
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#4B5563]"
                      >
                        ₹
                      </span>
                      <input
                        id="donate-amount"
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        value={amountInr}
                        onChange={(e) => setAmountInr(e.target.value)}
                        placeholder={t.donate.amountPlaceholder}
                        className="w-full pl-8 pr-3.5 py-2.5 text-sm text-[#1F2937] bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/55 focus:border-[#C59B27] transition-colors tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="donate-purpose"
                      className="block text-sm font-semibold text-[#0F2342]"
                    >
                      {t.donate.purposeLabel}
                    </label>
                    <select
                      id="donate-purpose"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2937] bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/55 focus:border-[#C59B27] transition-colors"
                    >
                      {DONATION_DATA.purposes.map((item) => (
                        <option key={item.value} value={item.value}>
                          {t.donate.purposeLabels[item.value] ?? item.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="donate-utr"
                    className="block text-sm font-semibold text-[#0F2342]"
                  >
                    {t.donate.utrLabel}{' '}
                    <span className="font-normal text-[#4B5563]">{t.donate.optionalTag}</span>
                  </label>
                  <input
                    id="donate-utr"
                    type="text"
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value)}
                    placeholder={t.donate.utrPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-[#1F2937] bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/55 focus:border-[#C59B27] transition-colors tabular-nums"
                  />
                </div>

                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#166534] hover:bg-[#14532D] rounded-md shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2342]"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{t.donate.confirmWhatsApp}</span>
                  </a>
                  <p className="text-xs text-[#4B5563] mt-2.5">
                    {t.donate.whatsAppHintPrefix}
                    {DONATION_DATA.whatsappNumberDisplay}
                    {t.donate.whatsAppHintSuffix}
                  </p>
                  <p className="text-xs text-[#4B5563] leading-relaxed mt-3 pt-3 border-t border-[#E6E0D3]/80">
                    {t.donate.refundNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Receipt Email Card */}
            <div className="bg-[#0F2342] text-[#FAF9F6] border border-[#C59B27]/45 rounded-xl p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(15,35,66,0.3)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#D8B142]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.donate.receiptsHeading}</span>
                </div>
                <p className="text-sm text-[#E6E0D3]/90 leading-relaxed max-w-md">
                  {t.donate.receiptsTextPrefix}
                  {TRUST_REGISTRY.registeredShortTitle}
                  {t.donate.receiptsTextSuffix}
                </p>
              </div>
              <a
                href={`mailto:${DONATION_DATA.receiptEmail}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#FAF9F6]/10 border border-[#C59B27]/50 text-sm font-semibold text-[#D8B142] hover:bg-[#C59B27] hover:text-[#0F2342] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B142]"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{DONATION_DATA.receiptEmail}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
