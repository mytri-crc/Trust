export type MinistryPillarKey = 'all' | 'drama' | 'cultural' | 'television' | 'counselling';

export interface TimelineMilestone {
  id: string;
  year: string;
  eraLabel: string;
  title: string;
  summary: string;
  impactFigure: string;
  impactContext: string;
  imageSrc: string;
  imageAlt: string;
  figureCaption: string;
  objectPosition?: 'center' | 'top';
}

export interface LeadershipMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  tenure: string;
  credentials: string;
  bio: string;
}

export interface MinistryProgram {
  id: string;
  pillar: Exclude<MinistryPillarKey, 'all'>;
  pillarLabel: string;
  editorialIndex: string;
  title: string;
  audience: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  figureCaption: string;
}

export interface SocialChannelPlaceholder {
  id: 'youtube' | 'social';
  platform: string;
  label: string;
  handle: string;
  href: string;
}

export interface TrustRegistryDetails {
  fullName: string;
  registeredShortTitle: string;
  shortName: string;
  subtitle: string;
  scriptureMotto: {
    verse: string;
    reference: string;
  };
  logoSrc: string;
  registrationLabel: string;
  registrationNumber: string;
  officialAddress: string;
  phone: string;
  secondaryPhone: string;
  email: string;
  officeHours: string;
  socialChannels: SocialChannelPlaceholder[];
}

export const TRUST_REGISTRY: TrustRegistryDetails = {
  fullName: 'Mytri Creations Cultural, Religious and Counselling Trust',
  registeredShortTitle: 'MYTRI CREATIONS C R C TRUST (R)',
  shortName: 'Mytri Creations Trust',
  subtitle: 'Producers of RABBI, a long-running Christian Kannada Teleserial',
  scriptureMotto: {
    verse: 'Behold, I am coming soon.',
    reference: 'Revelation 22:12',
  },
  logoSrc: 'assets/aistudio/mytri-creations-logo-transparent.png',
  registrationLabel: 'Registered Public Charitable Trust',
  registrationNumber: '',
  officialAddress: '#E160, 2nd Stage, KHB, Kuvempu Nagar, Mysuru, Karnataka 570023',
  phone: '+91 91801 49293',
  secondaryPhone: '+91 96111 28551',
  email: 'info@mytricrctrust.in',
  officeHours: 'Monday – Saturday · 9:30 AM to 6:00 PM IST',
  socialChannels: [
    {
      id: 'youtube',
      platform: 'YouTube',
      label: 'Official YouTube Channel',
      handle: 'Visit Our YouTube Channel (@EdwardShamprasad)',
      href: 'https://www.youtube.com/@EdwardShamprasad',
    },
    {
      id: 'social',
      platform: 'WhatsApp',
      label: 'WhatsApp & Ministry Updates',
      handle: '+91 96111 28551',
      href: 'tel:+919611128551',
    },
  ],
};

export interface OfficialDomainEmailEntry {
  key: 'info' | 'counselling' | 'media' | 'audiobooks' | 'donate' | 'office';
  label: string;
  department: string;
  email: string;
}

export const OFFICIAL_DOMAIN_EMAILS: Record<
  OfficialDomainEmailEntry['key'],
  OfficialDomainEmailEntry
> = {
  info: {
    key: 'info',
    label: 'General Inquiries & Footer',
    department: 'General Contact',
    email: 'info@mytricrctrust.in',
  },
  counselling: {
    key: 'counselling',
    label: 'Counselling & Request Counselling',
    department: 'Counselling Ministry',
    email: 'counselling@mytricrctrust.in',
  },
  media: {
    key: 'media',
    label: 'Media, Drama, Sound & Light & RABBI',
    department: 'Media & Broadcast',
    email: 'media@mytricrctrust.in',
  },
  audiobooks: {
    key: 'audiobooks',
    label: 'Audiobooks & Kannada Literature',
    department: 'Audio Books & Resources',
    email: 'audiobooks@mytricrctrust.in',
  },
  donate: {
    key: 'donate',
    label: 'Donations & Support Inquiries',
    department: 'Donations & Support',
    email: 'donate@mytricrctrust.in',
  },
  office: {
    key: 'office',
    label: 'Office, Governance & Leadership',
    department: 'Trust Office Administration',
    email: 'office@mytricrctrust.in',
  },
};

export const OFFICIAL_EMAIL_DIRECTORY: OfficialDomainEmailEntry[] = [
  OFFICIAL_DOMAIN_EMAILS.info,
  OFFICIAL_DOMAIN_EMAILS.counselling,
  OFFICIAL_DOMAIN_EMAILS.media,
  OFFICIAL_DOMAIN_EMAILS.audiobooks,
  OFFICIAL_DOMAIN_EMAILS.donate,
  OFFICIAL_DOMAIN_EMAILS.office,
];

export const HERO_MEDIA = {
  imageSrc: '',
  imageAlt: 'Mytri Creations Cultural, Religious and Counselling Trust banner',
};

export interface FounderSpotlight {
  initials: string;
  name: string;
  role: string;
  credentials: string;
  tenure: string;
  portraitCaption: string;
  bio: string;
  highlights: string[];
}

export const LEGACY_INTRO = {
  eyebrow: '01 · Our 30-Year Legacy (Inception)',
  heading: 'Nearly 30 Years of Christian Media, Theatre & Gospel Witness',
  heritageNote:
    'Rooted in India’s Christian heritage since the arrival of St. Thomas in 52 AD, Mytri Creations Trust carries a steadfast mission to encourage genuine, practical biblical living beyond nominal faith.',
  leadParagraph:
    'For nearly 30 years, Mytri Creations Cultural, Religious and Counselling Trust has served as a dedicated Christian media house propagating the Gospel through theatre, music, dance, storytelling performances, and television.',
  supportingParagraph:
    'From regional auditoriums and large-scale Sound-and-Light productions to full-length tele-films and daily television broadcasts, every production is crafted with artistic discipline to point hearts toward purposeful living and Lord Jesus Christ.',
};

