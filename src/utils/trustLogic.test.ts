import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  MINISTRY_PROGRAMS,
  LEGACY_INTRO,
  LEGACY_MILESTONES,
  MEDIA_ARCHIVE_PILLARS,
  MEDIA_CENTRE_SECTIONS,
  MINISTRY_GALLERY_SLOTS,
  VERIFIED_UPLOADED_PHOTOS,
  TRUST_REGISTRY,
  HERO_MEDIA,
  HOME_WELCOME_CONTENT,
  EXECUTIVE_OFFICE_BEARERS,
  BOARD_OF_TRUSTEES,
  OFFICIAL_OBJECTIVES,
  AUTHORS_RESEARCHERS_INVITATION,
  SIGNATURE_MEGA_EVENT,
  RELIGIOUS_AUDIO_LITERATURE,
  COUNSELLING_SECTION_DATA,
  CHURCH_PARTNERSHIP_JOIN_DATA,
  CONTACT_REQUEST_TYPES,
  OFFICIAL_DOMAIN_EMAILS,
  OFFICIAL_EMAIL_DIRECTORY,
  THREE_CORE_MINISTRY_WINGS,
  DONATION_DATA,
  UPCOMING_MEGA_EVENT,
  UPCOMING_MEGA_EVENT_KN,
} from '../data/trustContent';
import {
  filterProgramsByPillar,
  getMilestoneById,
  getGalleryDisplayItems,
  getDirectEmailForInquiry,
  isValidEmail,
  isValidPhone,
  isValidContactInfo,
  validateInquiryForm,
  buildInquiryReference,
  createSubmittedRecord,
  resolveRouteFromHash,
  resolveAssetPath,
  buildDonationWhatsAppUrl,
  buildContactWhatsAppUrl,
  EVENT_PASS_DONATE_HREF,
  EVENT_PASS_PURPOSE_VALUE,
  resolveDonationPurposeParam,
  type InquiryFormValues,
} from './trustLogic';

function makeValidProgramForm(): InquiryFormValues {
  return {
    requestType: 'program',
    fullName: 'Pastor David Mathew',
    contactInfo: 'david.mathew@graceparish.org',
    organizationName: 'Grace Memorial Church',
    message: 'We would like to invite the Sound & Light team for our annual gathering.',
  };
}

function makeValidCounsellingForm(): InquiryFormValues {
  return {
    requestType: 'counselling',
    fullName: 'Hannah Samuel',
    contactInfo: '+91 98450 12345',
    organizationName: '',
    message: 'Requesting a confidential family counselling appointment for next week.',
  };
}

function makeValidGeneralForm(): InquiryFormValues {
  return {
    requestType: 'general',
    fullName: 'Samuel Thomas',
    contactInfo: 'samuel.thomas@example.org',
    organizationName: '',
    message: 'I would like to inquire about supporting the Trust media outreach.',
  };
}

test('filterProgramsByPillar returns all items for all and filters accurately for specific pillars', () => {
  assert.equal(filterProgramsByPillar(MINISTRY_PROGRAMS, 'all').length, 4);
  const dramaOnly = filterProgramsByPillar(MINISTRY_PROGRAMS, 'drama');
  assert.equal(dramaOnly.length, 1);
  assert.equal(dramaOnly[0].pillar, 'drama');
  const tvOnly = filterProgramsByPillar(MINISTRY_PROGRAMS, 'television');
  assert.equal(tvOnly.length, 1);
  assert.equal(tvOnly[0].pillar, 'television');
});

test('getMilestoneById resolves matching milestone and falls back safely to first', () => {
  const rabbiEra = getMilestoneById(LEGACY_MILESTONES, 'rabbi-television');
  assert.equal(rabbiEra.year, '2012');
  const fallback = getMilestoneById(LEGACY_MILESTONES, 'non-existent-id');
  assert.equal(fallback.id, LEGACY_MILESTONES[0].id);
});

