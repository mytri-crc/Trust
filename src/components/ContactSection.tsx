import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import {
  CONTACT_REQUEST_TYPES,
  OFFICIAL_EMAIL_DIRECTORY,
  TRUST_REGISTRY,
} from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import { KN_CONTACT_REQUEST_TYPES, KN_TRUST_INFO } from '../i18n/kannadaContent';
import {
  buildContactWhatsAppUrl,
  createSubmittedRecord,
  getDirectEmailForInquiry,
  validateInquiryForm,
  type InquiryFormValues,
  type InquiryMode,
  type SubmittedInquiry,
  type ValidationErrors,
} from '../utils/trustLogic';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  activeMode: InquiryMode;
  onModeChange: (mode: InquiryMode) => void;
  prefilledSubject?: string;
  prefillNonce?: number;
}

function buildInitialForm(requestType: InquiryMode): InquiryFormValues {
  return {
    requestType,
    fullName: '',
    contactInfo: '',
    organizationName: '',
    message: '',
  };
}

export function ContactSection({
  activeMode,
  onModeChange,
  prefilledSubject,
  prefillNonce,
}: ContactSectionProps) {
  const { t, language } = useLanguage();
  const isKn = language === 'kn';
  const [formValues, setFormValues] = useState<InquiryFormValues>(() => buildInitialForm(activeMode));
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedInquiry | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string>('');
  const [submissionHistory, setSubmissionHistory] = useState<SubmittedInquiry[]>([]);

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      requestType: activeMode,
      message:
        prefilledSubject &&
        (!prev.message.trim() || prev.message.startsWith('Inquiry regarding:'))
          ? `Inquiry regarding: ${prefilledSubject}. `
          : prev.message,
    }));
    setSubmittedRecord(null);
    setLastWhatsAppUrl('');
    setErrors({});
  }, [activeMode, prefilledSubject, prefillNonce]);

  const activeRequestOptionRaw =
    CONTACT_REQUEST_TYPES.find((item) => item.key === formValues.requestType) ??
    CONTACT_REQUEST_TYPES[0];
  const activeRequestOption = isKn
    ? {
        ...activeRequestOptionRaw,
        ...(KN_CONTACT_REQUEST_TYPES[activeRequestOptionRaw.key] ?? {}),
      }
    : activeRequestOptionRaw;
  const activeDirectEmail = getDirectEmailForInquiry(
    formValues.requestType,
    prefilledSubject
  );

  const handleFieldChange = <K extends keyof InquiryFormValues>(
    field: K,
    value: InquiryFormValues[K]
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleRequestTypeSelect = (nextType: InquiryMode) => {
    onModeChange(nextType);
    setSubmittedRecord(null);
    setLastWhatsAppUrl('');
    setErrors({});
    setFormValues((prev) => ({ ...prev, requestType: nextType }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(formValues, language);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const whatsappUrl = buildContactWhatsAppUrl(
      formValues,
      language,
      t.contact.requestTypeLabels[formValues.requestType]
    );
    const record = createSubmittedRecord(
      formValues,
      submissionHistory.length + 1,
      new Date().toLocaleDateString(isKn ? 'kn-IN' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    );

    setLastWhatsAppUrl(whatsappUrl);
    setSubmittedRecord(record);
    setSubmissionHistory((prev) => [record, ...prev]);
    setErrors({});

    // Open pre-filled WhatsApp inquiry using a standard anchor click (avoids window.open)
    if (typeof document !== 'undefined') {
      const anchor = document.createElement('a');
      anchor.href = whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setLastWhatsAppUrl('');
    setFormValues(buildInitialForm(activeMode));
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF9F6] border-t border-[#E6E0D3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
              {t.contact.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-3">
              {t.contact.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#4B5563] mb-5">
              {t.contact.subheading}
            </p>
            <div className="w-16 h-0.5 bg-[#C59B27]" aria-hidden="true" />
          </div>
        </Reveal>

        {/* Ordered Vertically: 1. Contact Form FIRST, 2. Trust Information BELOW */}
        <div className="space-y-10">
          {/* 1. Interactive "How Can We Serve You?" Request & Booking Form */}
          <Reveal delay={0.04}>
            <div className="bg-white border border-[#E6E0D3] rounded-xl p-6 sm:p-8 lg:p-10 shadow-[0_10px_32px_-14px_rgba(15,35,66,0.1)]">
              <div>
                {submittedRecord ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="py-8 px-5 sm:px-7 bg-[#FAF9F6] border border-[#E6E0D3] rounded-md space-y-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#166534] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-[#0F2342]">
                          {t.contact.readyHeading}
                        </h3>
                        <p className="text-sm text-[#4B5563] mt-1">
                          {t.contact.thankYouPrefix}
                          {submittedRecord.fullName}.{' '}
                          {t.contact.requestTypeLabels[submittedRecord.requestType] ??
                            submittedRecord.requestTypeLabel}{' '}
                          — {t.contact.preparedSuffix}
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-[#E6E0D3] text-sm">
                      <div>
                        <dt className="text-xs font-medium text-[#4B5563]">{t.contact.refNumber}</dt>
                        <dd className="font-semibold text-[#0F2342] tabular-nums mt-0.5">
                          {submittedRecord.referenceId}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#4B5563]">{t.contact.loggedDate}</dt>
                        <dd className="font-semibold text-[#0F2342] mt-0.5">
                          {submittedRecord.submittedAt}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#4B5563]">
                          {t.contact.contactProvided}
                        </dt>
                        <dd className="font-medium text-[#1F2937] mt-0.5 break-all">
                          {submittedRecord.contactInfo}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#4B5563]">{t.contact.requestType}</dt>
                        <dd className="font-medium text-[#1F2937] mt-0.5">
                          {t.contact.requestTypeLabels[submittedRecord.requestType] ??
                            submittedRecord.requestTypeLabel}
                        </dd>
                      </div>
                      {submittedRecord.organizationName && (
                        <div className="sm:col-span-2 lg:col-span-4">
                          <dt className="text-xs font-medium text-[#4B5563]">
                            {t.contact.churchInstitution}
                          </dt>
                          <dd className="font-medium text-[#1F2937] mt-0.5">
                            {submittedRecord.organizationName}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      {lastWhatsAppUrl && (
                        <a
                          href={lastWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#166534] hover:bg-[#14532D] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2342]"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t.contact.openWhatsAppBtn}</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                      >
                        {t.contact.submitAnotherBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Request Type Selection Dropdown */}
                    <div>
                      <label
                        htmlFor="contact-request-type"
                        className="block text-sm font-semibold text-[#0F2342] mb-2"
                      >
                        {t.contact.howCanWeServe}{' '}
                        <span className="text-[#9A3412]">*</span>
                      </label>
                      <select
                        id="contact-request-type"
                        name="requestType"
                        value={formValues.requestType}
                        onChange={(e) => handleRequestTypeSelect(e.target.value as InquiryMode)}
                        aria-describedby="contact-request-type-description"
                        className="w-full px-3.5 py-2.5 text-sm font-medium bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 focus:border-[#0F2342] text-[#0F2342] cursor-pointer"
                      >
                        {CONTACT_REQUEST_TYPES.map((option) => (
                          <option key={option.key} value={option.key}>
                            {t.contact.requestTypeLabels[option.key] ?? option.label}
                          </option>
                        ))}
                      </select>
                      <p
                        id="contact-request-type-description"
                        className="text-xs text-[#4B5563] mt-2 leading-relaxed"
                      >
                        {activeRequestOption.description}
                      </p>
                      <p className="text-xs text-[#0F2342] mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold">{t.contact.directDepartmentEmail}</span>
                        <a
                          href={`mailto:${activeDirectEmail}`}
                          className="inline-flex items-center gap-1 font-medium text-[#856108] hover:text-[#0F2342] underline decoration-[#C59B27]/70 underline-offset-4 transition-colors break-all"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                          <span>{activeDirectEmail}</span>
                        </a>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="block text-sm font-medium text-[#0F2342] mb-1.5"
                        >
                          {t.contact.fullNameLabel} <span className="text-[#9A3412]">*</span>
                        </label>
                        <input
                          id="contact-full-name"
                          name="fullName"
                          type="text"
                          value={formValues.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          placeholder={t.contact.fullNamePlaceholder}
                          autoComplete="name"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'error-contact-full-name' : undefined}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 focus:border-[#0F2342] text-[#1F2937]"
                        />
                        {errors.fullName && (
                          <p id="error-contact-full-name" className="text-xs text-[#9A3412] mt-1">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone-email"
                          className="block text-sm font-medium text-[#0F2342] mb-1.5"
                        >
                          {t.contact.phoneEmailLabel} <span className="text-[#9A3412]">*</span>
                        </label>
                        <input
                          id="contact-phone-email"
                          name="contactInfo"
                          type="text"
                          value={formValues.contactInfo}
                          onChange={(e) => handleFieldChange('contactInfo', e.target.value)}
                          placeholder={t.contact.phoneEmailPlaceholder}
                          aria-invalid={Boolean(errors.contactInfo)}
                          aria-describedby={
                            errors.contactInfo ? 'error-contact-phone-email' : undefined
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 focus:border-[#0F2342] text-[#1F2937]"
                        />
                        {errors.contactInfo && (
                          <p
                            id="error-contact-phone-email"
                            className="text-xs text-[#9A3412] mt-1"
                          >
                            {errors.contactInfo}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-organization"
                        className="block text-sm font-medium text-[#0F2342] mb-1.5"
                      >
                        {t.contact.orgLabel}{' '}
                        <span className="text-xs font-normal text-[#4B5563]">
                          {t.contact.optionalTag}
                        </span>
                      </label>
                      <input
                        id="contact-organization"
                        name="organizationName"
                        type="text"
                        value={formValues.organizationName}
                        onChange={(e) => handleFieldChange('organizationName', e.target.value)}
                        placeholder={t.contact.orgPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 focus:border-[#0F2342] text-[#1F2937]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#0F2342] mb-1.5"
                      >
                        {t.contact.messageLabel} <span className="text-[#9A3412]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formValues.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder={activeRequestOption.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-contact-message' : undefined}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CEBE] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/50 focus:border-[#0F2342] text-[#1F2937]"
                      />
                      {errors.message && (
                        <p id="error-contact-message" className="text-xs text-[#9A3412] mt-1">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded-md shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2342]"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.contact.sendMessageBtn}</span>
                      </button>
                      <span className="text-xs text-[#4B5563]">
                        {t.contact.whatsAppNote}
                      </span>
                    </div>
                  </form>
                )}
              </div>

              {submissionHistory.length > 0 && (
                <div className="mt-6 pt-4 border-t border-[#E6E0D3]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2">
                    {t.contact.recentRequestsHeading}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1F2937]">
                    {submissionHistory.slice(0, 3).map((item) => (
                      <li
                        key={item.referenceId}
                        className="flex flex-wrap items-center justify-between gap-2"
                      >
                        <span className="font-semibold text-[#0F2342] tabular-nums">
                          {item.referenceId}
                        </span>
                        <span className="text-[#4B5563] truncate max-w-sm">
                          {item.subjectSummary}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Reveal>

          {/* 2. Trust Information & Contact Details (Moved BELOW Contact Form) */}
          <Reveal delay={0.08}>
            <div className="bg-white border border-[#E6E0D3] rounded-xl p-6 sm:p-8 lg:p-10 shadow-[0_8px_28px_-12px_rgba(15,35,66,0.08)]">
              <div className="mb-6 pb-5 border-b border-[#E6E0D3]">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                  {t.contact.trustInfoHeading}
                </h3>
                <p className="text-sm text-[#4B5563] mt-1">
                  {t.brand.fullName}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Office Contact Details */}
                <dl className="lg:col-span-5 space-y-4 text-sm text-[#1F2937]">
                  <div className="flex items-start gap-3 pb-3 border-b border-[#E6E0D3]/80">
                    <ShieldCheck className="w-4 h-4 text-[#C59B27] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F2342]">
                        {t.contact.registeredTitleLabel}
                      </dt>
                      <dd className="text-[#4B5563] mt-0.5 leading-relaxed">
                        {TRUST_REGISTRY.registeredShortTitle}
                      </dd>
                    </div>
                  </div>

                  {TRUST_REGISTRY.registrationNumber && (
                    <div className="flex items-start gap-3 pb-3 border-b border-[#E6E0D3]/80">
                      <ShieldCheck className="w-4 h-4 text-[#0F2342] mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-[#0F2342]">
                          {t.contact.registrationNoLabel}
                        </dt>
                        <dd className="text-[#4B5563] tabular-nums mt-0.5 leading-relaxed">
                          {TRUST_REGISTRY.registrationNumber}
                        </dd>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3 pb-3 border-b border-[#E6E0D3]/80">
                    <MapPin className="w-4 h-4 text-[#0F2342] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F2342]">
                        {t.contact.officeAddressLabel}
                      </dt>
                      <dd className="text-[#4B5563] mt-0.5 leading-relaxed">
                        {isKn ? KN_TRUST_INFO.officialAddress : TRUST_REGISTRY.officialAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pb-3 border-b border-[#E6E0D3]/80">
                    <Mail className="w-4 h-4 text-[#0F2342] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F2342]">
                        {t.contact.officialEmailLabel}
                      </dt>
                      <dd className="text-[#4B5563] mt-0.5">
                        <a
                          href={`mailto:${TRUST_REGISTRY.email}`}
                          className="hover:text-[#0F2342] underline decoration-[#C59B27]/60 underline-offset-4"
                        >
                          {TRUST_REGISTRY.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#0F2342] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F2342]">
                        {t.contact.contactNumbersLabel}
                      </dt>
                      <dd className="text-[#4B5563] tabular-nums mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <a
                          href={`tel:${TRUST_REGISTRY.secondaryPhone.replace(/\s+/g, '')}`}
                          className="hover:text-[#0F2342] underline decoration-[#C59B27]/60 underline-offset-4"
                        >
                          {TRUST_REGISTRY.secondaryPhone}
                        </a>
                        <span aria-hidden="true" className="text-[#9CA3AF]">/</span>
                        <a
                          href={`tel:${TRUST_REGISTRY.phone.replace(/\s+/g, '')}`}
                          className="hover:text-[#0F2342] underline decoration-[#C59B27]/60 underline-offset-4"
                        >
                          {TRUST_REGISTRY.phone}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Departmental Emails & Social Channels */}
                <div className="lg:col-span-7 space-y-6 lg:pl-8 lg:border-l lg:border-[#E6E0D3]">
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold tracking-wider uppercase text-[#856108]">
                      {t.contact.departmentEmailsHeading}
                    </h4>
                    <dl className="space-y-2.5 text-xs sm:text-sm">
                      {OFFICIAL_EMAIL_DIRECTORY.map((entry) => (
                        <div
                          key={entry.key}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-3 pb-2 border-b border-[#E6E0D3]/60 last:border-b-0 last:pb-0"
                        >
                          <dt className="font-medium text-[#0F2342] shrink-0">
                            {isKn
                              ? KN_TRUST_INFO.departmentLabels[entry.key] ?? entry.department
                              : entry.department}
                          </dt>
                          <dd className="min-w-0">
                            <a
                              href={`mailto:${entry.email}`}
                              className="inline-flex items-center gap-1.5 text-[#4B5563] hover:text-[#0F2342] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors break-all"
                            >
                              <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                              <span>{entry.email}</span>
                            </a>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="pt-5 border-t border-[#E6E0D3] space-y-3">
                    <h4 className="text-xs font-semibold tracking-wider uppercase text-[#856108]">
                      {t.contact.socialChannelsHeading}
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      {TRUST_REGISTRY.socialChannels.map((channel) => (
                        <li key={channel.id} className="flex items-start gap-3">
                          {channel.id === 'youtube' ? (
                            <Youtube
                              className="w-4 h-4 text-[#0F2342] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <MessageCircle
                              className="w-4 h-4 text-[#0F2342] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <span className="font-semibold text-[#0F2342] block">
                              {isKn
                                ? KN_TRUST_INFO.socialChannels[channel.id]?.label ?? channel.label
                                : channel.label}
                            </span>
                            <a
                              href={channel.href}
                              target={channel.href.startsWith('http') ? '_blank' : undefined}
                              rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="text-xs sm:text-sm text-[#4B5563] hover:text-[#0F2342] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors"
                            >
                              {isKn
                                ? KN_TRUST_INFO.socialChannels[channel.id]?.handle ?? channel.handle
                                : channel.handle}
                            </a>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E6E0D3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4B5563]">
                <div className="flex items-center gap-2 text-[#0F2342] font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0" aria-hidden="true" />
                  <span>{t.brand.registrationLabel}</span>
                </div>
                <p className="font-medium text-[#0F2342]">
                  {isKn ? KN_TRUST_INFO.officeHours : TRUST_REGISTRY.officeHours}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