export const LEGACY_MILESTONES: TimelineMilestone[] = [
  {
    id: 'stage-outreach-1996',
    year: '1996',
    eraLabel: 'Beginning of Biblical Drama Productions',
    title: 'Beginning of Biblical Drama Productions & Kalamandira Auditoriums',
    summary:
      'Beginning of biblical drama productions in 1996, staging impactful Christian plays at the Kalamandira auditoriums in Mysuru and Mandya alongside large-scale Sound and Light outreach in Bengaluru—uniting dramatic storytelling, music, and stage craft to present the Gospel to thousands.',
    impactFigure: '1996',
    impactContext: 'Beginning of biblical drama productions · Mysuru & Mandya Kalamandira Auditoriums',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.23.59_0fd8f3a8.jpeg',
    imageAlt: 'Archival stage drama production by Mytri Creations Trust',
    figureCaption: 'Fig. 1 — Beginning of biblical drama productions and Kalamandira auditorium outreach (1996).',
  },
  {
    id: 'sound-light-1997',
    year: '1997',
    eraLabel: 'Bengaluru Mega Sound & Light',
    title: '"2000 Years Ago" Sound & Light — Mitralaya & Cathedral School Grounds',
    summary:
      'Presented landmark "2000 Years Ago" Sound & Light productions at Mitralaya School Ground (featuring 200 children) and Cathedral School Ground (featuring 400 artists) in Bengaluru, bringing Biblical history to vast civic audiences.',
    impactFigure: '200 & 400',
    impactContext: 'Mitralaya School Ground (200 children) & Cathedral School Ground (400 artists), Bengaluru',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.08_57307f33.jpeg',
    imageAlt: 'Archival biblical stage drama tableau performed by Mytri Creations Trust',
    figureCaption: 'Fig. 2 — "2000 Years Ago" Sound & Light productions in Bengaluru (1997).',
  },
  {
    id: 'community-gejjalagere-2002',
    year: '2002',
    eraLabel: 'Rural Community Development · Mandya',
    title: 'Community Initiatives at Gejjalagere, Maddur Taluk, Mandya',
    summary:
      'Launched holistic rural community initiatives at Gejjalagere, Maddur Taluk, Mandya—including Free tuition for students, Chinnara Angala daycare for young children, Sarvodaya Yuvaka Sangha youth fellowship, and Karunya Mahila Vedike women’s empowerment group.',
    impactFigure: '2002',
    impactContext: 'Gejjalagere, Maddur Taluk, Mandya · Free tuition, Chinnara Angala daycare, Sarvodaya Yuvaka Sangha & Karunya Mahila Vedike',
    imageSrc: '',
    imageAlt: 'Community initiatives archival record for Gejjalagere, Maddur Taluk, Mandya',
    figureCaption: 'Fig. 3 — Community initiatives at Gejjalagere, Maddur Taluk, Mandya (2002).',
  },
  {
    id: 'telefilm-2008-2009',
    year: '2009',
    eraLabel: 'Feature Tele-Film · DD-1 Bengaluru & Chandana TV',
    title: 'Eradu Savira Varshagala Hinde ("2000 Years Ago") — 165-Min Telefilm',
    summary:
      'Produced the full-length, 165-minute Bible-based tele-film "Eradu Savira Varshagala Hinde" ("2000 Years Ago"), telecast on DD-1 Bengaluru & Chandana TV in 8 parts during Lent in 2009.',
    impactFigure: '165 Min · 8 Parts',
    impactContext: 'Telecast on DD-1 Bengaluru & Chandana TV (8 parts during Lent · 2009)',
    imageSrc: '',
    imageAlt: 'Archival frame for Eradu Savira Varshagala Hinde feature tele-film',
    figureCaption: 'Fig. 4 — 165-minute telefilm "2000 Years Ago" telecast on DD-1 Bengaluru & Chandana TV (8 parts during Lent).',
  },
  {
    id: 'rabbi-television',
    year: '2012',
    eraLabel: 'Mega Weekend Teleserial "RABBI"',
    title: '"RABBI" — 312 Episodes on DD-1 & Chandana TV (Started April 17, 2012)',
    summary:
      'Started April 17, 2012 on Doordarshan (DD-1) and Chandana TV channels for approximately 4 years (312 episodes), broadcast Saturdays and Sundays from 7:30 PM to 8:00 PM. This Bible-based social drama serial frequently ranked in the top spot among Doordarshan’s popular programs.',
    impactFigure: '312 Episodes',
    impactContext: 'Started April 17, 2012 · DD-1 & Chandana TV · ~4 Years · Sat & Sun, 7:30 PM – 8:00 PM',
    imageSrc: 'assets/aistudio/With_our_Associate_Director_Moses_def48d66.jpeg',
    imageAlt: 'Television production set with multi-camera rig and Associate Director Moses',
    figureCaption: 'Fig. 5 — Mega weekend teleserial "RABBI" started April 17, 2012 on DD-1 & Chandana TV (312 episodes).',
  },
  {
    id: 'divya-ashirvada-television',
    year: 'Daily · 7-Day',
    eraLabel: 'Christian Reflection & Prayer Tower Ministry',
    title: '"Divya Asheervada – Chinthana Manthana" — Janatha Kannada & MYTRI Prayer Tower',
    summary:
      'Aired on Janata Kannada News Channel (Janatha Kannada News Channel) for 750 episodes broadcast daily from 6:30 AM to 7:00 AM, continuing as the 7-day "Divya Asheervada – Chinthana Manthana" programme alongside MYTRI Prayer Tower ministry for spiritual reflection and prayer support.',
    impactFigure: '750 Eps · 7-Day',
    impactContext: 'Janatha Kannada News Channel (Daily 6:30–7:00 AM · 7-day programme) & MYTRI Prayer Tower',
    imageSrc: 'assets/aistudio/Voice_recording_d95b4d65.jpeg',
    imageAlt: 'Mr. Edward Sham Prasad leading script direction and broadcast preparation',
    figureCaption: 'Fig. 6 — "Divya Asheervada – Chinthana Manthana" on Janatha Kannada News Channel & MYTRI Prayer Tower.',
    objectPosition: 'top',
  },
];

export interface MediaArchivePillar {
  id: 'stage' | 'television' | 'telefilm';
  pillarLabel: string;
  title: string;
  metric: string;
  venuesOrNetwork: string;
  description: string;
}

export const MEDIA_ARCHIVE_PILLARS: MediaArchivePillar[] = [
  {
    id: 'stage',
    pillarLabel: '01 · Stage Mega-Events',
    title: 'Kalamandira Mysuru / Mandya & Bengaluru',
    metric: '1996 Onward',
    venuesOrNetwork: 'Auditorium Plays & Sound-and-Light',
    description:
      'Large-scale Gospel plays staged at the Kalamandira auditoriums in Mysuru and Mandya alongside landmark Sound-and-Light productions in Bengaluru.',
  },
  {
    id: 'television',
    pillarLabel: '02 · Television',
    title: '"Rabbi" & "Divya Ashirvada"',
    metric: '312 & 750 Eps',
    venuesOrNetwork: 'Doordarshan (DD-1), Chandana & Janata Kannada',
    description:
      '"Rabbi" aired 312 episodes (~4 years, Sat–Sun 7:30–8:00 PM) on DD-1 & Chandana; "Divya Ashirvada" aired 750 daily episodes (6:30–7:00 AM) on Janata Kannada News Channel.',
  },
  {
    id: 'telefilm',
    pillarLabel: '03 · Tele-Film',
    title: '"Eradu Savira Varshagala Hinde"',
    metric: '165 Mins',
    venuesOrNetwork: 'Full-Length Bible Tele-Film · 2008–2009',
    description:
      'A 165-minute feature-length biblical tele-film ("Two Thousand Years Ago") depicting the life and redemptive message of Lord Jesus Christ.',
  },
];

export interface MediaCentreCategoryItem {
  id:
    | 'official-videos'
    | 'audio-programmes'
    | 'stage-productions'
    | 'television-programmes'
    | 'future-audio-book-releases';
  indexNumber: string;
  title: string;
  badge: string;
  summary: string;
  details: string[];
  actionLabel: string;
  actionHref?: string;
  inquiryMode?: ContactRequestTypeKey;
  inquirySubject?: string;
  contactEmail: string;
}

export const MEDIA_CENTRE_SECTIONS: MediaCentreCategoryItem[] = [
  {
    id: 'official-videos',
    indexNumber: '01',
    title: 'Official Videos',
    badge: '11 Verified Broadcasts',
    summary:
      'Verified official YouTube broadcasts, serial clippings, and programme recordings of MYTRI CREATIONS C R C TRUST (R), playable directly inside our website.',
    details: [
      'Includes verified recordings from RABBI, Divya Ashirvada, Satya Veda, and church felicitation events',
      'Connected to our official YouTube channel: youtube.com/@EdwardShamprasad',
    ],
    actionLabel: 'Watch Official Videos',
    actionHref: '#videos',
    contactEmail: OFFICIAL_DOMAIN_EMAILS.media.email,
  },
  {
    id: 'audio-programmes',
    indexNumber: '02',
    title: 'Audio Programmes',
    badge: '5–10 Min Kannada Episodes',
    summary:
      'High-quality Kannada audio programmes recording the writings of Christian authors as short 5–10 minute episodes for release through our official website and official YouTube channel.',
    details: [
      'Structured into accessible 5–10 minute episodes for devotional listening and sharing',
      'Preserving and sharing enduring Christian literature in Kannada',
    ],
    actionLabel: 'View Religious Activities',
    actionHref: '#vision-mission',
    contactEmail: OFFICIAL_DOMAIN_EMAILS.audiobooks.email,
  },
  {
    id: 'stage-productions',
    indexNumber: '03',
    title: 'Stage Productions',
    badge: 'Since 1996 · Sound & Light',
    summary:
      'Historic Kalamandira auditorium plays in Mysuru and Mandya, large-scale Bengaluru Sound & Light shows, and the upcoming Kannada production Vijayavantharu (Victorious Ones).',
    details: [
      'Combining dramatic storytelling, music, and stage visuals to proclaim the Gospel',
      'Original stage photography archived in the Ministry in Pictures gallery',
    ],
    actionLabel: 'View Stage Photographs',
    actionHref: '#gallery',
    contactEmail: OFFICIAL_DOMAIN_EMAILS.media.email,
  },
  {
    id: 'television-programmes',
    indexNumber: '04',
    title: 'Television Programmes',
    badge: '312 & 750 Episodes · 165-Min Film',
    summary:
      'Nearly three decades of Christian Kannada television outreach across Doordarshan (DD-1), Chandana, and Janata Kannada News Channel.',
    details: [
      'RABBI: 312 episodes (~4 years, Sat–Sun 7:30–8:00 PM) on DD-1 & Chandana',
      'Divya Ashirvada: 750 daily episodes (6:30–7:00 AM) on Janata Kannada News Channel',
      'Eradu Savira Varshagala Hinde: 165-minute feature-length Bible tele-film (2009)',
    ],
    actionLabel: 'Explore Broadcast Legacy',
    actionHref: '#legacy',
    contactEmail: OFFICIAL_DOMAIN_EMAILS.media.email,
  },
  {
    id: 'future-audio-book-releases',
    indexNumber: '05',
    title: 'Future Audio Book Releases',
    badge: 'Author & Copyright Permissions',
    summary:
      'Christian writers, researchers, and copyright holders are invited to contact Mytri Creations and grant permission to convert their books into Kannada audio format without any production cost to them.',
    details: [
      'Zero production cost to Christian authors, researchers, and copyright holders',
      'Expanding access so valuable Christian resources reach wider Kannada-speaking audiences',
    ],
    actionLabel: 'Contact for Audio Book Permission',
    inquiryMode: 'general',
    inquirySubject: 'Permission / Inquiry — Future Kannada Audio Book Releases',
    contactEmail: OFFICIAL_DOMAIN_EMAILS.audiobooks.email,
  },
];

