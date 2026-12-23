import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  getNextLanguage,
  normalizeLanguage,
  readStoredLanguage,
  writeStoredLanguage,
} from './languageLogic.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    store,
  };
}

test('supported languages include en and kn with en as default', () => {
  assert.deepEqual(SUPPORTED_LANGUAGES, ['en', 'kn']);
  assert.equal(normalizeLanguage(null), 'en');
  assert.equal(normalizeLanguage(undefined), 'en');
  assert.equal(normalizeLanguage(''), 'en');
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('EN-US'), 'en');
  assert.equal(normalizeLanguage('kn'), 'kn');
  assert.equal(normalizeLanguage('kn-IN'), 'kn');
  assert.equal(normalizeLanguage('kannada'), 'kn');
  assert.equal(normalizeLanguage('fr'), 'en');
});

test('getNextLanguage toggles cleanly between en and kn', () => {
  assert.equal(getNextLanguage('en'), 'kn');
  assert.equal(getNextLanguage('kn'), 'en');
});

test('readStoredLanguage and writeStoredLanguage persist in storage', () => {
  const storage = createMemoryStorage();
  assert.equal(readStoredLanguage(storage), 'en');

  writeStoredLanguage('kn', storage);
  assert.equal(storage.store.get(LANGUAGE_STORAGE_KEY), 'kn');
  assert.equal(readStoredLanguage(storage), 'kn');

  writeStoredLanguage('en', storage);
  assert.equal(storage.store.get(LANGUAGE_STORAGE_KEY), 'en');
  assert.equal(readStoredLanguage(storage), 'en');
});

test('readStoredLanguage and writeStoredLanguage handle missing or throwing storage safely', () => {
  const throwingStorage = {
    getItem() {
      throw new Error('Blocked');
    },
    setItem() {
      throw new Error('Quota exceeded');
    },
  };

  assert.equal(readStoredLanguage(null), 'en');
  assert.equal(readStoredLanguage(throwingStorage), 'en');
  assert.doesNotThrow(() => writeStoredLanguage('kn', null));
  assert.doesNotThrow(() => writeStoredLanguage('kn', throwingStorage));
});

test('English and Kannada dictionaries share identical top-level sections and core keys', () => {
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  const knKeys = Object.keys(TRANSLATIONS.kn).sort();
  assert.deepEqual(knKeys, enKeys);

  assert.ok(TRANSLATIONS.en.nav.items.home.length > 0);
  assert.ok(TRANSLATIONS.kn.nav.items.home.length > 0);
  assert.ok(TRANSLATIONS.en.hero.exploreMissionCta.length > 0);
  assert.ok(TRANSLATIONS.kn.hero.exploreMissionCta.length > 0);
  assert.ok(TRANSLATIONS.en.donate.heading.length > 0);
  assert.ok(TRANSLATIONS.kn.donate.heading.length > 0);
  assert.equal(
    TRANSLATIONS.en.donate.refundNote,
    'Contributions are generally non-refundable; for duplicate payments or unavailable passes, message WhatsApp (+91 91801 49293) within 24 hours with your UTR and screenshot.'
  );
  assert.equal(
    TRANSLATIONS.kn.donate.refundNote,
    'ಸೇವಾ ದೇಣಿಗೆಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಮರುಪಾವತಿಗೆ ಒಳಪಡುವುದಿಲ್ಲ; ತಪ್ಪಾಗಿ ಎರಡು ಬಾರಿ ಪಾವತಿಯಾಗಿದ್ದರೆ ಅಥವಾ ಪಾಸ್ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ 24 ಗಂಟೆಯೊಳಗೆ UTR ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಸಹಿತ WhatsApp (+91 91801 49293) ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ.'
  );
  assert.ok(TRANSLATIONS.en.contact.sendMessageBtn.length > 0);
  assert.ok(TRANSLATIONS.kn.contact.sendMessageBtn.length > 0);
  assert.ok(TRANSLATIONS.en.footer.quickNavHeading.length > 0);
  assert.ok(TRANSLATIONS.kn.footer.quickNavHeading.length > 0);

  // Purpose & request type maps keep identical option value keys
  assert.deepEqual(
    Object.keys(TRANSLATIONS.kn.donate.purposeLabels).sort(),
    Object.keys(TRANSLATIONS.en.donate.purposeLabels).sort()
  );
  assert.deepEqual(
    Object.keys(TRANSLATIONS.kn.contact.requestTypeLabels).sort(),
    Object.keys(TRANSLATIONS.en.contact.requestTypeLabels).sort()
  );
});

