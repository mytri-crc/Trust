import type { OfficialYouTubeVideoInput } from '../utils/youtubeLogic';

export const YOUTUBE_ARCHIVE_META = {
  eyebrow: 'Official Video Archive',
  heading: 'Official Trust Programmes on YouTube',
  subheading:
    'Verified official YouTube broadcasts, serial episodes, and programme recordings of MYTRI CREATIONS C R C TRUST (R) organized by programme category.',
  emptyArchiveNote:
    'Official Trust YouTube broadcasts will appear here once their original URLs, titles, and programme categories are verified.',
};

export const OFFICIAL_YOUTUBE_CHANNEL = {
  channelName: 'MYTRI CREATIONS C R C TRUST (R)',
  /**
   * Populate only after the Trust owner provides the official YouTube Channel link.
   * When non-empty, the official YouTube Channel icon and "Visit Our YouTube Channel"
   * button will appear in the Media Centre and Video Archive.
   */
  channelUrl: '',
};

/**
 * Verified official YouTube video entries supplied directly by the Trust owner.
 * Titles and original YouTube URLs match the verified YouTube records exactly.
 */
export const OFFICIAL_YOUTUBE_VIDEOS_RAW: OfficialYouTubeVideoInput[] = [
  {
    id: 'rabbi-clippings',
    title: '"RABBI"..... A BiBle Value Based Television Mega Serial Clippings!',
    programme: 'rabbi',
    originalUrl: 'https://www.youtube.com/watch?v=41UeuNKro6M',
    verified: true,
    embeddable: true,
  },
  {
    id: 'rabbi-ep-202',
    title: 'Rabbi Episode No. 202.',
    programme: 'rabbi',
    originalUrl: 'https://www.youtube.com/watch?v=qSmMKt5-Fk4',
    verified: true,
    embeddable: true,
  },
  {
    id: 'rabbi-ep-297',
    title: 'Rabbi Episode no. 297 sub titles English',
    programme: 'rabbi',
    originalUrl: 'https://www.youtube.com/watch?v=Czt5J3XjadQ',
    verified: true,
    embeddable: true,
  },
  {
    id: 'divya-ashirvada-intro',
    title: 'MYTRI CREATION PRESENTS  DIVYA ASHEERVAADA',
    programme: 'divya-ashirvada',
    originalUrl: 'https://www.youtube.com/watch?v=JeS2ycotxIg',
    verified: true,
    embeddable: true,
  },
  {
    id: 'divya-ashirvada-commencement',
    title: 'Divyaasheervaada Daily Devotional programme commence from 7th April 2016',
    programme: 'divya-ashirvada',
    originalUrl: 'https://www.youtube.com/watch?v=PxfvXfU_I3s',
    verified: true,
    embeddable: true,
  },
  {
    id: 'divya-ashirvada-ep-347',
    title: 'Divya Asheervada  Ep 347 Tue Youth Prog .,  CSI Wessley Church Youth Hasan',
    programme: 'divya-ashirvada',
    originalUrl: 'https://www.youtube.com/watch?v=ZvXnZ_gL9Dw',
    verified: true,
    embeddable: true,
  },
  {
    id: 'divya-ashirvada-ep-510',
    title:
      'Divya Asheervada 510 Thursday Social awareness prog Resource Person Fr Fausteene Lobo',
    programme: 'divya-ashirvada',
    originalUrl: 'https://www.youtube.com/watch?v=tw6N-6FxmtQ',
    verified: true,
    embeddable: true,
  },
  {
    id: 'divya-ashirvada-dec-22-2016',
    title: 'Divya Asheervada  Friday live program 22 md Dec  2016',
    programme: 'divya-ashirvada',
    originalUrl: 'https://www.youtube.com/watch?v=KN44cCGFzcI',
    verified: true,
    embeddable: true,
  },
  {
    id: 'divya-ashirvada-thank-you-lord-jesus',
    title: 'Divya Asheervada  : Thank You LOrd Jesus !',
    programme: 'divya-ashirvada',
    originalUrl: 'https://www.youtube.com/watch?v=UGZW6Tuc7hE',
    verified: true,
    embeddable: true,
  },
  {
    id: 'other-satya-veda',
    title: 'Satya veda (An Up Comming Kannada Bible based Mega Tele Serial)',
    programme: 'other-verified',
    customProgrammeLabel: 'Satya Veda (Kannada Bible Serial)',
    originalUrl: 'https://www.youtube.com/watch?v=Kx2MAC6otls',
    verified: true,
    embeddable: true,
  },
  {
    id: 'other-hudson-memorial-honour',
    title: 'Honouring "Edward Shamprasad" By Hudson Memorial Church',
    programme: 'other-verified',
    customProgrammeLabel: 'Church Felicitation Programme',
    originalUrl: 'https://www.youtube.com/watch?v=2fDe4axrvtk',
    verified: true,
    embeddable: true,
  },
];