export interface OfficeBearerMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  phone: string;
  imageSrc: string;
  imageAlt: string;
  credentials?: string;
  bio: string;
  highlights?: string[];
}

export interface TrusteeMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  imageSrc: string;
  imageAlt: string;
}

export const EXECUTIVE_OFFICE_BEARERS: OfficeBearerMember[] = [
  {
    id: 'president-edward-sham-prasad',
    initials: 'ESP',
    name: 'Mr. Edward Sham Prasad',
    role: 'President',
    phone: '+91 96111 28551',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.34__2__c824ef2e.jpeg',
    imageAlt: 'Mr. Edward Sham Prasad reading Scripture at studio dedication',
    credentials: 'M.A. in Drama and Arts · University of Mysore',
    bio: 'Founder & visionary leader with an M.A. in Drama and Arts from the prestigious University of Mysore. Spearheaded mega stage productions including "Yeradu Savira Varshagala Hinde" (the story of Jesus Christ staged as a mega event) and 312 episodes of the acclaimed "Rabbi" Bible-based social drama serial.',
    highlights: [
      'M.A. in Drama and Arts, University of Mysore',
      'Directed mega event "Yeradu Savira Varshagala Hinde" & 312 episodes of "Rabbi"',
    ],
  },
  {
    id: 'secretary-sunil-samuel',
    initials: 'SS',
    name: 'Rev. Dr. Sunil Samuel',
    role: 'Secretary',
    phone: '+91 87100 49094',
    imageSrc: '',
    imageAlt: 'Portrait of Rev. Dr. Sunil Samuel, Secretary',
    credentials: 'Trust Administration & Pastoral Outreach',
    bio: 'Stewards Trust correspondence, program scheduling with churches and educational institutions, statutory governance records, and ministry coordination across Karnataka.',
  },
  {
    id: 'treasurer-manual-karunakara',
    initials: 'MK',
    name: 'Sri. Manual Karunakara',
    role: 'Treasurer',
    phone: '+91 97401 24240',
    imageSrc: '',
    imageAlt: 'Portrait of Sri. Manual Karunakara, Treasurer',
    credentials: 'Financial Stewardship & Trust Accounts',
    bio: 'Oversees charitable Trust financial governance, annual accounting compliance, production stewardship, and transparent stewardship of ministry resources.',
  },
];

export const BOARD_OF_TRUSTEES: TrusteeMember[] = [
  {
    id: 'trustee-augustin-jai-kumar',
    initials: 'AJ',
    name: 'Ps. Augustin Jai Kumar',
    role: 'Trustee',
    imageSrc: '',
    imageAlt: 'Portrait of Ps. Augustin Jai Kumar, Trustee',
  },
  {
    id: 'trustee-vinodh-kalpal',
    initials: 'VK',
    name: 'Ps. Vinodh Kalpal',
    role: 'Trustee',
    imageSrc: '',
    imageAlt: 'Portrait of Ps. Vinodh Kalpal, Trustee',
  },
  {
    id: 'trustee-cynthia-stephen',
    initials: 'CS',
    name: 'Mrs. Cynthia Stephen',
    role: 'Trustee',
    imageSrc: '',
    imageAlt: 'Portrait of Mrs. Cynthia Stephen, Trustee',
  },
  {
    id: 'trustee-vijay-kalpal',
    initials: 'VK',
    name: 'Mr. Vijay Kalpal',
    role: 'Trustee',
    imageSrc: '',
    imageAlt: 'Portrait of Mr. Vijay Kalpal, Trustee',
  },
];

export interface OutreachMissionCard {
  id: string;
  editorialIndex: string;
  reference: string;
  title: string;
  description: string;
}

export const VISION_BANNER = {
  heading: 'Our Vision',
  quote: 'To proclaim the holistic Gospel through Drama, Cultural Programs, and Counselling.',
  registrationNote:
    'Registered as "Mytri Creations Cultural, Religious and Counselling Trust".',
};

export interface OfficialObjectiveItem {
  id: 'religious-activities' | 'cultural-activities' | 'counselling-services';
  indexNumber: string;
  badge: string;
  title: string;
  leadStatement: string;
  summary: string;
  highlights: string[];
  closingStatement: string;
}

export const OFFICIAL_OBJECTIVES: OfficialObjectiveItem[] = [
  {
    id: 'religious-activities',
    indexNumber: '01',
    badge: 'Highest Priority · Kannada Christian Audio Literature',
    title: 'Religious Activities',
    leadStatement:
      'Mytri Creations is committed to preserving and sharing valuable Kannada Christian literature by producing high-quality audio programmes.',
    summary:
      'Through dedicated studio recording and editorial stewardship, enduring Kannada Christian writings are thoughtfully prepared so believers everywhere can listen to sound Biblical teaching in accessible audio form.',
    highlights: [
      'Books written by Christian authors will be converted into professionally recorded audio programmes.',
      'Each book will be released as short episodes (approximately 5–10 minutes).',
      'Episodes will be published through the official website and the official Mytri Creations YouTube Channel.',
      'This ministry is intended to help believers listen to valuable Christian literature anytime and anywhere.',
    ],
    closingStatement:
      'Preserving faithful Kannada Christian books as lasting audio resources for generations to hear and grow in the Word.',
  },
  {
    id: 'cultural-activities',
    indexNumber: '02',
    badge: 'Proclaiming the Second Coming of Christ',
    title: 'Cultural Activities',
    leadStatement:
      'MYTRI CREATIONS is committed to proclaiming the message of the Second Coming of our Lord Jesus Christ through creative Christian arts.',
    summary:
      'With nearly three decades of theatrical and broadcast experience, the Trust unites reverence, scriptural fidelity, and artistic discipline across six distinct cultural formats:',
    highlights: [
      'Sound & Light Shows',
      'Stage Dramas',
      'Music Programmes',
      'Dance Performances',
      'Creative Christian Productions',
      'Multimedia Presentations',
    ],
    closingStatement:
      'Every cultural programme is intended to strengthen Biblical faith, encourage Christian believers, and help audiences understand the teachings of the Bible concerning the Second Coming of Jesus Christ.',
  },
  {
    id: 'counselling-services',
    indexNumber: '03',
    badge: 'Compassionate Biblical & Family Guidance',
    title: 'Counselling Services',
    leadStatement:
      'Mytri Creations seeks to establish a dedicated counselling ministry offering compassionate Christian guidance rooted in Scripture.',
    summary:
      'The ministry aims to support individuals and families facing social, emotional, family, and spiritual challenges through prayerful, confidential Christian guidance across seven core areas:',
    highlights: [
      'Biblical Counselling',
      'Family Counselling',
      'Marriage Guidance',
      'Youth Guidance',
      'Emotional Encouragement',
      'Spiritual Support',
      'Personal Guidance based on Biblical principles',
    ],
    closingStatement:
      'All sessions offer spiritual and Biblical encouragement in a confidential pastoral setting, without making medical or psychological treatment claims.',
  },
];

export const AUTHORS_RESEARCHERS_INVITATION = {
  eyebrow: 'Authors & Researchers Invitation',
  title: 'Authors & Researchers Invitation',
  invitationLead:
    'We warmly invite Christian writers, researchers, publishers, and copyright holders to contact Mytri Creations and grant permission for their books to be converted into audio programmes.',
  noCostPledge:
    'Where permission is granted, Mytri Creations intends to produce these audio recordings without charging any production cost, so valuable Christian literature can reach a wider audience and become a lasting spiritual resource.',
  ctaLabel: 'Contact for Audio Book Permission',
};