import {
  BOARD_OF_TRUSTEES,
  CONTACT_REQUEST_TYPES,
  CORE_OUTREACH_CARDS,
  EXECUTIVE_OFFICE_BEARERS,
  LEGACY_MILESTONES,
  MINISTRY_PROGRAMS,
  OFFICIAL_OBJECTIVES,
  THREE_CORE_MINISTRY_WINGS,
} from '../data/trustContent.ts';
import {
  KN_CONTACT_REQUEST_TYPES,
  KN_CORE_OUTREACH_CARDS,
  KN_LEADERSHIP_OFFICE_BEARERS,
  KN_LEGACY_MILESTONES,
  KN_MINISTRY_PROGRAMS,
  KN_OFFICIAL_OBJECTIVES,
  KN_THREE_CORE_WINGS,
} from '../i18n/kannadaContent.ts';
import {
  buildContactWhatsAppUrl,
  buildDonationWhatsAppUrl,
  validateInquiryForm,
} from './trustLogic.ts';

test('validateInquiryForm returns natural Kannada validation errors for every request type', () => {
  for (const type of CONTACT_REQUEST_TYPES) {
    const errors = validateInquiryForm(
      {
        requestType: type.key,
        fullName: '',
        contactInfo: '123',
        organizationName: '',
        message: 'hi',
      },
      'kn'
    );
    assert.ok(errors.fullName && /[\u0C80-\u0CFF]/.test(errors.fullName), `fullName for ${type.key}`);
    assert.ok(
      errors.contactInfo && /[\u0C80-\u0CFF]/.test(errors.contactInfo),
      `contactInfo for ${type.key}`
    );
    assert.ok(errors.message && /[\u0C80-\u0CFF]/.test(errors.message), `message for ${type.key}`);
  }
});

test('buildDonationWhatsAppUrl generates natural Kannada message with UPI, UTR, and Trust name', () => {
  const url = buildDonationWhatsAppUrl(
    {
      fullName: 'ರವಿ ಕುಮಾರ್',
      phoneNumber: '+91 98765 43210',
      amountInr: '500',
      purpose: "Event Pass – 'Jayashaligalu'",
      utrNumber: '123456789012',
    },
    'kn',
    "ಕಾರ್ಯಕ್ರಮದ ಪಾಸ್ – 'ಜಯಶಾಲಿಗಳು (Jayashaligalu)'"
  );
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.startsWith('https://wa.me/919180149293?text='));
  assert.match(decoded, /ನಮಸ್ಕಾರ Mytri Creations Trust/);
  assert.match(decoded, /UPI/);
  assert.match(decoded, /UTR/);
  assert.match(decoded, /ಜಯಶಾಲಿಗಳು/);
  assert.match(decoded, /123456789012/);
});

test('buildContactWhatsAppUrl generates natural Kannada message with request type and labels', () => {
  const url = buildContactWhatsAppUrl(
    {
      requestType: 'counselling',
      fullName: 'ಸುನೀತಾ',
      contactInfo: '9876543210',
      organizationName: 'ಮೈಸೂರು ಚರ್ಚ್',
      message: 'ಕುಟುಂಬ ಸಲಹೆಗಾಗಿ ಸಮಯ ನಿಗದಿಪಡಿಸಬೇಕು.',
    },
    'kn',
    'ಸಲಹಾ ಸೇವೆಗೆ ವಿನಂತಿಸಿ (Counselling)'
  );
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.startsWith('https://wa.me/919180149293?text='));
  assert.match(decoded, /ನಮಸ್ಕಾರ Mytri Creations Trust/);
  assert.match(decoded, /ವಿನಂತಿಯ ವಿಧ \(Request Type\)/);
  assert.match(decoded, /ಸಲಹಾ ಸೇವೆ/);
  assert.match(decoded, /ಸುನೀತಾ/);
});

test('kannadaContent covers all milestone, objective, leadership, wing, program, and contact IDs', () => {
  for (const m of LEGACY_MILESTONES) {
    assert.ok(KN_LEGACY_MILESTONES[m.id]?.title, `Missing KN milestone ${m.id}`);
  }
  for (const o of OFFICIAL_OBJECTIVES) {
    assert.ok(KN_OFFICIAL_OBJECTIVES[o.id]?.title, `Missing KN objective ${o.id}`);
  }
  for (const b of EXECUTIVE_OFFICE_BEARERS) {
    assert.ok(KN_LEADERSHIP_OFFICE_BEARERS[b.id]?.bio, `Missing KN office bearer ${b.id}`);
  }
  assert.ok(BOARD_OF_TRUSTEES.length > 0);
  for (const c of CORE_OUTREACH_CARDS) {
    assert.ok(KN_CORE_OUTREACH_CARDS[c.id]?.title, `Missing KN outreach card ${c.id}`);
  }
  for (const w of THREE_CORE_MINISTRY_WINGS) {
    assert.ok(KN_THREE_CORE_WINGS[w.id]?.title, `Missing KN wing ${w.id}`);
  }
  for (const p of MINISTRY_PROGRAMS) {
    assert.ok(KN_MINISTRY_PROGRAMS[p.id]?.title, `Missing KN program ${p.id}`);
  }
  for (const r of CONTACT_REQUEST_TYPES) {
    assert.ok(KN_CONTACT_REQUEST_TYPES[r.key]?.description, `Missing KN contact type ${r.key}`);
  }
});