test('email, phone, and combined Phone/Email validators handle realistic values', () => {
  assert.equal(isValidEmail('info@mytricrctrust.in'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('user@domain'), false);

  assert.equal(isValidPhone('+91 9180149293'), true);
  assert.equal(isValidPhone('+91 96111 28551'), true);
  assert.equal(isValidPhone('+91 87100 49094'), true);
  assert.equal(isValidPhone('+91 97401 24240'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abc-def-ghij'), false);

  assert.equal(isValidContactInfo('info@mytricrctrust.in'), true);
  assert.equal(isValidContactInfo('+91 9180149293'), true);
  assert.equal(isValidContactInfo('+91 96111 28551'), true);
  assert.equal(isValidContactInfo('not-valid'), false);
});

test('validateInquiryForm passes valid program, counselling, and general requests (optional org omitted)', () => {
  assert.deepEqual(validateInquiryForm(makeValidProgramForm()), {});
  assert.deepEqual(validateInquiryForm(makeValidCounsellingForm()), {});
  assert.deepEqual(validateInquiryForm(makeValidGeneralForm()), {});
});

test('validateInquiryForm catches missing or invalid fullName, contactInfo, and message', () => {
  const invalid: InquiryFormValues = {
    requestType: 'counselling',
    fullName: 'A',
    contactInfo: '123',
    organizationName: '',
    message: 'Too short',
  };
  const errors = validateInquiryForm(invalid);
  assert.ok(errors.fullName);
  assert.ok(errors.contactInfo);
  assert.ok(errors.message);
});

test('buildInquiryReference and createSubmittedRecord format distinct reference IDs for all 5 types', () => {
  assert.equal(buildInquiryReference('program', 12), 'MCT-PRG-0012');
  assert.equal(buildInquiryReference('counselling', 7), 'MCT-CNS-0007');
  assert.equal(buildInquiryReference('volunteer', 5), 'MCT-VOL-0005');
  assert.equal(buildInquiryReference('partnership', 9), 'MCT-PRT-0009');
  assert.equal(buildInquiryReference('general', 4), 'MCT-GEN-0004');

  const record = createSubmittedRecord(
    makeValidProgramForm(),
    3,
    'Nov 23, 2026'
  );
  assert.equal(record.referenceId, 'MCT-PRG-0003');
  assert.equal(record.fullName, 'Pastor David Mathew');
  assert.match(record.subjectSummary, /Sound & Light \/ Drama Program/);
  assert.match(record.subjectSummary, /Grace Memorial Church/);
});

test('MEDIA_ARCHIVE_PILLARS exposes Stage Mega-Events, Television, and Tele-Film pillars', () => {
  assert.equal(MEDIA_ARCHIVE_PILLARS.length, 3);
  const metrics = MEDIA_ARCHIVE_PILLARS.map((item) => item.metric);
  assert.ok(metrics.includes('1996 Onward'));
  assert.ok(metrics.includes('312 & 750 Eps'));
  assert.ok(metrics.includes('165 Mins'));
});

test('MINISTRY_GALLERY_SLOTS provides the 3 required photo placeholder frames', () => {
  assert.equal(MINISTRY_GALLERY_SLOTS.length, 3);
  const titles = MINISTRY_GALLERY_SLOTS.map((slot) => slot.title);
  assert.deepEqual(titles, [
    'Stage Drama & Sound and Light Program',
    'Mr. Edward Sham Prasad — Leadership',
    'Churches & Institutional Outreach',
  ]);
  for (const slot of MINISTRY_GALLERY_SLOTS) {
    assert.ok(slot.imageAlt.length > 0);
    assert.ok(slot.description.length > 0);
  }
});

test('TRUST_REGISTRY matches official letterhead branding, scripture motto, and Mysore contact info', () => {
  assert.equal(
    TRUST_REGISTRY.fullName,
    'Mytri Creations Cultural, Religious and Counselling Trust'
  );
  assert.equal(
    TRUST_REGISTRY.subtitle,
    'Producers of RABBI, a long-running Christian Kannada Teleserial'
  );
  assert.equal(TRUST_REGISTRY.scriptureMotto.verse, 'Behold, I am coming soon.');
  assert.equal(TRUST_REGISTRY.scriptureMotto.reference, 'Revelation 22:12');
  assert.equal(
    TRUST_REGISTRY.officialAddress,
    '#E160, 2nd Stage, KHB, Kuvempu Nagar, Mysuru, Karnataka 570023'
  );
  assert.equal(TRUST_REGISTRY.phone, '+91 91801 49293');
  assert.equal(TRUST_REGISTRY.secondaryPhone, '+91 96111 28551');
  assert.equal(TRUST_REGISTRY.email, 'info@mytricrctrust.in');
  assert.equal(TRUST_REGISTRY.registrationNumber, '');
  for (const channel of TRUST_REGISTRY.socialChannels) {
    assert.ok(!/placeholder/i.test(channel.handle), `Unexpected placeholder text in ${channel.handle}`);
    assert.ok(channel.href.length > 0);
  }
  assert.equal(
    TRUST_REGISTRY.socialChannels[0].href,
    'https://www.youtube.com/@EdwardShamprasad'
  );
});

test('EXECUTIVE_OFFICE_BEARERS and BOARD_OF_TRUSTEES list all 7 members with roles and photo slots', () => {
  assert.equal(EXECUTIVE_OFFICE_BEARERS.length, 3);
  assert.deepEqual(
    EXECUTIVE_OFFICE_BEARERS.map((m) => ({ name: m.name, role: m.role, phone: m.phone })),
    [
      { name: 'Mr. Edward Sham Prasad', role: 'President', phone: '+91 96111 28551' },
      { name: 'Rev. Dr. Sunil Samuel', role: 'Secretary', phone: '+91 87100 49094' },
      { name: 'Sri. Manual Karunakara', role: 'Treasurer', phone: '+91 97401 24240' },
    ]
  );
  assert.match(EXECUTIVE_OFFICE_BEARERS[0].bio, /University of Mysore/);
  assert.match(EXECUTIVE_OFFICE_BEARERS[0].bio, /Yeradu Savira Varshagala Hinde/);
  assert.match(EXECUTIVE_OFFICE_BEARERS[0].bio, /312 episodes/);

  assert.equal(BOARD_OF_TRUSTEES.length, 4);
  assert.deepEqual(
    BOARD_OF_TRUSTEES.map((t) => ({ name: t.name, role: t.role })),
    [
      { name: 'Ps. Augustin Jai Kumar', role: 'Trustee' },
      { name: 'Ps. Vinodh Kalpal', role: 'Trustee' },
      { name: 'Mrs. Cynthia Stephen', role: 'Trustee' },
      { name: 'Mr. Vijay Kalpal', role: 'Trustee' },
    ]
  );
});

test('resolveRouteFromHash maps navigation hashes and archive/gallery anchors accurately', () => {
  assert.deepEqual(resolveRouteFromHash(''), { page: 'home' });
  assert.deepEqual(resolveRouteFromHash('#home'), { page: 'home' });
  assert.deepEqual(resolveRouteFromHash('#legacy'), { page: 'legacy' });
  assert.deepEqual(resolveRouteFromHash('#media-archive'), {
    page: 'legacy',
    anchorId: 'media-archive',
  });
  assert.deepEqual(resolveRouteFromHash('#gallery'), {
    page: 'legacy',
    anchorId: 'gallery',
  });
  assert.deepEqual(resolveRouteFromHash('#videos'), {
    page: 'legacy',
    anchorId: 'videos',
  });
  assert.deepEqual(resolveRouteFromHash('#youtube'), {
    page: 'legacy',
    anchorId: 'videos',
  });
  assert.deepEqual(resolveRouteFromHash('#leadership'), { page: 'leadership' });
  assert.deepEqual(resolveRouteFromHash('#vision-mission'), { page: 'vision-mission' });
  assert.deepEqual(resolveRouteFromHash('#counselling'), { page: 'counselling' });
  assert.deepEqual(resolveRouteFromHash('#contact'), { page: 'contact' });
  assert.deepEqual(resolveRouteFromHash('#unknown'), { page: 'home' });
});

test('HOME_WELCOME_CONTENT links to 6 balanced grid cards covering all dedicated sections and Media & Gallery', () => {
  assert.equal(HOME_WELCOME_CONTENT.cards.length, 6);
  assert.deepEqual(
    HOME_WELCOME_CONTENT.cards.map((c) => c.id),
    ['legacy', 'leadership', 'vision-mission', 'counselling', 'media-gallery', 'contact']
  );
  assert.deepEqual(
    HOME_WELCOME_CONTENT.cards.map((c) => c.href),
    ['#legacy', '#leadership', '#vision-mission', '#counselling', '#gallery', '#contact']
  );
});

test('Additive Trust details (short title, Cultural Reels, Audio Literature, Counselling Centre, Church Partnership) are present', () => {
  assert.equal(TRUST_REGISTRY.registeredShortTitle, 'MYTRI CREATIONS C R C TRUST (R)');

  const cultural = MINISTRY_PROGRAMS.find((p) => p.pillar === 'cultural');
  assert.ok(cultural);
  assert.ok(cultural.highlights.some((h) => h.includes('Reels') && h.includes('short dramas')));

  assert.match(RELIGIOUS_AUDIO_LITERATURE.title, /Kannada Christian Audio Literature/);
  assert.match(RELIGIOUS_AUDIO_LITERATURE.description, /5–10 minutes/);
  assert.match(RELIGIOUS_AUDIO_LITERATURE.authorInvitation, /without charging any production cost/);

  assert.match(COUNSELLING_SECTION_DATA.counsellingCentreGoal, /Counselling Centre/);

  assert.equal(CHURCH_PARTNERSHIP_JOIN_DATA.roles.length, 4);
  assert.deepEqual(
    CHURCH_PARTNERSHIP_JOIN_DATA.roles.map((r) => r.title),
    [
      'Writers',
      'Actors & Performers',
      'Voice Artists & Readers',
      'Qualified & Experienced Counsellors',
    ]
  );
  assert.equal(
    CHURCH_PARTNERSHIP_JOIN_DATA.highlightedQuote,
    'Your talents can become instruments in God’s hands!'
  );

  assert.deepEqual(
    CONTACT_REQUEST_TYPES.map((o) => o.label),
    [
      'Invite Us for a Sound & Light / Drama Program',
      'Request Personal or Family Counselling',
      'Volunteer / Join Us',
      'Church Partnership',
      'General Inquiry / Support the Trust',
    ]
  );
  assert.deepEqual(resolveRouteFromHash('#partnership'), {
    page: 'vision-mission',
    anchorId: 'partnership',
  });
});

test('Official write-up updates (Rabbi 312 eps, Divya Ashirvada 750 eps, St. Thomas 52 AD, Vijayavantharu, Kannada audiobooks, uploaded logo, zero stock photos)', () => {
  assert.equal(TRUST_REGISTRY.logoSrc, 'assets/aistudio/mytri-creations-logo-transparent.png');

  assert.match(LEGACY_INTRO.heritageNote, /St\. Thomas/);
  assert.match(LEGACY_INTRO.heritageNote, /52 AD/);

  assert.equal(LEGACY_MILESTONES.length, 6);
  const year1997 = LEGACY_MILESTONES.find((m) => m.id === 'sound-light-1997');
  assert.ok(year1997);
  assert.equal(year1997.year, '1997');
  assert.match(year1997.summary, /Mitralaya School Ground.*200 children/);
  assert.match(year1997.summary, /Cathedral School Ground.*400 artists/);

  const year2002 = LEGACY_MILESTONES.find((m) => m.id === 'community-gejjalagere-2002');
  assert.ok(year2002);
  assert.equal(year2002.year, '2002');
  assert.match(year2002.summary, /Gejjalagere, Maddur Taluk, Mandya/);
  assert.match(year2002.summary, /Chinnara Angala/);
  assert.match(year2002.summary, /Sarvodaya Yuvaka Sangha/);
  assert.match(year2002.summary, /Karunya Mahila Vedike/);

  const year2009 = LEGACY_MILESTONES.find((m) => m.id === 'telefilm-2008-2009');
  assert.ok(year2009);
  assert.equal(year2009.year, '2009');
  assert.match(year2009.summary, /165-minute/);
  assert.match(year2009.summary, /DD-1 Bengaluru & Chandana TV/);
  assert.match(year2009.summary, /8 parts during Lent/);

  const rabbi = LEGACY_MILESTONES.find((m) => m.id === 'rabbi-television');
  assert.ok(rabbi);
  assert.match(rabbi.summary, /April 17, 2012/);
  assert.match(rabbi.summary, /Doordarshan \(DD-1\)/);
  assert.match(rabbi.summary, /Chandana TV/);
  assert.match(rabbi.summary, /312 episodes/);
  assert.match(rabbi.summary, /7:30 PM to 8:00 PM/);

  const divya = LEGACY_MILESTONES.find((m) => m.id === 'divya-ashirvada-television');
  assert.ok(divya);
  assert.match(divya.title, /Divya Asheervada – Chinthana Manthana/);
  assert.match(divya.summary, /Janatha Kannada News Channel/);
  assert.match(divya.summary, /MYTRI Prayer Tower/);
  assert.match(divya.summary, /750 episodes/);
  assert.match(divya.summary, /6:30 AM to 7:00 AM/);

  assert.equal(SIGNATURE_MEGA_EVENT.title, 'Vijayavantharu (Victorious Ones)');
  assert.match(SIGNATURE_MEGA_EVENT.description, /Kannada/);
  assert.match(SIGNATURE_MEGA_EVENT.description, /COVID period/);

  assert.match(CHURCH_PARTNERSHIP_JOIN_DATA.supporterPartnershipNote, /prayer/i);
  assert.match(CHURCH_PARTNERSHIP_JOIN_DATA.supporterPartnershipNote, /financial support/i);
  const voiceRole = CHURCH_PARTNERSHIP_JOIN_DATA.roles.find((r) => r.id === 'voice');
  assert.ok(voiceRole);
  assert.match(voiceRole.description, /WhatsApp to \+91 96111 28551/);

  assert.equal(HERO_MEDIA.imageSrc, '');
  assert.equal(
    SIGNATURE_MEGA_EVENT.imageSrc,
    'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.42__2__2633b3e6.jpeg'
  );
  assert.equal(COUNSELLING_SECTION_DATA.imageSrc, '');
  assert.equal(
    EXECUTIVE_OFFICE_BEARERS[0].imageSrc,
    'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.34__2__c824ef2e.jpeg'
  );
  const dramaProgram = MINISTRY_PROGRAMS.find((p) => p.pillar === 'drama');
  const culturalProgram = MINISTRY_PROGRAMS.find((p) => p.pillar === 'cultural');
  const tvProgram = MINISTRY_PROGRAMS.find((p) => p.pillar === 'television');
  const counsellingProgram = MINISTRY_PROGRAMS.find((p) => p.pillar === 'counselling');
  assert.equal(
    dramaProgram?.imageSrc,
    'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.08_57307f33.jpeg'
  );
  assert.equal(
    culturalProgram?.imageSrc,
    'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.02_d6336cc4.jpeg'
  );
  assert.equal(
    tvProgram?.imageSrc,
    'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.19__1__9ab1bd55.jpeg'
  );
  assert.equal(counsellingProgram?.imageSrc, '');
});

test('resolveAssetPath resolves relative and root paths cleanly for root, relative ./, and /Trust/ GitHub Pages base URLs', () => {
  assert.equal(resolveAssetPath('', '/Trust/'), '');
  assert.equal(resolveAssetPath('   ', '/'), '');
  assert.equal(
    resolveAssetPath('data:image/svg+xml;utf8,abc', '/Trust/'),
    'data:image/svg+xml;utf8,abc'
  );
  assert.equal(
    resolveAssetPath('https://cdn.example.org/photo.jpg', '/Trust/'),
    'https://cdn.example.org/photo.jpg'
  );

  assert.equal(
    resolveAssetPath('assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg', '/'),
    '/assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg'
  );
  assert.equal(
    resolveAssetPath('assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg', './'),
    './assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg'
  );
  assert.equal(
    resolveAssetPath('assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg', '/Trust/'),
    '/Trust/assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg'
  );
  assert.equal(
    resolveAssetPath('/assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg', '/Trust/'),
    '/Trust/assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg'
  );
  assert.equal(
    resolveAssetPath('./assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg', '/Trust'),
    '/Trust/assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg'
  );
  assert.equal(
    resolveAssetPath('/Trust/assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg', '/Trust/'),
    '/Trust/assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg'
  );
});

test('All referenced logo, photo, and favicon paths exist as non-empty files inside public/', () => {
  const projectRoot = process.cwd();
  const publicDir = path.join(projectRoot, 'public');

  const referencedPaths: string[] = [
    TRUST_REGISTRY.logoSrc,
    HERO_MEDIA.imageSrc,
    SIGNATURE_MEGA_EVENT.imageSrc,
    COUNSELLING_SECTION_DATA.imageSrc,
    ...LEGACY_MILESTONES.map((m) => m.imageSrc),
    ...MINISTRY_PROGRAMS.map((p) => p.imageSrc),
    ...EXECUTIVE_OFFICE_BEARERS.map((m) => m.imageSrc),
    ...BOARD_OF_TRUSTEES.map((t) => t.imageSrc),
    ...MINISTRY_GALLERY_SLOTS.map((s) => s.imageSrc),
    ...VERIFIED_UPLOADED_PHOTOS.map((u) => u.imageSrc),
  ].filter((src) => src.trim().length > 0);

  assert.ok(referencedPaths.length >= 28, 'Expected Trust logo, showcase photos, and gallery uploads');

  for (const relPath of referencedPaths) {
    assert.ok(!relPath.startsWith('/'), `Asset path should be relative, got: ${relPath}`);
    const fullPath = path.join(publicDir, relPath.replace(/^\.\//, ''));
    assert.equal(fs.existsSync(fullPath), true, `Missing public asset: ${relPath}`);
    assert.ok(fs.statSync(fullPath).size > 0, `Empty public asset: ${relPath}`);
  }

  const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
  const iconMatch = indexHtml.match(/<link[^>]+rel="icon"[^>]+href="([^"]+)"/i);
  assert.ok(iconMatch, 'Expected <link rel="icon"> in index.html');
  const iconHref = iconMatch[1];
  assert.ok(!iconHref.startsWith('/'), `Favicon href should be relative, got: ${iconHref}`);
  const faviconPath = path.join(publicDir, iconHref.replace(/^\.\//, ''));
  assert.equal(fs.existsSync(faviconPath), true, `Missing favicon in public/: ${iconHref}`);
  assert.ok(fs.statSync(faviconPath).size > 0, `Empty favicon in public/: ${iconHref}`);
});

test('VERIFIED_UPLOADED_PHOTOS has unique, curated Trust photographs across supported categories without duplicates', async () => {
  const crypto = await import('node:crypto');
  const {
    getGalleryCategoryFilters,
    filterGalleryItemsByCategory,
  } = await import('./trustLogic');

  const displayItems = getGalleryDisplayItems(MINISTRY_GALLERY_SLOTS, VERIFIED_UPLOADED_PHOTOS);
  assert.equal(displayItems.length, VERIFIED_UPLOADED_PHOTOS.length);
  assert.equal(displayItems.length, 27);

  // Verify no duplicate paths or duplicate file content hashes in the gallery
  const seenSrc = new Set<string>();
  const seenHashes = new Set<string>();
  const publicDir = path.join(process.cwd(), 'public');

  for (const item of displayItems) {
    assert.equal(seenSrc.has(item.imageSrc), false, `Duplicate imageSrc: ${item.imageSrc}`);
    seenSrc.add(item.imageSrc);

    const fileBytes = fs.readFileSync(path.join(publicDir, item.imageSrc));
    const hash = crypto.createHash('sha256').update(fileBytes).digest('hex');
    assert.equal(seenHashes.has(hash), false, `Duplicate image bytes: ${item.imageSrc}`);
    seenHashes.add(hash);
  }

  const categoryTabs = getGalleryCategoryFilters(displayItems);
  assert.deepEqual(
    categoryTabs.map((t) => t.category),
    [
      'All',
      'History',
      'Stage Programmes',
      'Sound & Light Shows',
      'Television Productions',
      'Drama',
      'Leadership',
      'Events',
      'Church Activities',
      'Behind the Scenes',
    ]
  );
  assert.equal(filterGalleryItemsByCategory(displayItems, 'All').length, 27);
  assert.equal(filterGalleryItemsByCategory(displayItems, 'Events').length, 4);
  assert.equal(filterGalleryItemsByCategory(displayItems, 'Leadership').length, 4);

  // Verify deduplication and unverified filtering behavior
  const dedupeCheck = getGalleryDisplayItems(MINISTRY_GALLERY_SLOTS, [
    {
      id: 'unverified-1',
      category: 'Stage Programmes',
      title: 'Should Be Ignored Until Verified',
      imageSrc: 'assets/example.jpg',
      imageAlt: 'Ignored',
      verified: false,
    },
    {
      id: 'verified-1',
      category: 'Stage Programmes',
      title: 'First Copy',
      imageSrc: 'assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg',
      imageAlt: 'Original Trust Photograph',
      objectPosition: 'top',
      verified: true,
    },
    {
      id: 'verified-dup',
      category: 'Stage Programmes',
      title: 'Duplicate Copy',
      imageSrc: 'assets/aistudio/IMG-20261125-WA0092_1a02009d.jpg',
      imageAlt: 'Duplicate',
      verified: true,
    },
  ]);

  assert.equal(dedupeCheck.length, 1);
  assert.equal(dedupeCheck[0].id, 'verified-1');
  assert.equal(dedupeCheck[0].objectPosition, 'top');
});

test('OFFICIAL_OBJECTIVES, AUTHORS_RESEARCHERS_INVITATION, COUNSELLING_SECTION_DATA, and MEDIA_CENTRE_SECTIONS meet verified Trust specifications', () => {
  assert.equal(OFFICIAL_OBJECTIVES.length, 3);
  assert.deepEqual(
    OFFICIAL_OBJECTIVES.map((item) => item.title),
    ['Religious Activities', 'Cultural Activities', 'Counselling Services']
  );

  const religiousObj = OFFICIAL_OBJECTIVES[0];
  assert.match(religiousObj.leadStatement, /Kannada Christian literature/);
  assert.ok(religiousObj.highlights.some((h) => /5–10 minutes/.test(h)));
  assert.ok(
    religiousObj.highlights.some((h) => /official website and the official Mytri Creations YouTube Channel/.test(h))
  );
  assert.ok(religiousObj.highlights.some((h) => /anytime and anywhere/.test(h)));

  assert.equal(AUTHORS_RESEARCHERS_INVITATION.title, 'Authors & Researchers Invitation');
  assert.match(
    AUTHORS_RESEARCHERS_INVITATION.invitationLead,
    /Christian writers, researchers, publishers, and copyright holders/
  );
  assert.match(
    AUTHORS_RESEARCHERS_INVITATION.noCostPledge,
    /without charging any production cost/
  );

  const culturalObj = OFFICIAL_OBJECTIVES[1];
  assert.match(culturalObj.leadStatement, /Second Coming of our Lord Jesus Christ/);
  assert.deepEqual(culturalObj.highlights, [
    'Sound & Light Shows',
    'Stage Dramas',
    'Music Programmes',
    'Dance Performances',
    'Creative Christian Productions',
    'Multimedia Presentations',
  ]);
  assert.match(culturalObj.closingStatement, /strengthen Biblical faith/);
  assert.match(culturalObj.closingStatement, /Second Coming of Jesus Christ/);

  const counsellingObj = OFFICIAL_OBJECTIVES[2];
  assert.deepEqual(counsellingObj.highlights, [
    'Biblical Counselling',
    'Family Counselling',
    'Marriage Guidance',
    'Youth Guidance',
    'Emotional Encouragement',
    'Spiritual Support',
    'Personal Guidance based on Biblical principles',
  ]);
  assert.deepEqual(COUNSELLING_SECTION_DATA.servicesList, counsellingObj.highlights);
  assert.match(counsellingObj.summary, /social, emotional, family, and spiritual challenges/);
  assert.doesNotMatch(
    `${counsellingObj.leadStatement} ${counsellingObj.summary}`,
    /diagnos|medication|psychiatric|psychotherapy|clinical cure/i
  );

  assert.equal(MEDIA_CENTRE_SECTIONS.length, 5);
  assert.deepEqual(
    MEDIA_CENTRE_SECTIONS.map((s) => s.title),
    [
      'Official Videos',
      'Audio Programmes',
      'Stage Productions',
      'Television Programmes',
      'Future Audio Book Releases',
    ]
  );
});

test('Official @mytricrctrust.in domain emails are mapped accurately across sections with zero Gmail leftovers', () => {
  assert.equal(OFFICIAL_DOMAIN_EMAILS.info.email, 'info@mytricrctrust.in');
  assert.equal(OFFICIAL_DOMAIN_EMAILS.counselling.email, 'counselling@mytricrctrust.in');
  assert.equal(OFFICIAL_DOMAIN_EMAILS.media.email, 'media@mytricrctrust.in');
  assert.equal(OFFICIAL_DOMAIN_EMAILS.audiobooks.email, 'audiobooks@mytricrctrust.in');
  assert.equal(OFFICIAL_DOMAIN_EMAILS.donate.email, 'donate@mytricrctrust.in');
  assert.equal(OFFICIAL_DOMAIN_EMAILS.office.email, 'office@mytricrctrust.in');

  assert.equal(OFFICIAL_EMAIL_DIRECTORY.length, 6);
  for (const entry of OFFICIAL_EMAIL_DIRECTORY) {
    assert.equal(isValidEmail(entry.email), true);
    assert.ok(entry.email.endsWith('@mytricrctrust.in'));
  }

  assert.equal(getDirectEmailForInquiry('counselling'), 'counselling@mytricrctrust.in');
  assert.equal(getDirectEmailForInquiry('program'), 'media@mytricrctrust.in');
  assert.equal(getDirectEmailForInquiry('volunteer'), 'office@mytricrctrust.in');
  assert.equal(getDirectEmailForInquiry('partnership'), 'donate@mytricrctrust.in');
  assert.equal(getDirectEmailForInquiry('general'), 'info@mytricrctrust.in');
  assert.equal(
    getDirectEmailForInquiry('general', 'Authors & Researchers Invitation — Kannada Audio Book Permission'),
    'audiobooks@mytricrctrust.in'
  );
  assert.equal(
    getDirectEmailForInquiry('general', 'Media & Productions Archive / Broadcast Library'),
    'media@mytricrctrust.in'
  );

  // Confirm Media Centre category email bindings
  const mediaMap = new Map(MEDIA_CENTRE_SECTIONS.map((item) => [item.id, item.contactEmail]));
  assert.equal(mediaMap.get('official-videos'), 'media@mytricrctrust.in');
  assert.equal(mediaMap.get('stage-productions'), 'media@mytricrctrust.in');
  assert.equal(mediaMap.get('television-programmes'), 'media@mytricrctrust.in');
  assert.equal(mediaMap.get('audio-programmes'), 'audiobooks@mytricrctrust.in');
  assert.equal(mediaMap.get('future-audio-book-releases'), 'audiobooks@mytricrctrust.in');

  // Verify no gmail.com references exist anywhere in src/ or index.html
  const projectRoot = process.cwd();
  const filesToScan: string[] = [path.join(projectRoot, 'index.html')];
  const walkDir = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkDir(fullPath);
      } else if (/\.(ts|tsx|html|css)$/i.test(entry.name) && !entry.name.endsWith('.test.ts')) {
        filesToScan.push(fullPath);
      }
    }
  };
  walkDir(path.join(projectRoot, 'src'));

  for (const filePath of filesToScan) {
    const content = fs.readFileSync(filePath, 'utf8');
    assert.doesNotMatch(
      content,
      /@gmail\.com/i,
      `Found legacy Gmail address in ${path.relative(projectRoot, filePath)}`
    );
    assert.doesNotMatch(
      content,
      /Trust Deed Registration No\. Placeholder/i,
      `Found registration placeholder in ${path.relative(projectRoot, filePath)}`
    );
  }
});

test('THREE_CORE_MINISTRY_WINGS exposes Cultural & Sound & Light, Digital Library & Audiobooks, and Online Counselling Centre', () => {
  assert.equal(THREE_CORE_MINISTRY_WINGS.length, 3);
  assert.deepEqual(
    THREE_CORE_MINISTRY_WINGS.map((w) => ({ title: w.title, email: w.contactEmail })),
    [
      { title: 'Cultural & Sound & Light Ministry', email: 'media@mytricrctrust.in' },
      { title: 'Digital Christian Literature Library & Audiobooks', email: 'audiobooks@mytricrctrust.in' },
      { title: 'Online Counselling Centre', email: 'counselling@mytricrctrust.in' },
    ]
  );
  assert.match(THREE_CORE_MINISTRY_WINGS[0].description, /Kannada & English/);
  assert.match(THREE_CORE_MINISTRY_WINGS[1].description, /Kannada & English Christian books/);
  assert.match(THREE_CORE_MINISTRY_WINGS[2].description, /all communities/);
});

test('UPCOMING_MEGA_EVENT includes verified poster, event details, prayer request, WhatsApp link, phone numbers, donate routing, and hash anchors', () => {
  assert.equal(UPCOMING_MEGA_EVENT.badge, 'UPCOMING MEGA PROGRAM');
  assert.equal(UPCOMING_MEGA_EVENT.title, 'The Victorious (Sound and Light Live Show)');
  assert.equal(UPCOMING_MEGA_EVENT.scriptureQuote, '“Behold I am coming soon”');
  assert.equal(UPCOMING_MEGA_EVENT.scriptureReference, 'Rev. 22:12');
  assert.equal(UPCOMING_MEGA_EVENT.date, '09/01/2027 (Saturday)');
  assert.equal(UPCOMING_MEGA_EVENT.time, '5:00 pm to 8:00 pm');
  assert.equal(UPCOMING_MEGA_EVENT.venue, 'Karnataka Kala Mandira, Mysore');
  assert.equal(
    UPCOMING_MEGA_EVENT.prayerRequestNote,
    'We kindly request your earnest prayers for the success of this program, the entire team, and that many lives will be touched and blessed through this ministry.'
  );
  assert.equal(
    UPCOMING_MEGA_EVENT.whatsappPrayerGroupUrl,
    'https://chat.whatsapp.com/CZGqKiSofKgLA5T5YOKu1w?s=cl&p=a&iam=2'
  );
  assert.deepEqual(UPCOMING_MEGA_EVENT.phones, ['+91 96111 28551', '+91 91801 49293']);
  assert.equal(UPCOMING_MEGA_EVENT.donateEmail, 'donate@mytricrctrust.in');
  assert.equal(
    getDirectEmailForInquiry('general', UPCOMING_MEGA_EVENT.supportSubject),
    'donate@mytricrctrust.in'
  );

  // Poster asset must exist in public/ and be non-empty
  assert.equal(UPCOMING_MEGA_EVENT.posterSrc, 'assets/aistudio/IMG-20261219-WA0028_b450e0fd.jpg');
  const fullPosterPath = path.join(process.cwd(), 'public', UPCOMING_MEGA_EVENT.posterSrc);
  assert.equal(fs.existsSync(fullPosterPath), true);
  assert.ok(fs.statSync(fullPosterPath).size > 0);

  // Hash anchor routes
  assert.deepEqual(resolveRouteFromHash('#upcoming-event'), {
    page: 'home',
    anchorId: 'upcoming-event',
  });
  assert.deepEqual(resolveRouteFromHash('#next-program'), {
    page: 'home',
    anchorId: 'upcoming-event',
  });
  assert.deepEqual(resolveRouteFromHash('#events'), {
    page: 'vision-mission',
    anchorId: 'upcoming-event',
  });
  assert.deepEqual(resolveRouteFromHash('#programs'), {
    page: 'vision-mission',
    anchorId: 'upcoming-event',
  });
});

test('UPCOMING_MEGA_EVENT_KN includes verified Kannada poster, exact Kannada text, WhatsApp link, phone numbers, and donate routing', () => {
  assert.equal(UPCOMING_MEGA_EVENT_KN.lang, 'kn');
  assert.equal(UPCOMING_MEGA_EVENT_KN.badge, 'ಮುಂದಿನ ಬೃಹತ್ ಕಾರ್ಯಕ್ರಮ');
  assert.equal(UPCOMING_MEGA_EVENT_KN.title, 'ಜಯಶಾಲಿಗಳು (ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಲೈವ್ ಶೋ)');
  assert.equal(UPCOMING_MEGA_EVENT_KN.scriptureQuote, '“ಇಗೋ ನಾನು ಬೇಗನೆ ಬರುತ್ತೇನೆ”');
  assert.equal(UPCOMING_MEGA_EVENT_KN.scriptureReference, 'ಪ್ರಕಟಣೆ: 22:12');
  assert.equal(UPCOMING_MEGA_EVENT_KN.date, '09/01/2027 (ಶನಿವಾರ)');
  assert.equal(UPCOMING_MEGA_EVENT_KN.time, 'ಸಂಜೆ 5:00 ರಿಂದ 8:00 ರವರೆಗೆ');
  assert.equal(UPCOMING_MEGA_EVENT_KN.venue, 'ಕರ್ನಾಟಕ ಕಲಾ ಮಂದಿರ, ಮೈಸೂರು');
  assert.equal(
    UPCOMING_MEGA_EVENT_KN.prayerRequestNote,
    'ಈ ಕಾರ್ಯಕ್ರಮದ ಯಶಸ್ಸಿಗಾಗಿ, ಇಡೀ ತಂಡಕ್ಕಾಗಿ ಹಾಗೂ ಈ ಸೇವೆಯ ಮೂಲಕ ಅನೇಕರ ಜೀವನಗಳು ಆಶೀರ್ವದಿಸಲ್ಪಡುವಂತೆ ನಿಮ್ಮ ನಿರಂತರ ಪ್ರಾರ್ಥನೆಗಳನ್ನು ನಾವು ವಿನಂತಿಸುತ್ತೇವೆ.'
  );
  assert.equal(UPCOMING_MEGA_EVENT_KN.whatsappPrayerGroupLabel, 'ಪ್ರತಿದಿನದ ಪ್ರಾರ್ಥನಾ ಗುಂಪಿಗೆ ಸೇರಿ');
  assert.equal(
    UPCOMING_MEGA_EVENT_KN.registerCtaLabel,
    'ಪಾಸ್‌ಗಳಿಗಾಗಿ ಸಂಪರ್ಕಿಸಿ / ನೋಂದಾಯಿಸಿ'
  );
  assert.equal(UPCOMING_MEGA_EVENT_KN.supportCtaLabel, 'ಸಹಕಾರ ನೀಡಿ / ದೇಣಿಗೆ');
  assert.equal(
    UPCOMING_MEGA_EVENT_KN.whatsappPrayerGroupUrl,
    'https://chat.whatsapp.com/CZGqKiSofKgLA5T5YOKu1w?s=cl&p=a&iam=2'
  );
  assert.deepEqual(UPCOMING_MEGA_EVENT_KN.phones, ['+91 96111 28551', '+91 91801 49293']);
  assert.equal(UPCOMING_MEGA_EVENT_KN.donateEmail, 'donate@mytricrctrust.in');
  assert.equal(
    getDirectEmailForInquiry('general', UPCOMING_MEGA_EVENT_KN.supportSubject),
    'donate@mytricrctrust.in'
  );

  // Kannada poster asset must exist in public/ and be non-empty
  assert.equal(UPCOMING_MEGA_EVENT_KN.posterSrc, 'assets/aistudio/1797676685474_19e8d25a.png');
  assert.equal(UPCOMING_MEGA_EVENT_KN.posterWidth, 1344);
  assert.equal(UPCOMING_MEGA_EVENT_KN.posterHeight, 756);
  assert.equal(UPCOMING_MEGA_EVENT.posterWidth, 1280);
  assert.equal(UPCOMING_MEGA_EVENT.posterHeight, 720);
  const fullPosterPath = path.join(process.cwd(), 'public', UPCOMING_MEGA_EVENT_KN.posterSrc);
  assert.equal(fs.existsSync(fullPosterPath), true);
  assert.ok(fs.statSync(fullPosterPath).size > 0);
});

test('DONATION_DATA, #donate routing, Canara Bank QR asset, and buildDonationWhatsAppUrl work accurately', () => {
  assert.equal(DONATION_DATA.heading, 'Support Our Ministry / Donate');
  assert.equal(DONATION_DATA.upiId, 'mytricreations1009@canara');
  assert.equal(DONATION_DATA.receiptEmail, 'donate@mytricrctrust.in');
  assert.equal(DONATION_DATA.qrWidth, 1131);
  assert.equal(DONATION_DATA.qrHeight, 1600);
  assert.deepEqual(
    DONATION_DATA.purposes.map((p) => p.label),
    ['General Donation', "Event Pass – 'Jayashaligalu'", 'Sponsor a Program']
  );

  // Verify QR image exists in public/ and is non-empty
  const qrFullPath = path.join(process.cwd(), 'public', DONATION_DATA.qrImageSrc);
  assert.equal(fs.existsSync(qrFullPath), true);
  assert.ok(fs.statSync(qrFullPath).size > 0);

  // Verify hash routing aliases
  assert.deepEqual(resolveRouteFromHash('#donate'), { page: 'donate' });
  assert.deepEqual(resolveRouteFromHash('#donation'), { page: 'donate' });
  assert.deepEqual(resolveRouteFromHash('#support'), { page: 'donate' });

  // Verify WhatsApp confirmation URL formatting
  const waUrl = buildDonationWhatsAppUrl({
    fullName: 'Samuel Kumar',
    phoneNumber: '+91 98450 12345',
    amountInr: '1500',
    purpose: "Event Pass – 'Jayashaligalu'",
    utrNumber: '435678901234',
  });
  assert.ok(waUrl.startsWith('https://wa.me/919180149293?text='));
  const decoded = decodeURIComponent(waUrl.split('?text=')[1]);
  assert.match(decoded, /Name: Samuel Kumar/);
  assert.match(decoded, /Phone: \+91 98450 12345/);
  assert.match(decoded, /Amount: ₹1500/);
  assert.match(decoded, /Purpose: Event Pass – 'Jayashaligalu'/);
  assert.match(decoded, /UPI Transaction ID \/ UTR: 435678901234/);
});

test('Jayashaligalu event-pass CTA routing, purpose param parsing, and context banner copy work accurately', () => {
  assert.equal(EVENT_PASS_PURPOSE_VALUE, "Event Pass – 'Jayashaligalu'");
  assert.equal(EVENT_PASS_DONATE_HREF, '#donate?purpose=event-pass#payment-confirmation');
  assert.equal(DONATION_DATA.eventPassPurposeValue, "Event Pass – 'Jayashaligalu'");
  assert.equal(
    DONATION_DATA.eventPassContextDetails,
    'Jayashaligalu — 09/01/2027, Karnataka Kala Mandira, Mysuru'
  );

  assert.equal(resolveDonationPurposeParam('event-pass'), "Event Pass – 'Jayashaligalu'");
  assert.equal(resolveDonationPurposeParam('jayashaligalu'), "Event Pass – 'Jayashaligalu'");
  assert.equal(resolveDonationPurposeParam('general'), 'General Donation');
  assert.equal(resolveDonationPurposeParam('sponsor'), 'Sponsor a Program');
  assert.equal(resolveDonationPurposeParam('unknown'), undefined);

  assert.deepEqual(resolveRouteFromHash(EVENT_PASS_DONATE_HREF), {
    page: 'donate',
    anchorId: 'payment-confirmation',
    donationPurpose: "Event Pass – 'Jayashaligalu'",
  });
  assert.deepEqual(resolveRouteFromHash('#payment-confirmation'), {
    page: 'donate',
    anchorId: 'payment-confirmation',
  });
  assert.deepEqual(resolveRouteFromHash('#payment-confirmation?purpose=event-pass'), {
    page: 'donate',
    anchorId: 'payment-confirmation',
    donationPurpose: "Event Pass – 'Jayashaligalu'",
  });
  assert.deepEqual(resolveRouteFromHash('#payment-confirmation', '?purpose=event-pass'), {
    page: 'donate',
    anchorId: 'payment-confirmation',
    donationPurpose: "Event Pass – 'Jayashaligalu'",
  });
  assert.deepEqual(resolveRouteFromHash('#donate?purpose=event-pass'), {
    page: 'donate',
    donationPurpose: "Event Pass – 'Jayashaligalu'",
  });
});

test('buildContactWhatsAppUrl formats pre-filled WhatsApp inquiry message to +919180149293', () => {
  const fullUrl = buildContactWhatsAppUrl({
    requestType: 'program',
    fullName: 'Pastor John Peter',
    contactInfo: '+91 98450 54321',
    organizationName: 'Bethel Fellowship, Mysuru',
    message: 'We would love to invite your Sound & Light team for Christmas.',
  });
  assert.ok(fullUrl.startsWith('https://wa.me/919180149293?text='));
  const decodedFull = decodeURIComponent(fullUrl.split('?text=')[1]);
  assert.match(decodedFull, /Request Type:/);
  assert.match(decodedFull, /Full Name: Pastor John Peter/);
  assert.match(decodedFull, /Phone \/ Email: \+91 98450 54321/);
  assert.match(decodedFull, /Church \/ Institution: Bethel Fellowship, Mysuru/);
  assert.match(
    decodedFull,
    /Message: We would love to invite your Sound & Light team for Christmas\./
  );

  const noOrgUrl = buildContactWhatsAppUrl({
    requestType: 'counselling',
    fullName: 'Ruth Mary',
    contactInfo: 'ruth@example.org',
    organizationName: '',
    message: 'Requesting confidential family counselling guidance.',
  });
  const decodedNoOrg = decodeURIComponent(noOrgUrl.split('?text=')[1]);
  assert.doesNotMatch(decodedNoOrg, /Church \/ Institution:/);
  assert.match(decodedNoOrg, /Full Name: Ruth Mary/);
});