export interface UpcomingMegaEventData {
  lang: 'en' | 'kn';
  badge: string;
  sectionEyebrow: string;
  homeHeading: string;
  programsHeading: string;
  title: string;
  scriptureQuote: string;
  scriptureReference: string;
  dateLabel: string;
  date: string;
  timeLabel: string;
  time: string;
  venueLabel: string;
  venue: string;
  prayerRequestHeading: string;
  prayerRequestNote: string;
  posterSrc: string;
  posterAlt: string;
  posterWidth: number;
  posterHeight: number;
  whatsappPrayerGroupUrl: string;
  whatsappPrayerGroupLabel: string;
  registerCtaLabel: string;
  registerSubject: string;
  supportCtaLabel: string;
  supportSubject: string;
  passesInfoLabel: string;
  donateLabel: string;
  phones: string[];
  donateEmail: string;
}

export const UPCOMING_MEGA_EVENT: UpcomingMegaEventData = {
  lang: 'en',
  badge: 'UPCOMING MEGA PROGRAM',
  sectionEyebrow: 'Next Program · Upcoming Event',
  homeHeading: 'Next Program — The Victorious (Sound and Light Live Show)',
  programsHeading: 'Featured Event & Upcoming Program',
  title: 'The Victorious (Sound and Light Live Show)',
  scriptureQuote: '“Behold I am coming soon”',
  scriptureReference: 'Rev. 22:12',
  dateLabel: 'Date',
  date: '09/01/2027 (Saturday)',
  timeLabel: 'Time',
  time: '5:00 pm to 8:00 pm',
  venueLabel: 'Venue',
  venue: 'Karnataka Kala Mandira, Mysore',
  prayerRequestHeading: 'Prayer Request',
  prayerRequestNote:
    'We kindly request your earnest prayers for the success of this program, the entire team, and that many lives will be touched and blessed through this ministry.',
  posterSrc: 'assets/aistudio/IMG-20261219-WA0028_b450e0fd.jpg',
  posterAlt:
    'The Victorious (Sound and Light Live Show) — Behold I am coming soon, Rev. 22:12. Date: 09/01/2027 (Saturday), Time: 5:00 pm to 8:00 pm, Venue: Karnataka Kala Mandira, Mysore.',
  posterWidth: 1280,
  posterHeight: 720,
  whatsappPrayerGroupUrl:
    'https://chat.whatsapp.com/CZGqKiSofKgLA5T5YOKu1w?s=cl&p=a&iam=2',
  whatsappPrayerGroupLabel: 'Join Daily Prayer Group',
  registerCtaLabel: 'Register / Contact for Passes',
  registerSubject: 'The Victorious (Sound and Light Live Show) — Pass Registration & Inquiry',
  supportCtaLabel: 'Support / Donate',
  supportSubject: 'Support / Donate — The Victorious (09/01/2027)',
  passesInfoLabel: 'Passes / Info:',
  donateLabel: 'Donate:',
  phones: [TRUST_REGISTRY.secondaryPhone, TRUST_REGISTRY.phone],
  donateEmail: OFFICIAL_DOMAIN_EMAILS.donate.email,
};

export const UPCOMING_MEGA_EVENT_KN: UpcomingMegaEventData = {
  lang: 'kn',
  badge: 'ಮುಂದಿನ ಬೃಹತ್ ಕಾರ್ಯಕ್ರಮ',
  sectionEyebrow: 'ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮ · Upcoming Event',
  homeHeading: 'ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮ — ಜಯಶಾಲಿಗಳು (ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಲೈವ್ ಶೋ)',
  programsHeading: 'ಮುಂದಿನ ಬೃಹತ್ ಕಾರ್ಯಕ್ರಮ — ಪೂರ್ಣ ವಿವರಗಳು',
  title: 'ಜಯಶಾಲಿಗಳು (ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಲೈವ್ ಶೋ)',
  scriptureQuote: '“ಇಗೋ ನಾನು ಬೇಗನೆ ಬರುತ್ತೇನೆ”',
  scriptureReference: 'ಪ್ರಕಟಣೆ: 22:12',
  dateLabel: 'ದಿನಾಂಕ',
  date: '09/01/2027 (ಶನಿವಾರ)',
  timeLabel: 'ಸಮಯ',
  time: 'ಸಂಜೆ 5:00 ರಿಂದ 8:00 ರವರೆಗೆ',
  venueLabel: 'ಸ್ಥಳ',
  venue: 'ಕರ್ನಾಟಕ ಕಲಾ ಮಂದಿರ, ಮೈಸೂರು',
  prayerRequestHeading: 'ಪ್ರಾರ್ಥನಾ ಮನವಿ',
  prayerRequestNote:
    'ಈ ಕಾರ್ಯಕ್ರಮದ ಯಶಸ್ಸಿಗಾಗಿ, ಇಡೀ ತಂಡಕ್ಕಾಗಿ ಹಾಗೂ ಈ ಸೇವೆಯ ಮೂಲಕ ಅನೇಕರ ಜೀವನಗಳು ಆಶೀರ್ವದಿಸಲ್ಪಡುವಂತೆ ನಿಮ್ಮ ನಿರಂತರ ಪ್ರಾರ್ಥನೆಗಳನ್ನು ನಾವು ವಿನಂತಿಸುತ್ತೇವೆ.',
  posterSrc: 'assets/aistudio/1797676685474_19e8d25a.png',
  posterAlt:
    'ಜಯಶಾಲಿಗಳು (ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಲೈವ್ ಶೋ) — ಇಗೋ ನಾನು ಬೇಗನೆ ಬರುತ್ತೇನೆ, ಪ್ರಕಟಣೆ: 22:12. ದಿನಾಂಕ: 09/01/2027 (ಶನಿವಾರ), ಸಮಯ: ಸಂಜೆ 5:00 ರಿಂದ 8:00 ರವರೆಗೆ, ಸ್ಥಳ: ಕರ್ನಾಟಕ ಕಲಾ ಮಂದಿರ, ಮೈಸೂರು.',
  posterWidth: 1344,
  posterHeight: 756,
  whatsappPrayerGroupUrl:
    'https://chat.whatsapp.com/CZGqKiSofKgLA5T5YOKu1w?s=cl&p=a&iam=2',
  whatsappPrayerGroupLabel: 'ಪ್ರತಿದಿನದ ಪ್ರಾರ್ಥನಾ ಗುಂಪಿಗೆ ಸೇರಿ',
  registerCtaLabel: 'ಪಾಸ್‌ಗಳಿಗಾಗಿ ಸಂಪರ್ಕಿಸಿ / ನೋಂದಾಯಿಸಿ',
  registerSubject:
    'ಜಯಶಾಲಿಗಳು (The Victorious) — ಪಾಸ್‌ಗಳ ನೋಂದಣಿ ಮತ್ತು ವಿಚಾರಣೆ (09/01/2027)',
  supportCtaLabel: 'ಸಹಕಾರ ನೀಡಿ / ದೇಣಿಗೆ',
  supportSubject: 'Support / Donate — ಜಯಶಾಲಿಗಳು / The Victorious (09/01/2027)',
  passesInfoLabel: 'ಪಾಸ್‌ಗಳು / ಮಾಹಿತಿ:',
  donateLabel: 'ದೇಣಿಗೆ:',
  phones: [TRUST_REGISTRY.secondaryPhone, TRUST_REGISTRY.phone],
  donateEmail: OFFICIAL_DOMAIN_EMAILS.donate.email,
};

export interface DonationPurposeOption {
  value: string;
  label: string;
}

