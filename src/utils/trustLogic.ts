import {
  CONTACT_REQUEST_TYPES,
  OFFICIAL_DOMAIN_EMAILS,
  type ContactRequestTypeKey,
  type MinistryGallerySlot,
  type MinistryPillarKey,
  type MinistryProgram,
  type TimelineMilestone,
  type UploadedGalleryPhoto,
} from '../data/trustContent';

export type InquiryMode = ContactRequestTypeKey;

export type PageRoute =
  | 'home'
  | 'legacy'
  | 'leadership'
  | 'vision-mission'
  | 'counselling'
  | 'donate'
  | 'contact';

export const PAGE_ROUTES: readonly PageRoute[] = [
  'home',
  'legacy',
  'leadership',
  'vision-mission',
  'counselling',
  'donate',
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
  if (normalized === 'videos' || normalized === 'youtube') {
    return { page: 'legacy', anchorId: 'videos' };
  }
  if (normalized === 'partnership') {
    return { page: 'vision-mission', anchorId: 'partnership' };
  }
  if (normalized === 'upcoming-event' || normalized === 'next-program') {
    return { page: 'home', anchorId: 'upcoming-event' };
  }
  if (normalized === 'events' || normalized === 'programs') {
    return { page: 'vision-mission', anchorId: 'upcoming-event' };
  }
  if (normalized === 'donate' || normalized === 'donation' || normalized === 'support') {
    return { page: 'donate' };
  }
  if (
    normalized === 'legacy' ||
    normalized === 'leadership' ||
    normalized === 'vision-mission' ||
    normalized === 'counselling' ||
    normalized === 'donate' ||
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

export function getDirectEmailForInquiry(
  requestType: InquiryMode,
  prefilledSubject?: string
): string {
  const subject = (prefilledSubject ?? '').toLowerCase();
  if (requestType === 'general' && subject) {
    if (/audio\s*book|authors\s*&\s*researchers|kannada\s*audio/.test(subject)) {
      return OFFICIAL_DOMAIN_EMAILS.audiobooks.email;
    }
    if (/media|broadcast|archive|rabbi|drama|sound\s*&\s*light/.test(subject)) {
      return OFFICIAL_DOMAIN_EMAILS.media.email;
    }
    if (/donat|financial\s*support|stewardship/.test(subject)) {
      return OFFICIAL_DOMAIN_EMAILS.donate.email;
    }
    if (/office|governance|trustee|leadership/.test(subject)) {
      return OFFICIAL_DOMAIN_EMAILS.office.email;
    }
  }

  const matched = CONTACT_REQUEST_TYPES.find((item) => item.key === requestType);
  return matched ? matched.directEmail : OFFICIAL_DOMAIN_EMAILS.info.email;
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

export interface GalleryDisplayItem {
  id: string;
  slotNumber: string;
  category: string;
  title: string;
  caption: string;
  aspectHint: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: 'center' | 'top';
  objectFit: 'cover' | 'contain';
}

export interface GalleryCategoryFilter {
  category: string;
  label: string;
  count: number;
}

export function getGalleryDisplayItems(
  slots: readonly MinistryGallerySlot[],
  uploadedPhotos: readonly UploadedGalleryPhoto[]
): GalleryDisplayItem[] {
  const verifiedUploads = uploadedPhotos.filter(
    (photo) => photo.verified && photo.imageSrc.trim().length > 0
  );

  if (verifiedUploads.length > 0) {
    const seenSources = new Set<string>();
    const deduped: GalleryDisplayItem[] = [];

    for (const photo of verifiedUploads) {
      const normalizedSrc = photo.imageSrc.trim();
      const dedupeKey = normalizedSrc.toLowerCase();
      if (seenSources.has(dedupeKey)) {
        continue;
      }
      seenSources.add(dedupeKey);

      deduped.push({
        id: photo.id,
        slotNumber: String(deduped.length + 1).padStart(2, '0'),
        category: photo.category,
        title: photo.title,
        caption: photo.caption?.trim() ?? '',
        aspectHint: 'Original Trust Photograph',
        imageSrc: normalizedSrc,
        imageAlt: photo.imageAlt.trim() || photo.title,
        objectPosition: photo.objectPosition ?? 'center',
        objectFit: photo.objectFit ?? 'cover',
      });
    }

    return deduped;
  }

  return slots.map((slot) => ({
    id: slot.id,
    slotNumber: slot.slotNumber,
    category: slot.category,
    title: slot.title,
    caption: slot.description,
    aspectHint: slot.aspectHint,
    imageSrc: slot.imageSrc.trim(),
    imageAlt: slot.imageAlt,
    objectPosition: slot.objectPosition ?? 'center',
    objectFit: 'cover',
  }));
}

export function getGalleryCategoryFilters(
  items: readonly GalleryDisplayItem[]
): GalleryCategoryFilter[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }

  const categories = Array.from(counts.entries()).map(([category, count]) => ({
    category,
    label: category,
    count,
  }));

  return [
    {
      category: 'All',
      label: 'All Photos',
      count: items.length,
    },
    ...categories,
  ];
}

export function filterGalleryItemsByCategory(
  items: readonly GalleryDisplayItem[],
  selectedCategory: string
): GalleryDisplayItem[] {
  if (!selectedCategory || selectedCategory === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === selectedCategory);
}

export interface DonationConfirmationInput {
  fullName: string;
  phoneNumber: string;
  amountInr: string;
  purpose: string;
  utrNumber?: string;
}

export const DONATION_WHATSAPP_NUMBER = '919180149293';

export function buildDonationWhatsAppUrl(input: DonationConfirmationInput): string {
  const name = input.fullName.trim() || 'Not provided';
  const phone = input.phoneNumber.trim() || 'Not provided';
  const amountRaw = input.amountInr.trim();
  const amount = amountRaw ? `₹${amountRaw.replace(/^₹\s*/, '')}` : 'Not provided';
  const purpose = input.purpose.trim() || 'General Donation';
  const utr = input.utrNumber?.trim() ?? '';

  const lines = [
    'Hello Mytri Creations Trust,',
    'I have completed a UPI donation and would like to share my payment confirmation.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Amount: ${amount}`,
    `Purpose: ${purpose}`,
  ];

  if (utr) {
    lines.push(`UPI Transaction ID / UTR: ${utr}`);
  }

  lines.push('', 'I am attaching my payment confirmation screenshot here. Please acknowledge and share the receipt. Thank you!');

  return `https://wa.me/${DONATION_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildContactWhatsAppUrl(values: InquiryFormValues): string {
  const requestTypeLabel = getRequestTypeLabel(values.requestType);
  const fullName = values.fullName.trim();
  const contactInfo = values.contactInfo.trim();
  const organization = values.organizationName.trim();
  const message = values.message.trim();

  const lines = [
    'Hello Mytri Creations Trust,',
    'I would like to submit an inquiry through your website.',
    '',
    `Request Type: ${requestTypeLabel}`,
    `Full Name: ${fullName}`,
    `Phone / Email: ${contactInfo}`,
  ];

  if (organization) {
    lines.push(`Church / Institution: ${organization}`);
  }

  lines.push(`Message: ${message}`);

  return `https://wa.me/${DONATION_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
