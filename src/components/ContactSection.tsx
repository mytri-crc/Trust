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
import {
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
  const [formValues, setFormValues] = useState<InquiryFormValues>(() => buildInitialForm(activeMode));
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedInquiry | null>(null);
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
    setErrors({});
  }, [activeMode, prefilledSubject, prefillNonce]);

  const activeRequestOption =
    CONTACT_REQUEST_TYPES.find((item) => item.key === formValues.requestType) ??
    CONTACT_REQUEST_TYPES[0];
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
    setErrors({});
    setFormValues((prev) => ({ ...prev, requestType: nextType }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const record = createSubmittedRecord(
      formValues,
      submissionHistory.length + 1,
      new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    );

    setSubmittedRecord(record);
    setSubmissionHistory((prev) => [record, ...prev]);
    setErrors({});
  };

  const handleReset = () => {
    setSubmittedRecord(null);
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
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#856108] mb-3">
            Contact &amp; Ministry Booking
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342] mb-3">
            Contact Us
          </h2>
          <p className="text-base sm:text-lg text-[#4B5563] mb-5">
            Invite our team for a Sound &amp; Light or Drama program, schedule confidential
            counselling, or contact the Trust office regarding general support.
          </p>
          <div className="w-16 h-0.5 bg-[#C59B27]" aria-hidden="true" />
        </div>
        </Reveal>

        {/* 2-Column Layout */}
        <Reveal delay={0.06}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Trust Information & Contact Details */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E6E0D3] rounded-lg p-6 sm:p-8 h-full flex flex-col justify-between gap-8 shadow-[0_8px_28px_-12px_rgba(15,35,66,0.08)]">
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F2342]">
                    Trust Information
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-1">
                    {TRUST_REGISTRY.fullName}
                  </p>
                </div>

                <dl className="space-y-4 text-sm text-[#1F2937] pt-4 border-t border-[#E6E0D3]">
                  <div className="flex items-start gap-3 pb-3 border-b border-[#E6E0D3]/80">
                    <ShieldCheck className="w-4 h-4 text-[#C59B27] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F2342]">Registered Title</dt>
                      <dd className="text-[#4B5563] mt-0.5 leading-relaxed">
                        {TRUST_REGISTRY.registeredShortTitle}
                      </dd>
                    </div>
                  </div>

                  {TRUST_REGISTRY.registrationNumber && (
                    <div className="flex items-start gap-3 pb-3 border-b border-[#E6E0D3]/80">
                      <ShieldCheck className="w-4 h-4 text-[#0F2342] mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-[#0F2342]">Trust Registration No.</dt>
                        <dd className="text-[#4B5563] tabular-nums mt-0.5 leading-relaxed">
                          {TRUST_REGISTRY.registrationNumber}
                        </dd>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3 pb-3 border-b border-[#E6E0D3]/80">
                    <MapPin className="w-4 h-4 text-[#0F2342] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F2342]">Office Address</dt>
                      <dd className="text-[#4B5563] mt-0.5 leading-relaxed">
                        {TRUST_REGISTRY.officialAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pb-3 border-b border-[#E6E0D3]/80">
                    <Mail className="w-4 h-4 text-[#0F2342] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F2342]">Official Email</dt>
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
                      <dt className="font-semibold text-[#0F2342]">Contact Numbers</dt>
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

                {/* Departmental Email Directory */}
                <div className="pt-5 border-t border-[#E6E0D3] space-y-3">
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-[#856108]">
                    Official Department Emails
                  </h4>
                  <dl className="space-y-2.5 text-xs sm:text-sm">
                    {OFFICIAL_EMAIL_DIRECTORY.map((entry) => (
                      <div
                        key={entry.key}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-3 pb-2 border-b border-[#E6E0D3]/60 last:border-b-0 last:pb-0"
                      >
                        <dt className="font-medium text-[#0F2342] shrink-0">
                          {entry.department}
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

                {/* Social & YouTube Links */}
                <div className="pt-5 border-t border-[#E6E0D3] space-y-3">
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-[#856108]">
                    Media &amp; Social Channels
                  </h4>
                  <ul className="space-y-2.5 text-sm">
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
                            {channel.label}
                          </span>
                          <a
                            href={channel.href}
                            target={channel.href.startsWith('http') ? '_blank' : undefined}
                            rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-xs sm:text-sm text-[#4B5563] hover:text-[#0F2342] underline decoration-[#C59B27]/60 underline-offset-4 transition-colors"
                          >
                            {channel.handle}
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E6E0D3] space-y-1.5 text-xs text-[#4B5563]">
                <div className="flex items-center gap-2 text-[#0F2342] font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0" aria-hidden="true" />
                  <span>{TRUST_REGISTRY.registrationLabel}</span>
                </div>
                <p className="font-medium text-[#0F2342]">{TRUST_REGISTRY.officeHours}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Request & Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E6E0D3] rounded-lg p-6 sm:p-8 h-full flex flex-col justify-between shadow-[0_8px_28px_-12px_rgba(15,35,66,0.08)]">
              <div>
                {submittedRecord ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="py-8 px-5 sm:px-7 bg-[#FAF9F6] border border-[#E6E0D3] rounded-md space-y-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#0F2342] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-[#0F2342]">
                          Request Received by the Trust Office
                        </h3>
                        <p className="text-sm text-[#4B5563] mt-1">
                          Thank you, {submittedRecord.fullName}. Your{' '}
                          {submittedRecord.requestType === 'counselling'
                            ? 'confidential counselling request'
                            : submittedRecord.requestType === 'program'
                              ? 'program invitation'
                              : submittedRecord.requestType === 'volunteer'
                                ? 'Volunteer / Join Us request'
                                : submittedRecord.requestType === 'partnership'
                                  ? 'church partnership inquiry'
                                  : 'general inquiry'}{' '}
                          has been recorded for follow-up by our team.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E6E0D3] text-sm">
                      <div>
                        <dt className="text-xs font-medium text-[#4B5563]">Reference Number</dt>
                        <dd className="font-semibold text-[#0F2342] tabular-nums mt-0.5">
                          {submittedRecord.referenceId}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#4B5563]">Logged Date</dt>
                        <dd className="font-semibold text-[#0F2342] mt-0.5">
                          {submittedRecord.submittedAt}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#4B5563]">Contact Provided</dt>
                        <dd className="font-medium text-[#1F2937] mt-0.5">
                          {submittedRecord.contactInfo}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-[#4B5563]">Request Type</dt>
                        <dd className="font-medium text-[#1F2937] mt-0.5">
                          {submittedRecord.requestTypeLabel}
                        </dd>
                      </div>
                      {submittedRecord.organizationName && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs font-medium text-[#4B5563]">
                            Church / Institution
                          </dt>
                          <dd className="font-medium text-[#1F2937] mt-0.5">
                            {submittedRecord.organizationName}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                      >
                        Submit Another Request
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
                        How Can We Serve You? / Request Type{' '}
                        <span className="text-[#9A3412]">*</span>
                      </label>
                      <select
                        id="contact-request-type"
                        name="requestType"
                        value={formValues.requestType}
                        onChange={(e) => handleRequestTypeSelect(e.target.value as InquiryMode)}
                        aria-describedby="contact-request-type-description"
                        className="w-full px-3.5 py-2.5 text-sm font-medium bg-[#FAF9F6] border border-[#D6CEBE] rounded focus:outline-none focus:border-[#0F2342] text-[#0F2342] cursor-pointer"
                      >
                        {CONTACT_REQUEST_TYPES.map((option) => (
                          <option key={option.key} value={option.key}>
                            {option.label}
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
                        <span className="font-semibold">Direct Department Email:</span>
                        <a
                          href={`mailto:${activeDirectEmail}`}
                          className="inline-flex items-center gap-1 font-medium text-[#856108] hover:text-[#0F2342] underline decoration-[#C59B27]/70 underline-offset-4 transition-colors break-all"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#C59B27] shrink-0" aria-hidden="true" />
                          <span>{activeDirectEmail}</span>
                        </a>
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="block text-sm font-medium text-[#0F2342] mb-1.5"
                        >
                          Full Name <span className="text-[#9A3412]">*</span>
                        </label>
                        <input
                          id="contact-full-name"
                          name="fullName"
                          type="text"
                          value={formValues.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          placeholder="e.g. Samuel Thomas"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'error-contact-full-name' : undefined}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CEBE] rounded focus:outline-none focus:border-[#0F2342] text-[#1F2937]"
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
                          Phone / Email <span className="text-[#9A3412]">*</span>
                        </label>
                        <input
                          id="contact-phone-email"
                          name="contactInfo"
                          type="text"
                          value={formValues.contactInfo}
                          onChange={(e) => handleFieldChange('contactInfo', e.target.value)}
                          placeholder="+91 98450 00000 or name@example.org"
                          aria-invalid={Boolean(errors.contactInfo)}
                          aria-describedby={
                            errors.contactInfo ? 'error-contact-phone-email' : undefined
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CEBE] rounded focus:outline-none focus:border-[#0F2342] text-[#1F2937]"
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
                        Church or Institution Name{' '}
                        <span className="text-xs font-normal text-[#4B5563]">(optional)</span>
                      </label>
                      <input
                        id="contact-organization"
                        name="organizationName"
                        type="text"
                        value={formValues.organizationName}
                        onChange={(e) => handleFieldChange('organizationName', e.target.value)}
                        placeholder="e.g. St. John’s Parish or College Fellowship"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CEBE] rounded focus:outline-none focus:border-[#0F2342] text-[#1F2937]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#0F2342] mb-1.5"
                      >
                        Message <span className="text-[#9A3412]">*</span>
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
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6CEBE] rounded focus:outline-none focus:border-[#0F2342] text-[#1F2937]"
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
                        className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-[#0F2342] bg-[#C59B27] hover:bg-[#D8B142] rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2342]"
                      >
                        Send a Message
                      </button>
                      <span className="text-xs text-[#4B5563]">
                        Handled confidentially by the Trust Office
                      </span>
                    </div>
                  </form>
                )}
              </div>

              {submissionHistory.length > 0 && (
                <div className="mt-6 pt-4 border-t border-[#E6E0D3]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2">
                    Recent Requests Logged This Session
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
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