export const DONATION_DATA = {
  eyebrow: 'Official UPI Contribution · Canara Bank',
  heading: 'Support Our Ministry / Donate',
  subheading:
    'Partner voluntarily with Mytri Creations Cultural, Religious and Counselling Trust to support Gospel outreach, Kannada Christian audio literature, stage productions, and compassionate counselling services.',
  bankName: 'Canara Bank · BHIM UPI',
  upiId: 'mytricreations1009@canara',
  qrImageSrc: 'assets/aistudio/mytricreations1009_canara_4aa4b73d.png',
  qrImageAlt:
    'Official Canara Bank BHIM UPI QR code for Mytri Creations Trust — UPI ID: mytricreations1009@canara',
  qrWidth: 1131,
  qrHeight: 1600,
  scanNote:
    'Scan with GPay, PhonePe, Paytm, or any BHIM UPI app to donate directly to Mytri Creations Trust.',
  receiptEmail: OFFICIAL_DOMAIN_EMAILS.donate.email,
  whatsappNumberDisplay: '+91 91801 49293',
  purposes: [
    { value: 'General Donation', label: 'General Donation' },
    { value: "Event Pass – 'Jayashaligalu'", label: "Event Pass – 'Jayashaligalu'" },
    { value: 'Sponsor a Program', label: 'Sponsor a Program' },
  ] satisfies DonationPurposeOption[],
  eventPassPurposeValue: "Event Pass – 'Jayashaligalu'",
  eventPassContextLabel: 'Selected Event',
  eventPassContextDetails: 'Jayashaligalu — 09/01/2027, Karnataka Kala Mandira, Mysuru',
};

export const SIGNATURE_MEGA_EVENT = {
  eyebrow: 'Upcoming Signature Multi-Media Production',
  title: 'Vijayavantharu (Victorious Ones)',
  subtitle: 'Live Multi-Media Kannada Production · Sound, Light & Large-Screen Visuals',
  description:
    'Presented entirely in Kannada for churches and Christian institutions across Karnataka, Vijayavantharu (Victorious Ones) combines live and recorded voice and music with large-screen stage visuals to proclaim the holistic Gospel. Currently in dialogue and voice-over recording alongside actor rehearsals, this production marks a renewed chapter—having prayerfully overcome health challenges during the COVID period, the Trust is launching this new venture in faith.',
  disciplines: [
    'Presented entirely in Kannada for churches and Christian institutions across Karnataka',
    'Combines live and recorded voice and music with large-screen stage visuals',
    'Currently in dialogue / voice-over recording and actor rehearsals',
    'Launched in prayerful faith after overcoming health challenges during the COVID period',
  ],
  imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.42__2__2633b3e6.jpeg',
  imageAlt:
    'Official invitation for Mytri Creations Sound and Light Program The Victorious and studio dedication',
  imageCaption: 'Official Announcement — Sound & Light Program "THE VICTORIOUS" (Vijayavantharu)',
};

export const CORE_OUTREACH_CARDS: OutreachMissionCard[] = [
  {
    id: 'rural-urban-outreach',
    editorialIndex: '01',
    reference: 'Churches · Campuses · Communities',
    title: 'Rural, Urban & Institutional Outreach',
    description:
      'Live performances in churches, educational institutions, and both rural and urban communities, teaching practical biblical living.',
  },
  {
    id: 'preparing-for-eternity',
    editorialIndex: '02',
    reference: 'Hebrews 12:26',
    title: 'Preparing for Eternity (Hebrews 12:26)',
    description:
      'Presenting the message of the Second Coming of Lord Jesus Christ through powerful dramatic portrayals of Heaven, Hell, and Judgement Day.',
  },
  {
    id: 'real-life-testimonies',
    editorialIndex: '03',
    reference: 'Scripture & Living Witness',
    title: 'Real-Life Believer Testimonies',
    description:
      'Carefully crafted scripts rooted in Scripture and real-life stories of believers, demonstrating that our attitudes and choices carry eternal consequences and serve as a living witness.',
  },
];

export interface CoreMinistryWingCard {
  id: 'cultural-sound-light' | 'digital-library-audiobooks' | 'online-counselling-centre';
  indexNumber: string;
  subtitle: string;
  title: string;
  description: string;
  highlights: string[];
  contactEmail: string;
  inquiryMode: ContactRequestTypeKey;
  inquirySubject: string;
  ctaLabel: string;
}

export const THREE_CORE_MINISTRY_WINGS: CoreMinistryWingCard[] = [
  {
    id: 'cultural-sound-light',
    indexNumber: '01',
    subtitle: 'Kannada & English Dramas · Music & Dance',
    title: 'Cultural & Sound & Light Ministry',
    description:
      'Creative Christian outreach presenting Kannada & English stage dramas, large-scale Sound & Light shows, music, and dance programmes.',
    highlights: [
      'Kannada & English biblical and social stage dramas',
      'Large-scale Sound & Light shows for civic and church gatherings',
      'Music and dance presentations proclaiming the Gospel',
    ],
    contactEmail: OFFICIAL_DOMAIN_EMAILS.media.email,
    inquiryMode: 'program',
    inquirySubject: 'Cultural & Sound & Light Ministry Program Inquiry',
    ctaLabel: 'Inquire About Cultural & Sound & Light',
  },
  {
    id: 'digital-library-audiobooks',
    indexNumber: '02',
    subtitle: 'Kannada & English Digitisation & Audio',
    title: 'Digital Christian Literature Library & Audiobooks',
    description:
      'Digitisation of valuable Kannada & English Christian books and high-quality audio recordings so enduring Christian literature remains freely accessible.',
    highlights: [
      'Digitisation of rare and foundational Kannada & English Christian books',
      'Professionally recorded Christian audiobook episodes',
      'Partnering with authors and copyright holders at zero production cost',
    ],
    contactEmail: OFFICIAL_DOMAIN_EMAILS.audiobooks.email,
    inquiryMode: 'general',
    inquirySubject: 'Digital Christian Literature Library & Audiobooks Inquiry',
    ctaLabel: 'Inquire About Digital Library & Audiobooks',
  },
  {
    id: 'online-counselling-centre',
    indexNumber: '03',
    subtitle: 'Accessible Care for All Communities',
    title: 'Online Counselling Centre',
    description:
      'Providing accessible emotional, family, relationship, and spiritual counselling for individuals and families across all communities.',
    highlights: [
      'Emotional encouragement and family counselling support',
      'Relationship guidance and marriage strengthening',
      'Compassionate spiritual counselling open to all communities',
    ],
    contactEmail: OFFICIAL_DOMAIN_EMAILS.counselling.email,
    inquiryMode: 'counselling',
    inquirySubject: 'Online Counselling Centre Session Request',
    ctaLabel: 'Request Online Counselling',
  },
];

export const PILLAR_FILTERS: Array<{ key: MinistryPillarKey; label: string }> = [
  { key: 'all', label: 'All Pillars' },
  { key: 'drama', label: 'Drama & Stage' },
  { key: 'cultural', label: 'Cultural Programs' },
  { key: 'television', label: 'Television Media' },
  { key: 'counselling', label: 'Pastoral Counselling' },
];

export const MINISTRY_PROGRAMS: MinistryProgram[] = [
  {
    id: 'sacred-drama',
    pillar: 'drama',
    pillarLabel: 'Drama & Stage',
    editorialIndex: '01',
    title: 'Biblical & Contemporary Stage Dramas',
    audience: 'Churches · Conventions · Civic Auditoriums',
    description:
      'Full-length theatrical productions and dramatic monologues addressing redemption, family reconciliation, moral integrity, and watchfulness for Christ’s Second Coming.',
    highlights: [
      'Original repertoire of Scripture-rooted stage plays',
      'Touring ensemble available for parish anniversaries & conventions',
      'Youth dramatic workshops cultivating reverent storytelling',
    ],
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.08_57307f33.jpeg',
    imageAlt: 'Archival biblical stage drama tableau performed by Mytri Creations Trust',
    figureCaption: 'Stage Repertoire · Touring & Parish Productions',
  },
  {
    id: 'cultural-programs',
    pillar: 'cultural',
    pillarLabel: 'Cultural Programs',
    editorialIndex: '02',
    title: 'Cultural Harmony & Heritage Gatherings',
    audience: 'Universities · Families · Local Communities',
    description:
      'Dignified cultural showcases integrating classical music, folk idioms, choral arrangements, and reflective spoken word to present the holistic Gospel with cultural sensitivity.',
    highlights: [
      'Seasonal Christmas, Passion Week & Thanksgiving cultural evenings',
      'Campus value-education and youth purpose forums',
      'Inter-generational music and literary heritage programs',
      'Creating and sharing Reels, short dramas, and meaningful creative content on social media platforms',
    ],
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.02_d6336cc4.jpeg',
    imageAlt: 'Synchronized cultural ensemble presentation on stage by Mytri Creations Trust',
    figureCaption: 'Cultural Assemblies · Regional & Campus Outreach',
  },
  {
    id: 'television-outreach',
    pillar: 'television',
    pillarLabel: 'Television Media',
    editorialIndex: '03',
    title: 'Television Broadcasts & Tele-Dramas',
    audience: 'Households · Satellite & Digital Viewers',
    description:
      'High-integrity television programs, short narrative films, and doctrinal conversations designed to bring hope, moral clarity, and spiritual encouragement into everyday homes.',
    highlights: [
      'Weekly devotional and family-values television broadcasts',
      'Scripted tele-dramas addressing contemporary spiritual struggles',
      'Archival broadcast library for church study groups',
    ],
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.19__1__9ab1bd55.jpeg',
    imageAlt: 'On-set television camera crew and cast filming indoor serial scenes',
    figureCaption: 'Broadcast Wing · Studio & Narrative Tele-Films',
  },
  {
    id: 'pastoral-counselling',
    pillar: 'counselling',
    pillarLabel: 'Pastoral Counselling',
    editorialIndex: '04',
    title: 'Confidential Christian & Family Counselling',
    audience: 'Individuals · Couples · Youth · Bereaved Families',
    description:
      'Compassionate, confidential one-on-one and family care sessions integrating biblical wisdom with attentive listening to restore peace, purpose, and resilience.',
    highlights: [
      'Pre-marital preparation and marriage restoration sessions',
      'Youth identity, anxiety, and vocational discernment guidance',
      'In-person sanctuary study and scheduled telephone/video care',
    ],
    imageSrc: '',
    imageAlt: 'Archival frame for Confidential Christian & Family Counselling',
    figureCaption: 'Counselling Wing · Private & Confidential Care',
  },
];

