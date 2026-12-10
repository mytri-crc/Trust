import {
  CONTACT_REQUEST_TYPES,
  type ContactRequestTypeKey,
  type MinistryPillarKey,
  type MinistryProgram,
  type TimelineMilestone,
} from '../data/trustContent';

export type InquiryMode = ContactRequestTypeKey;

export type PageRoute =
  | 'home'
  | 'legacy'
  | 'leadership'
  | 'vision-mission'
  | 'counselling'
  | 'contact';

export const PAGE_ROUTES: readonly PageRoute[] = [
  'home',
  'legacy',
  'leadership',
  'vision-mission',
  'counselling',
  'contact',
];

export function resolveRouteFromHash(hash: string): { page: PageRoute; anchorId?: string } {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalized === 'media-archive') {
    return { page: 'legacy', anchorId: 'media-archive' };
  }
  if (normalized === 'gallery') {
    return { page: 'legacy', anchorId: 'gallery' };
  }
  if (normalized === 'partnership') {
    return { page: 'vision-mission', anchorId: 'partnership' };
  }
  if (
    normalized === 'legacy' ||
    normalized === 'leadership' ||
    normalized === 'vision-mission' ||
    normalized === 'counselling' ||
    normalized === 'contact'
  ) {
    return { page: normalized };
  }
  return { page: 'home' };
}

export interface InquiryFormValues {
  requestType: InquiryMode;
  fullName: string;
  contactInfo: string;
  organizationName: string;
  message: string;
}

export interface ValidationErrors {
  fullName?: string;
  contactInfo?: string;
  message?: string;
}

export interface SubmittedInquiry {
  referenceId: string;
  submittedAt: string;
  requestType: InquiryMode;
  requestTypeLabel: string;
  fullName: string;
  contactInfo: string;
  organizationName?: string;
  subjectSummary: string;
}

export function filterProgramsByPillar(
  programs: MinistryProgram[],
  activePillar: MinistryPillarKey
): MinistryProgram[] {
  if (activePillar === 'all') {
    return programs;
  }
  return programs.filter((program) => program.pillar === activePillar);
}

export function getMilestoneById(
  milestones: TimelineMilestone[],
  selectedId: string
): TimelineMilestone {
  const found = milestones.find((item) => item.id === selectedId);
  return found ?? milestones[0];
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!trimmed || /[a-zA-Z]/.test(trimmed)) {
    return false;
  }
  const digitsOnly = trimmed.replace(/[\s\-().+]/g, '');
  return /^\d{7,15}$/.test(digitsOnly);
}

export function isValidContactInfo(value: string): boolean {
  return isValidEmail(value) || isValidPhone(value);
}

export function getRequestTypeLabel(requestType: InquiryMode): string {
  const matched = CONTACT_REQUEST_TYPES.find((item) => item.key === requestType);
  return matched ? matched.label : CONTACT_REQUEST_TYPES[0].label;
}

export function validateInquiryForm(values: InquiryFormValues): ValidationErrors {
  const errors: ValidationErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidContactInfo(values.contactInfo)) {
    errors.contactInfo = 'Please enter a valid phone number or email address.';
  }

  if (values.message.trim().length < 12) {
    if (values.requestType === 'counselling') {
      errors.message =
        'Please share a brief overview of how our counselling team may support you (at least 12 characters).';
    } else if (values.requestType === 'program') {
      errors.message =
        'Please share brief event details, location, or tentative dates (at least 12 characters).';
    } else if (values.requestType === 'volunteer') {
      errors.message =
        'Please share your area of gifting or how you would like to serve (at least 12 characters).';
    } else if (values.requestType === 'partnership') {
      errors.message =
        'Please share your church details and partnership interest (at least 12 characters).';
    } else {
      errors.message =
        'Please enter your inquiry or support message (at least 12 characters).';
    }
  }

  return errors;
}

export function buildInquiryReference(requestType: InquiryMode, sequenceNumber: number): string {
  const prefix =
    requestType === 'program'
      ? 'MCT-PRG'
      : requestType === 'counselling'
        ? 'MCT-CNS'
        : requestType === 'volunteer'
          ? 'MCT-VOL'
          : requestType === 'partnership'
            ? 'MCT-PRT'
            : 'MCT-GEN';
  const padded = String(Math.max(1, sequenceNumber)).padStart(4, '0');
  return `${prefix}-${padded}`;
}

export function createSubmittedRecord(
  values: InquiryFormValues,
  sequenceNumber: number,
  timestampIso: string
): SubmittedInquiry {
  const requestTypeLabel = getRequestTypeLabel(values.requestType);
  const orgTrimmed = values.organizationName.trim();
  const subjectSummary = orgTrimmed
    ? `${requestTypeLabel} (${orgTrimmed})`
    : requestTypeLabel;

  return {
    referenceId: buildInquiryReference(values.requestType, sequenceNumber),
    submittedAt: timestampIso,
    requestType: values.requestType,
    requestTypeLabel,
    fullName: values.fullName.trim(),
    contactInfo: values.contactInfo.trim(),
    organizationName: orgTrimmed || undefined,
    subjectSummary,
  };
}

export function resolveAssetPath(src: string | undefined, baseUrl: string = '/'): string {
  const trimmed = src?.trim() ?? '';
  if (!trimmed) {
    return '';
  }

  // Leave full URLs, protocol-relative URLs, data URIs, and blob URIs untouched.
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(trimmed)) {
    return trimmed;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  if (normalizedBase !== '/' && normalizedBase !== './' && trimmed.startsWith(normalizedBase)) {
    return trimmed;
  }

  const cleanPath = trimmed.replace(/^(?:\.\/|\/)+/, '');
  return `${normalizedBase}${cleanPath}`;
}