export type ContactRequestTypeKey =
  | 'program'
  | 'counselling'
  | 'volunteer'
  | 'partnership'
  | 'general';

export interface CounsellingFocusArea {
  id: 'family' | 'youth' | 'recovery';
  title: string;
  subtitle: string;
  description: string;
}

export const RELIGIOUS_AUDIO_LITERATURE = {
  eyebrow: 'Religious Activities · Kannada Audio Programmes',
  title: 'Kannada Christian Audio Literature & Author Permissions',
  description:
    'Mytri Creations is committed to preserving and sharing valuable Kannada Christian literature by producing high-quality audio programmes released as short episodes (approximately 5–10 minutes) through the official website and the official Mytri Creations YouTube Channel, so believers can listen anytime and anywhere.',
  authorInvitation:
    'Christian writers, researchers, publishers, and copyright holders are warmly invited to contact Mytri Creations and grant permission to convert their books into audio programmes without charging any production cost, so valuable Christian literature can reach a wider audience and become a lasting spiritual resource.',
};

export const COUNSELLING_SECTION_DATA = {
  eyebrow: '04 · Counselling & Community Care',
  heading: 'Counselling & Guidance for Peaceful Living',
  subheading:
    'Biblical counselling, family counselling, marriage and youth guidance, emotional encouragement, and spiritual support.',
  urgentNeedParagraph:
    'In an era shaped by rapid social change, academic and workplace pressures, and shifting family dynamics, many individuals and households face social, emotional, family, and spiritual challenges. Mytri Creations seeks to establish a counselling ministry that supports individuals, couples, youth, and families through compassionate Christian guidance.',
  counsellingCentreGoal:
    'Our vision is to establish a dedicated Counselling Centre providing Biblical Counselling, Family Counselling, Marriage Guidance, Youth Guidance, Emotional Encouragement, Spiritual Support, and Personal Guidance based on Biblical principles.',
  confidentialityNote:
    'All counselling conversations and personal disclosures are treated with strict pastoral confidentiality by our Trust counsellors, providing spiritual support and Biblical guidance without making medical or psychological treatment claims.',
  servicesList: [
    'Biblical Counselling',
    'Family Counselling',
    'Marriage Guidance',
    'Youth Guidance',
    'Emotional Encouragement',
    'Spiritual Support',
    'Personal Guidance based on Biblical principles',
  ],
  imageSrc: '',
  imageAlt: 'Pastoral Care and Biblical Counselling Ministry — Mytri Creations Trust',
  imageCaption: 'Pastoral Care · Biblical & Family Counselling Services',
  focusAreas: [
    {
      id: 'family',
      title: 'Family & Marriage Guidance',
      subtitle: 'Family counselling & marriage guidance in Scripture',
      description:
        'Supporting couples and households facing communication breakdown or relational strain with Biblical Counselling, Family Counselling, and Marriage Guidance that nurture peace and mutual respect at home.',
    },
    {
      id: 'youth',
      title: 'Youth & Personal Guidance',
      subtitle: 'Personal guidance based on Biblical principles',
      description:
        'Helping young people and individuals navigate life decisions, social pressures, and uncertainty through Youth Guidance and Personal Guidance based on Biblical principles.',
    },
    {
      id: 'recovery',
      title: 'Emotional Encouragement & Spiritual Support',
      subtitle: 'Compassionate Christian encouragement anchored in Scripture',
      description:
        'Offering attentive listening, prayerful Emotional Encouragement, and Spiritual Support for individuals and families walking through personal, social, or spiritual trials.',
    },
  ] as CounsellingFocusArea[],
};

export interface ContactRequestOption {
  key: ContactRequestTypeKey;
  label: string;
  shortLabel: string;
  description: string;
  messagePlaceholder: string;
  directEmail: string;
}

export const CONTACT_REQUEST_TYPES: ContactRequestOption[] = [
  {
    key: 'program',
    label: 'Invite Us for a Sound & Light / Drama Program',
    shortLabel: 'Program Invitation',
    description:
      'Invite our ensemble for "Vijayavantharu (Victorious Ones)", biblical stage dramas, or church and institutional outreach across Karnataka.',
    messagePlaceholder:
      'Share preferred dates, venue capacity, city, language preference, and program goals.',
    directEmail: OFFICIAL_DOMAIN_EMAILS.media.email,
  },
  {
    key: 'counselling',
    label: 'Request Personal or Family Counselling',
    shortLabel: 'Counselling Request',
    description:
      'Arrange a confidential individual, youth, or family counselling conversation with our care team.',
    messagePlaceholder:
      'Share a brief overview of your situation and preferred days or times for a confidential session.',
    directEmail: OFFICIAL_DOMAIN_EMAILS.counselling.email,
  },
  {
    key: 'volunteer',
    label: 'Volunteer / Join Us',
    shortLabel: 'Volunteer / Join Us',
    description:
      'Serve alongside us as a writer, actor/performer, voice artist/reader, or qualified counsellor.',
    messagePlaceholder:
      'Share your area of gifting (writing, acting, voice reading, or counselling), experience, and city.',
    directEmail: OFFICIAL_DOMAIN_EMAILS.office.email,
  },
  {
    key: 'partnership',
    label: 'Church Partnership',
    shortLabel: 'Church Partnership',
    description:
      'Partner with Mytri Creations Trust as a local church to support drama outreach, media, and counselling.',
    messagePlaceholder:
      'Share your church name, pastor/leadership contact, and how your congregation would like to partner.',
    directEmail: OFFICIAL_DOMAIN_EMAILS.donate.email,
  },
  {
    key: 'general',
    label: 'General Inquiry / Support the Trust',
    shortLabel: 'General / Support',
    description:
      'Contact the Trust office regarding charitable stewardship, broadcast archives, or general questions.',
    messagePlaceholder:
      'Share how you would like to connect with or support Mytri Creations Cultural, Religious and Counselling Trust.',
    directEmail: OFFICIAL_DOMAIN_EMAILS.info.email,
  },
];

export interface JoinMinistryRoleCard {
  id: 'writers' | 'actors' | 'voice' | 'counsellors';
  title: string;
  description: string;
  actionHint?: string;
}

export const CHURCH_PARTNERSHIP_JOIN_DATA = {
  eyebrow: 'Church Partnership & Join Us',
  heading: 'Partner With Our Ministry & Serve Together',
  churchPartnershipNote:
    'Mytri Creations cannot accomplish all these activities single-handedly. We sincerely look forward to the active participation, cooperation, and partnership of Christian churches in fulfilling this mission.',
  supporterPartnershipNote:
    'We also warmly invite believers and supporters to partner with us through earnest prayer, financial support, and spreading the word about this ministry across their church and community networks.',
  inviteHeading: 'We Invite You to Join Us!',
  highlightedQuote: 'Your talents can become instruments in God’s hands!',
  roles: [
    {
      id: 'writers',
      title: 'Writers',
      description: 'Passionate about meaningful Christian literature',
    },
    {
      id: 'actors',
      title: 'Actors & Performers',
      description: 'Interested in drama and stage presentations',
    },
    {
      id: 'voice',
      title: 'Voice Artists & Readers',
      description:
        'Recording important and rare Kannada Christian books as audiobooks. Fluent Kannada readers with broadcast-quality voices are invited to send a short Kannada reading audio sample via WhatsApp to +91 96111 28551.',
      actionHint: 'WhatsApp audio sample: +91 96111 28551',
    },
    {
      id: 'counsellors',
      title: 'Qualified & Experienced Counsellors',
      description: 'Willing to serve others',
    },
  ] as JoinMinistryRoleCard[],
};

export interface MinistryGallerySlot {
  id: string;
  slotNumber: string;
  category: string;
  title: string;
  description: string;
  aspectHint: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: 'center' | 'top';
}

export interface UploadedGalleryPhoto {
  id: string;
  category: string;
  title: string;
  caption?: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: 'center' | 'top';
  objectFit?: 'cover' | 'contain';
  verified: boolean;
}

export const MINISTRY_GALLERY_DATA = {
  eyebrow: 'Ministry in Pictures',
  heading: 'Ministry in Pictures',
  subheading:
    'Curated original photographs documenting the Trust’s stage history, Sound & Light ministry, television & drama productions, leadership, dedication events, and studio team.',
};

export const MINISTRY_GALLERY_SLOTS: MinistryGallerySlot[] = [
  {
    id: 'stage-drama-sound-light',
    slotNumber: '01',
    category: 'Theatrical Archive',
    title: 'Stage Drama & Sound and Light Program',
    description:
      'Placeholder slot for stage productions, Kalamandira auditorium gatherings, and "VICTORIOUS – JAYASHALIGALU" Sound and Light photography.',
    aspectHint: '4:3 Archival Landscape Frame',
    imageSrc: '',
    imageAlt: 'Stage Drama & Sound and Light Program photograph placeholder',
  },
  {
    id: 'edward-sham-prasad-leadership',
    slotNumber: '02',
    category: 'Trust Leadership',
    title: 'Mr. Edward Sham Prasad — Leadership',
    description:
      'Placeholder slot for photographs of Founder & Visionary Mr. Edward Sham Prasad guiding stage rehearsals, broadcasts, and Trust assemblies.',
    aspectHint: '4:3 Archival Landscape Frame',
    imageSrc: '',
    imageAlt: 'Mr. Edward Sham Prasad — Leadership photograph placeholder',
  },
  {
    id: 'churches-institutional-outreach',
    slotNumber: '03',
    category: 'Community & Parish Outreach',
    title: 'Churches & Institutional Outreach',
    description:
      'Placeholder slot for live performances and pastoral counselling outreach across churches, educational institutions, rural parishes, and urban congregations.',
    aspectHint: '4:3 Archival Landscape Frame',
    imageSrc: '',
    imageAlt: 'Churches & Institutional Outreach photograph placeholder',
  },
];

/**
 * Curated, non-duplicate original photographs of MYTRI CREATIONS C R C TRUST (R),
 * grouped only into categories directly supported by the uploaded photographs.
 */
export const VERIFIED_UPLOADED_PHOTOS: UploadedGalleryPhoto[] = [
  // History
  {
    id: 'history-nativity-shepherds-stage',
    category: 'History',
    title: 'Early Nativity & Shepherd Gospel Stage Play',
    caption: 'Archival stage presentation depicting shepherds, angels, and villagers.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.23.59_0fd8f3a8.jpeg',
    imageAlt: 'Archival photograph of an early Nativity and Shepherd stage drama',
    verified: true,
  },
  {
    id: 'history-nativity-manger-tableau',
    category: 'History',
    title: 'Archival Biblical Nativity Tableau on Stage',
    caption: 'Historic stage portrayal featuring Mary, Joseph, wise men, and shepherd costumes.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.08_57307f33.jpeg',
    imageAlt: 'Archival stage photograph of a Biblical Nativity tableau',
    verified: true,
  },

  // Stage Programmes
  {
    id: 'stage-cultural-dance-ensemble',
    category: 'Stage Programmes',
    title: 'Cultural Stage Ensemble Presentation',
    caption: 'Traditional stage choreography and cultural outreach presentation in auditorium.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.02_d6336cc4.jpeg',
    imageAlt: 'Nine women performing a synchronized cultural presentation on stage',
    verified: true,
  },

  // Sound & Light Shows
  {
    id: 'sound-light-victorious-invitation',
    category: 'Sound & Light Shows',
    title: 'Sound & Light Program "THE VICTORIOUS" Invitation',
    caption: 'Studio opening & dedication invitation (10th September 2026, Kuvempu Nagar, Mysuru).',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.42__2__2633b3e6.jpeg',
    imageAlt: 'Official Mytri Creations Sound and Light Program The Victorious invitation poster',
    objectFit: 'contain',
    verified: true,
  },
  {
    id: 'sound-light-brochure-worship',
    category: 'Sound & Light Shows',
    title: 'Presenting "THE VICTORIOUS" Programme Brochure',
    caption: 'Sharing the Sound & Light vision alongside worship music accompaniment.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.29__1__6cc4bb52.jpeg',
    imageAlt: 'Pastor presenting The Victorious programme brochure next to worship keyboardist',
    objectPosition: 'top',
    verified: true,
  },

  // Television Productions
  {
    id: 'tv-studio-associate-director-moses',
    category: 'Television Productions',
    title: 'Multi-Camera Indoor Studio Shoot with Associate Director Moses',
    caption: 'Diffused studio lighting rig and dual camera setup filming a panel discussion.',
    imageSrc: 'assets/aistudio/With_our_Associate_Director_Moses_def48d66.jpeg',
    imageAlt: 'Indoor television production with diffused studio lights and Associate Director Moses',
    verified: true,
  },
  {
    id: 'tv-indoor-dialogue-filming',
    category: 'Television Productions',
    title: 'On-Set Camera Crew & Cast Dialogue Filming',
    caption: 'Camera operator and lighting technicians recording an indoor household scene.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.19__1__9ab1bd55.jpeg',
    imageAlt: 'Indoor television set showing camera operator and cast during dialogue recording',
    verified: true,
  },
  {
    id: 'tv-outdoor-lighting-tripod-rig',
    category: 'Television Productions',
    title: 'Outdoor Serial Shoot — Camera & Halogen Lighting Setup',
    caption: 'Production crew operating camera tripod and outdoor lighting before cast ensemble.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.16__1__b7d3d759.jpeg',
    imageAlt: 'Outdoor television shoot with tripod camera, studio light, and cast',
    verified: true,
  },

  // Drama
  {
    id: 'drama-outdoor-social-ensemble',
    category: 'Drama',
    title: 'Outdoor Social Drama Ensemble Scene',
    caption: 'Cast members performing a contemporary social-issue dramatic scene.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.10__1__62dc771e.jpeg',
    imageAlt: 'Drama cast performing an outdoor social ensemble scene',
    verified: true,
  },
  {
    id: 'drama-outdoor-dialogue-action',
    category: 'Drama',
    title: 'Dramatic Scene Recording on Outdoor Location',
    caption: 'Performers enacting a central dramatic confrontation during serial production.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.10_e593a07d.jpeg',
    imageAlt: 'Cast acting out an outdoor dramatic confrontation scene',
    verified: true,
  },
  {
    id: 'drama-courtyard-location-scene',
    category: 'Drama',
    title: 'Outdoor Courtyard Dramatic Production',
    caption: 'Cast gathered around courtyard tree with camera framing and scene lighting.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.07_16658a40.jpeg',
    imageAlt: 'Outdoor courtyard filming of a drama sequence with lighting and tripods',
    verified: true,
  },

  // Leadership
  {
    id: 'leadership-edward-voice-direction',
    category: 'Leadership',
    title: 'Mr. Edward Sham Prasad Directing Script & Voice Session',
    caption: 'President Mr. Edward Sham Prasad reviewing dramatic script delivery with lapel microphone.',
    imageSrc: 'assets/aistudio/Voice_recording_d95b4d65.jpeg',
    imageAlt: 'Mr. Edward Sham Prasad directing a script and voice recording session indoors',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'leadership-edward-associate-moses',
    category: 'Leadership',
    title: 'Mr. Edward Sham Prasad with Associate Director Moses',
    caption: 'Leadership collaboration during studio production planning.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.23__1__30320410.jpeg',
    imageAlt: 'Associate Director Moses and President Mr. Edward Sham Prasad seated at studio desk',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'leadership-edward-scripture-reading',
    category: 'Leadership',
    title: 'Mr. Edward Sham Prasad Reading Scripture at Studio Dedication',
    caption: 'Opening Scripture reading during the dedication of the new recording studio.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.34__2__c824ef2e.jpeg',
    imageAlt: 'Mr. Edward Sham Prasad reading from the Bible during the studio dedication service',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'leadership-trust-leaders-front-table',
    category: 'Leadership',
    title: 'Trust Leaders & Pastors Standing in Fellowship',
    caption: 'President, pastors, and ministry leaders gathered together at the dedication table.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.36_6114d5cc.jpeg',
    imageAlt: 'Trust President and pastors standing together at the front table during dedication',
    objectPosition: 'top',
    verified: true,
  },

  // Events
  {
    id: 'events-studio-ribbon-readiness',
    category: 'Events',
    title: 'Studio Opening & Ribbon-Cutting Readiness (Sept 10, 2026)',
    caption: 'Pastors and family gathered at the decorated studio doorway prior to dedication.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.25__1__ed44dc5e.jpeg',
    imageAlt: 'Leaders and guests waiting outside the studio ribbon-cutting entrance',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'events-ribbon-cutting-moment',
    category: 'Events',
    title: 'Recording Studio Entrance Dedication & Ribbon Ceremony',
    caption: 'Dedicating the new Mytri Creations recording studio with prayer and Scripture.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.28_d762fc5e.jpeg',
    imageAlt: 'Dedication ribbon-cutting ceremony outside the blue Mytri Creations studio entrance',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'events-inauguration-address',
    category: 'Events',
    title: 'Studio Inauguration Address & Ministry Sharing',
    caption: 'Leaders seated at the front table as the studio inauguration message is shared.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.29__2__bb392e8d.jpeg',
    imageAlt: 'Studio inauguration gathering with Trust leaders seated at front table',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'events-dedication-worship-keyboard',
    category: 'Events',
    title: 'Praise & Worship Music During Studio Dedication',
    caption: 'Trust leaders standing in prayer alongside worship keyboard accompaniment.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.35__2__12ad3de1.jpeg',
    imageAlt: 'Leaders standing in prayer with keyboardist leading worship in the studio',
    objectPosition: 'top',
    verified: true,
  },

  // Church Activities
  {
    id: 'church-intercessory-prayer-circle',
    category: 'Church Activities',
    title: 'Intercessory Prayer Fellowship',
    caption: 'Believers bowed together in earnest prayer for the Gospel and media outreach.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.27__1__67fdb616.jpeg',
    imageAlt: 'Gathering bowed in prayer inside the studio hall',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'church-responsive-reading-fellowship',
    category: 'Church Activities',
    title: 'Congregational Prayer & Scripture Fellowship',
    caption: 'Pastors and believers united in responsive prayer during the dedication gathering.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.36__1__9abb01f0.jpeg',
    imageAlt: 'Congregation standing in prayer with programme sheets',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'church-worship-hymn-singing',
    category: 'Church Activities',
    title: 'Congregational Worship & Hymn Singing',
    caption: 'Believers singing hymns of praise and thanksgiving together.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.37__1__d67930c8.jpeg',
    imageAlt: 'Worshippers singing together with hymn sheets',
    objectPosition: 'top',
    verified: true,
  },

  // Behind the Scenes
  {
    id: 'bts-technical-team-laptops',
    category: 'Behind the Scenes',
    title: 'Our Technical Team Preparing Production Systems',
    caption: 'Media and audio engineering team working on laptops inside the Mytri Creations hall.',
    imageSrc: 'assets/aistudio/Our_technical_team_fe4a80c1.jpeg',
    imageAlt: 'Two technical team members working on laptops inside the studio',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'bts-pre-production-planning',
    category: 'Behind the Scenes',
    title: 'Pre-Production Coordination with Associate Director Moses',
    caption: 'Technical and creative coordination prior to recording inside the studio.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.24_213b4199.jpeg',
    imageAlt: 'Associate Director Moses discussing production plans with technical team member',
    objectPosition: 'top',
    verified: true,
  },
  {
    id: 'bts-outdoor-camera-crew-umbrella',
    category: 'Behind the Scenes',
    title: 'Production Crew & Cast on Location Shoot',
    caption: 'Camera operator, assistant holding umbrella shade, and performers preparing a take.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.22_dc23bda3.jpeg',
    imageAlt: 'Outdoor filming crew working with camera tripod and umbrella shade beside cast',
    verified: true,
  },
  {
    id: 'bts-crew-and-cast-between-takes',
    category: 'Behind the Scenes',
    title: 'Camera Crew, Director & Cast Between Outdoor Takes',
    caption: 'Director, camera technician, and cast preparing lines around courtyard lighting.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.18_b51ce531.jpeg',
    imageAlt: 'Crew and cast smiling between takes at outdoor filming location',
    verified: true,
  },
  {
    id: 'bts-completed-recording-studio-interior',
    category: 'Behind the Scenes',
    title: 'Newly Prepared Recording Studio Hall Interior',
    caption: 'Completed studio interior decorated ahead of the September 2026 dedication.',
    imageSrc: 'assets/aistudio/WhatsApp_Image_2026-11-24_at_23.24.38__2__b4fe256f.jpeg',
    imageAlt: 'Interior view of the newly completed Mytri Creations recording studio hall',
    verified: true,
  },
];

export interface HomeQuickLinkCard {
  id: 'legacy' | 'leadership' | 'vision-mission' | 'counselling' | 'media-gallery' | 'contact';
  route: 'legacy' | 'leadership' | 'vision-mission' | 'counselling' | 'contact';
  href: string;
  title: string;
  kicker: string;
  summary: string;
  actionLabel: string;
}

export const HOME_WELCOME_CONTENT = {
  eyebrow: 'Welcome to the Trust',
  heading: 'Nearly Three Decades of Christian Media, Arts & Pastoral Care',
  welcomeSummary:
    'Mytri Creations Cultural, Religious and Counselling Trust is a registered Christian charitable trust dedicated to proclaiming the holistic Gospel through stage drama, Sound and Light programs, television ministry, and compassionate counselling for families and youth.',
  cards: [
    {
      id: 'legacy',
      route: 'legacy',
      href: '#legacy',
      kicker: 'Since 1996',
      title: 'Legacy & Archive',
      summary:
        'Explore our 30-year journey across Kalamandira stage plays, the "Rabbi" and "Divya Ashirvada" broadcasts, and our feature tele-film.',
      actionLabel: 'View Legacy',
    },
    {
      id: 'leadership',
      route: 'leadership',
      href: '#leadership',
      kicker: 'Governance',
      title: 'Leadership',
      summary:
        'Meet Founder Mr. Edward Sham Prasad (M.A. in Drama and Arts) and our trustees stewarding faithful ministry governance.',
      actionLabel: 'View Leadership',
    },
    {
      id: 'vision-mission',
      route: 'vision-mission',
      href: '#vision-mission',
      kicker: 'Primary Focus · Trust Mandate',
      title: 'Vision & Objectives',
      summary:
        'Explore our Vision and three core objectives: Kannada Christian Audio Literature (Religious Activities), Cultural Activities proclaiming Christ’s Second Coming, and Biblical Counselling Services.',
      actionLabel: 'Explore Vision & Objectives',
    },
    {
      id: 'counselling',
      route: 'counselling',
      href: '#counselling',
      kicker: 'Pastoral Care',
      title: 'Counselling',
      summary:
        'Confidential Biblical guidance for family restoration, youth pressures, and recovery toward purposeful, peaceful living.',
      actionLabel: 'Explore Counselling',
    },
    {
      id: 'media-gallery',
      route: 'legacy',
      href: '#gallery',
      kicker: 'Archive & Visuals',
      title: 'Media & Gallery',
      summary:
        'View our three-pillar stage, broadcast, and tele-film archive alongside curated archival frames of Trust outreach.',
      actionLabel: 'View Media & Gallery',
    },
    {
      id: 'contact',
      route: 'contact',
      href: '#contact',
      kicker: 'Get in Touch',
      title: 'Contact & Bookings',
      summary:
        'Invite our Sound and Light or Drama team, request confidential counselling, or partner with us in ministry.',
      actionLabel: 'Contact Us',
    },
  ] as HomeQuickLinkCard[],
};

