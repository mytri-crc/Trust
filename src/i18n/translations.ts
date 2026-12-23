import type { Language } from '../utils/languageLogic';
import type { PageRoute } from '../utils/trustLogic';

export interface HomeCardTranslation {
  kicker: string;
  title: string;
  summary: string;
  actionLabel: string;
}

export interface SiteTranslations {
  brand: {
    shortName: string;
    middleWords: string;
    suffix: string;
    fullName: string;
    registeredShort: string;
    subtitle: string;
    registrationLabel: string;
  };
  nav: {
    ariaPrimary: string;
    ariaMobile: string;
    openMenu: string;
    closeMenu: string;
    backToHome: string;
    homeBreadcrumb: string;
    contactCta: string;
    items: Record<Exclude<PageRoute, 'contact'>, string>;
    pageLabels: Record<PageRoute, string>;
    toggleAriaLabel: string;
  };
  hero: {
    eyebrowPrimary: string;
    eyebrowSecondary: string;
    missionParagraph: string;
    mottoVerse: string;
    mottoReference: string;
    exploreMissionCta: string;
    requestCounsellingCta: string;
    estLabel: string;
    emblemTagline: string;
    location: string;
    overviewItems: Array<{ label: string; value: string }>;
  };
  homeOverview: {
    eyebrow: string;
    heading: string;
    welcomeSummary: string;
    exploreHeading: string;
    exploreSubtitle: string;
    cards: Record<
      'legacy' | 'leadership' | 'vision-mission' | 'counselling' | 'media-gallery' | 'contact',
      HomeCardTranslation
    >;
  };
  legacy: {
    eyebrow: string;
    heading: string;
    leadParagraph: string;
    heritageNote: string;
    supportingParagraph: string;
    mediaInquiries: string;
    milestonesAria: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    openBtn: string;
    hideBtn: string;
    collapseBtn: string;
    categoryBreakdownLabel: string;
    previewHint: string;
    allCategories: string;
    viewOriginal: string;
    archiveLabel: string;
    photosUnit: string;
    categoriesUnit: string;
    showingLabel: string;
    ofLabel: string;
    showAllPrefix: string;
  };
  videos: {
    eyebrow: string;
    heading: string;
    subheading: string;
    visitChannel: string;
    verifiedLabel: string;
    embeddedLabel: string;
    mediaBroadcastsLabel: string;
    allProgrammes: string;
    otherProgrammes: string;
    selectedPrefix: string;
    stageHint: string;
    playEmbedded: string;
    closePlayer: string;
    openOnYouTube: string;
    watchHere: string;
    nowPlaying: string;
    youTubeShort: string;
    videoSingular: string;
    videoPlural: string;
  };
  leadership: {
    eyebrow: string;
    heading: string;
    subheading: string;
    registeredNote: string;
    location: string;
    officeGovernanceLabel: string;
    executiveHeading: string;
    executiveSubtitle: string;
    executiveCount: string;
    trusteesHeading: string;
    trusteesSubtitle: string;
    trusteesCount: string;
    directPhone: string;
    charterHeading: string;
    stewardshipPillars: Array<{ title: string; detail: string }>;
  };
  visionMission: {
    eyebrow: string;
    heading: string;
    subheading: string;
    visionHeading: string;
    mandateEyebrow: string;
    mandateHeading: string;
    mandateSubtitle: string;
    coreWingsEyebrow: string;
    coreWingsHeading: string;
    coreWingsSubtitle: string;
    activeWingsHeading: string;
    activeWingsSubtitle: string;
    visitYouTube: string;
    audiobooksDesk: string;
    soundLightBookings: string;
    inviteFlagship: string;
  };
  counselling: {
    eyebrow: string;
    heading: string;
    subheading: string;
    servicesHeading: string;
    confidentialityHeading: string;
    requestCta: string;
    focusAreasHeading: string;
    focusAreasSubtitle: string;
  };
  donate: {
    eyebrow: string;
    heading: string;
    subheading: string;
    bankName: string;
    officialUpiLabel: string;
    copyUpi: string;
    copied: string;
    copyError: string;
    scanNote: string;
    helperEyebrow: string;
    helperHeading: string;
    helperIntroBefore: string;
    helperIntroStrong: string;
    helperIntroAfter: string;
    selectedEventLabel: string;
    selectedEventDetails: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    amountLabel: string;
    amountPlaceholder: string;
    purposeLabel: string;
    utrLabel: string;
    optionalTag: string;
    utrPlaceholder: string;
    confirmWhatsApp: string;
    whatsAppHintPrefix: string;
    whatsAppHintSuffix: string;
    refundNote: string;
    receiptsHeading: string;
    receiptsTextPrefix: string;
    receiptsTextSuffix: string;
    purposeLabels: Record<string, string>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    readyHeading: string;
    thankYouPrefix: string;
    preparedSuffix: string;
    refNumber: string;
    loggedDate: string;
    contactProvided: string;
    requestType: string;
    churchInstitution: string;
    openWhatsAppBtn: string;
    submitAnotherBtn: string;
    howCanWeServe: string;
    directDepartmentEmail: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneEmailLabel: string;
    phoneEmailPlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    optionalTag: string;
    messageLabel: string;
    sendMessageBtn: string;
    whatsAppNote: string;
    recentRequestsHeading: string;
    trustInfoHeading: string;
    registeredTitleLabel: string;
    registrationNoLabel: string;
    officeAddressLabel: string;
    officialEmailLabel: string;
    contactNumbersLabel: string;
    departmentEmailsHeading: string;
    socialChannelsHeading: string;
    requestTypeLabels: Record<string, string>;
  };
  footer: {
    missionBlurb: string;
    quickNavHeading: string;
    trustInfoHeading: string;
    registeredTitle: string;
    registrationNo: string;
    officeAddress: string;
    officialEmail: string;
    contactNumbers: string;
    youtubeChannel: string;
    visitYouTube: string;
    allRightsReserved: string;
    ministryTagline: string;
    quickLinks: {
      home: string;
      legacy: string;
      mediaArchive: string;
      gallery: string;
      leadership: string;
      visionMission: string;
      counselling: string;
      donate: string;
      contact: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  en: {
    brand: {
      shortName: 'Mytri Creations',
      middleWords: 'Cultural, Religious and Counselling ',
      suffix: 'Trust',
      fullName: 'Mytri Creations Cultural, Religious and Counselling Trust',
      registeredShort: 'MYTRI CREATIONS C R C TRUST (R)',
      subtitle: 'Producers of RABBI, a long-running Christian Kannada Teleserial',
      registrationLabel: 'Registered Public Charitable Trust',
    },
    nav: {
      ariaPrimary: 'Primary Navigation',
      ariaMobile: 'Mobile Navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      backToHome: 'Back to Home',
      homeBreadcrumb: 'Home',
      contactCta: 'Contact Us',
      items: {
        home: 'Home',
        legacy: 'Legacy',
        leadership: 'Leadership',
        'vision-mission': 'Vision & Mission',
        counselling: 'Counselling',
        donate: 'Donate',
      },
      pageLabels: {
        home: 'Home',
        legacy: 'Legacy & Archive',
        leadership: 'Leadership',
        'vision-mission': 'Vision & Mission',
        counselling: 'Counselling',
        donate: 'Donate',
        contact: 'Contact Us',
      },
      toggleAriaLabel: 'Switch website language between Kannada and English',
    },
    hero: {
      eyebrowPrimary: 'Registered Charitable Trust',
      eyebrowSecondary: 'Nearly 30 Years of Ministry',
      missionParagraph:
        'Proclaiming the holistic Gospel through Drama, Cultural Programs, Television, and Counselling — preparing the Church and the world for purposeful living and the Second Coming of Lord Jesus Christ.',
      mottoVerse: 'Behold, I am coming soon.',
      mottoReference: 'Revelation 22:12',
      exploreMissionCta: 'Explore Our Mission',
      requestCounsellingCta: 'Request Counselling',
      estLabel: 'Est. 1996',
      emblemTagline: 'Cultural · Religious · Counselling',
      location: 'Mysuru, Karnataka',
      overviewItems: [
        { label: 'Ministry Heritage', value: 'Nearly 30 Years' },
        { label: 'Theatrical Outreach', value: 'Drama & Cultural Arts' },
        { label: 'Media Stewardship', value: 'Christian Television' },
        { label: 'Pastoral Care', value: 'Confidential Counselling' },
      ],
    },
    homeOverview: {
      eyebrow: 'Welcome to the Trust',
      heading: 'Nearly Three Decades of Christian Media, Arts & Pastoral Care',
      welcomeSummary:
        'Mytri Creations Cultural, Religious and Counselling Trust is a registered Christian charitable trust dedicated to proclaiming the holistic Gospel through stage drama, Sound and Light programs, television ministry, and compassionate counselling for families and youth.',
      exploreHeading: 'Explore Sections of the Trust',
      exploreSubtitle:
        'Select any section below to view detailed history, leadership profiles, outreach programs, counselling guidance, or archival media.',
      cards: {
        legacy: {
          kicker: 'Since 1996',
          title: 'Legacy & Archive',
          summary:
            'Explore our 30-year journey across Kalamandira stage plays, the "Rabbi" and "Divya Ashirvada" broadcasts, and our feature tele-film.',
          actionLabel: 'View Legacy',
        },
        leadership: {
          kicker: 'Governance',
          title: 'Leadership',
          summary:
            'Meet Founder Mr. Edward Sham Prasad (M.A. in Drama and Arts) and our trustees stewarding faithful ministry governance.',
          actionLabel: 'View Leadership',
        },
        'vision-mission': {
          kicker: 'Primary Focus · Trust Mandate',
          title: 'Vision & Objectives',
          summary:
            'Explore our Vision and three core objectives: Kannada Christian Audio Literature (Religious Activities), Cultural Activities proclaiming Christ’s Second Coming, and Biblical Counselling Services.',
          actionLabel: 'Explore Vision & Objectives',
        },
        counselling: {
          kicker: 'Pastoral Care',
          title: 'Counselling',
          summary:
            'Confidential Biblical guidance for family restoration, youth pressures, and recovery toward purposeful, peaceful living.',
          actionLabel: 'Explore Counselling',
        },
        'media-gallery': {
          kicker: 'Archive & Visuals',
          title: 'Media & Gallery',
          summary:
            'View our three-pillar stage, broadcast, and tele-film archive alongside curated archival frames of Trust outreach.',
          actionLabel: 'View Media & Gallery',
        },
        contact: {
          kicker: 'Get in Touch',
          title: 'Contact & Bookings',
          summary:
            'Invite our Sound and Light or Drama team, request confidential counselling, or partner with us in ministry.',
          actionLabel: 'Contact Us',
        },
      },
    },
    legacy: {
      eyebrow: '01 · Our 30-Year Legacy (Inception)',
      heading: 'Nearly 30 Years of Christian Media, Theatre & Gospel Witness',
      leadParagraph:
        'For nearly 30 years, Mytri Creations Cultural, Religious and Counselling Trust has served as a dedicated Christian media house propagating the Gospel through theatre, music, dance, storytelling performances, and television.',
      heritageNote:
        'Rooted in India’s Christian heritage since the arrival of St. Thomas in 52 AD, Mytri Creations Trust carries a steadfast mission to encourage genuine, practical biblical living beyond nominal faith.',
      supportingParagraph:
        'From regional auditoriums and large-scale Sound-and-Light productions to full-length tele-films and daily television broadcasts, every production is crafted with artistic discipline to point hearts toward purposeful living and Lord Jesus Christ.',
      mediaInquiries: 'Media & Broadcast Inquiries',
      milestonesAria: 'Historical milestones',
    },
    gallery: {
      eyebrow: 'Consolidated Photo Archive',
      heading: 'Ministry in Pictures',
      subheading:
        'Curated original photographs documenting the Trust’s stage history, Sound & Light ministry, television & drama productions, leadership, dedication events, and studio team.',
      openBtn: 'Open Ministry in Pictures',
      hideBtn: 'Hide Photo Archive',
      collapseBtn: 'Collapse Ministry in Pictures',
      categoryBreakdownLabel: 'Category Breakdown (Click any category to view)',
      previewHint: 'Preview: History, Stage Programs & Sound & Light · Click to browse all',
      allCategories: 'All Categories',
      viewOriginal: 'View Original',
      archiveLabel: 'Mytri Creations Trust Archive',
      photosUnit: 'Original Trust Photographs',
      categoriesUnit: 'Gallery Categories',
      showingLabel: 'Showing',
      ofLabel: 'of',
      showAllPrefix: 'Show all',
    },
    videos: {
      eyebrow: 'Official Video Archive',
      heading: 'Official Trust Programmes on YouTube',
      subheading:
        'Verified official YouTube broadcasts, serial episodes, and programme recordings of MYTRI CREATIONS C R C TRUST (R) organized by programme category.',
      visitChannel: 'Visit Our YouTube Channel',
      verifiedLabel: 'Verified Videos',
      embeddedLabel: 'Embedded Player',
      mediaBroadcastsLabel: 'Media & Broadcasts:',
      allProgrammes: 'All Programmes',
      otherProgrammes: 'Other Official Programmes',
      selectedPrefix: 'Selected Programme',
      stageHint:
        'Watch directly inside this page or select any grouped programme episode below from the official @EdwardShamprasad channel.',
      playEmbedded: 'Play Embedded Video',
      closePlayer: 'Close Player',
      openOnYouTube: 'Open on YouTube',
      watchHere: 'Watch Here',
      nowPlaying: 'Now Playing',
      youTubeShort: 'YouTube',
      videoSingular: 'Video',
      videoPlural: 'Videos',
    },
    leadership: {
      eyebrow: '02 · Leadership & Governance',
      heading: 'Office Bearers & Board of Trustees',
      subheading:
        'Guided by visionary spiritual leadership, trained dramatic artists, and dedicated trustees stewarding Mytri Creations Cultural, Religious and Counselling Trust.',
      registeredNote: 'Registered Public Charitable Trust',
      location: 'Mysuru, Karnataka',
      officeGovernanceLabel: 'Office & Governance:',
      executiveHeading: 'Executive Office Bearers',
      executiveSubtitle:
        'President, Secretary, and Treasurer leading ministry operations and Trust stewardship.',
      executiveCount: '3 Executive Officers',
      trusteesHeading: 'Board of Trustees',
      trusteesSubtitle:
        'Trustees upholding prayerful counsel, accountability, and community outreach.',
      trusteesCount: '4 Trustees',
      directPhone: 'Direct Phone',
      charterHeading: 'Charitable Stewardship & Accountability Charter',
      stewardshipPillars: [
        {
          title: 'Registered Charitable Governance',
          detail:
            'Operates under a formal public charitable trust deed with transparent financial oversight and trustee accountability.',
        },
        {
          title: 'Biblical & Doctrinal Integrity',
          detail:
            'All dramatic scripts, television broadcasts, and teaching assemblies remain faithful to historic Christian Scripture.',
        },
        {
          title: 'Accessible Pastoral Care',
          detail:
            'Counselling services are delivered with strict confidentiality and compassionate access regardless of economic background.',
        },
      ],
    },
    visionMission: {
      eyebrow: '03 · Vision & Official Trust Objectives',
      heading: 'Vision & Objectives — Proclaiming Christ & Preserving His Word',
      subheading:
        'Anchored in Scripture and dedicated to Christian audio literature, cultural gospel proclamation, and compassionate Biblical counselling.',
      visionHeading: 'Vision',
      mandateEyebrow: 'Core Trust Mandate · Official Objectives',
      mandateHeading: 'Three Pillars of Christian Ministry & Service',
      mandateSubtitle:
        'Preserving Kannada Christian literature in audio form, proclaiming the Second Coming of Lord Jesus Christ through cultural arts, and offering compassionate Biblical counselling.',
      coreWingsEyebrow: 'Vision & Mission · Three Core Ministry Wings',
      coreWingsHeading: 'Three Core Ministry Wings',
      coreWingsSubtitle:
        'Cultural & Sound & Light Ministry, Digital Christian Literature Library & Audiobooks, and the Online Counselling Centre serving communities in faith and care.',
      activeWingsHeading: 'Active Ministry Wings',
      activeWingsSubtitle:
        'Filter by ministry discipline to review our ongoing public and pastoral programs.',
      visitYouTube: 'Visit Our YouTube Channel',
      audiobooksDesk: 'Audiobooks Desk:',
      soundLightBookings: 'Sound & Light Bookings:',
      inviteFlagship: 'Invite Flagship Program',
    },
    counselling: {
      eyebrow: '04 · Pastoral & Family Care',
      heading: 'Biblical Counselling Services',
      subheading: 'Compassionate Guidance Rooted in Scripture, Confidentiality & Care',
      servicesHeading: 'Counselling Ministry Services',
      confidentialityHeading: 'Pastoral Confidentiality Pledge',
      requestCta: 'Request Personal or Family Counselling',
      focusAreasHeading: 'Key Counselling Focus Areas',
      focusAreasSubtitle:
        'Structured spiritual and practical care tailored to families, young people, and individuals seeking renewal.',
    },
    donate: {
      eyebrow: 'Official UPI Contribution · Canara Bank',
      heading: 'Support Our Ministry / Donate',
      subheading:
        'Partner voluntarily with Mytri Creations Cultural, Religious and Counselling Trust to support Gospel outreach, Kannada Christian audio literature, stage productions, and compassionate counselling services.',
      bankName: 'Canara Bank · BHIM UPI',
      officialUpiLabel: 'Official UPI ID',
      copyUpi: 'Copy UPI ID',
      copied: 'Copied!',
      copyError: 'Please select and copy the UPI ID manually:',
      scanNote:
        'Scan with GPay, PhonePe, Paytm, or any BHIM UPI app to donate directly to Mytri Creations Trust.',
      helperEyebrow: 'After Completing Payment',
      helperHeading: 'Payment Confirmation Helper',
      helperIntroBefore: 'Enter your contribution details below, then tap ',
      helperIntroStrong: 'Confirm on WhatsApp',
      helperIntroAfter:
        ' to open a pre-filled message where you can attach your payment screenshot easily.',
      selectedEventLabel: 'Selected Event',
      selectedEventDetails: 'Jayashaligalu — 09/01/2027, Karnataka Kala Mandira, Mysuru',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+91 98XXXXXXXX',
      amountLabel: 'Amount (₹)',
      amountPlaceholder: '1000',
      purposeLabel: 'Purpose',
      utrLabel: 'UPI Transaction ID / UTR Number',
      optionalTag: '(optional)',
      utrPlaceholder: 'e.g., 4356XXXXXXXX',
      confirmWhatsApp: 'Confirm on WhatsApp',
      whatsAppHintPrefix: 'Opens WhatsApp (',
      whatsAppHintSuffix: ') with your details pre-filled so you can attach your screenshot directly.',
      refundNote:
        'Contributions are generally non-refundable; for duplicate payments or unavailable passes, message WhatsApp (+91 91801 49293) within 24 hours with your UTR and screenshot.',
      receiptsHeading: 'Official Receipts & Inquiries',
      receiptsTextPrefix: 'For official donation receipts and stewardship inquiries regarding ',
      receiptsTextSuffix: ', please email us at:',
      purposeLabels: {
        'General Donation': 'General Donation',
        "Event Pass – 'Jayashaligalu'": "Event Pass – 'Jayashaligalu'",
        'Sponsor a Program': 'Sponsor a Program',
      },
    },
    contact: {
      eyebrow: 'Contact & Ministry Booking',
      heading: 'Contact Us',
      subheading:
        'Invite our team for a Sound & Light or Drama program, schedule confidential counselling, or contact the Trust office regarding general support.',
      readyHeading: 'Your Inquiry Is Ready on WhatsApp',
      thankYouPrefix: 'Thank you, ',
      preparedSuffix:
        'has been prepared for WhatsApp (+91 91801 49293). If WhatsApp did not open automatically, click the button below.',
      refNumber: 'Reference Number',
      loggedDate: 'Logged Date',
      contactProvided: 'Contact Provided',
      requestType: 'Request Type',
      churchInstitution: 'Church / Institution',
      openWhatsAppBtn: 'Open WhatsApp Message',
      submitAnotherBtn: 'Submit Another Request',
      howCanWeServe: 'How Can We Serve You? / Request Type',
      directDepartmentEmail: 'Direct Department Email:',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Samuel Thomas',
      phoneEmailLabel: 'Phone / Email',
      phoneEmailPlaceholder: '+91 98450 00000 or name@example.org',
      orgLabel: 'Church or Institution Name',
      orgPlaceholder: 'e.g. St. John’s Parish or College Fellowship',
      optionalTag: '(optional)',
      messageLabel: 'Message',
      sendMessageBtn: 'Send a Message',
      whatsAppNote:
        'Opens WhatsApp (+91 91801 49293) with your inquiry pre-filled · Handled confidentially',
      recentRequestsHeading: 'Recent Requests Logged This Session',
      trustInfoHeading: 'Trust Information',
      registeredTitleLabel: 'Registered Title',
      registrationNoLabel: 'Trust Registration No.',
      officeAddressLabel: 'Office Address',
      officialEmailLabel: 'Official Email',
      contactNumbersLabel: 'Contact Numbers',
      departmentEmailsHeading: 'Official Department Emails',
      socialChannelsHeading: 'Media & Social Channels',
      requestTypeLabels: {
        program: 'Invite Us for a Sound & Light / Drama Program',
        counselling: 'Request Personal or Family Counselling',
        volunteer: 'Volunteer / Join Us',
        partnership: 'Church Partnership',
        general: 'General Inquiry / Support the Trust',
      },
    },
    footer: {
      missionBlurb:
        'Proclaiming the holistic Gospel through Drama, Cultural Programs, Television, and Counselling — preparing the Church and the world for purposeful living and the Second Coming of Lord Jesus Christ.',
      quickNavHeading: 'Quick Navigation',
      trustInfoHeading: 'Trust Information',
      registeredTitle: 'Registered Title',
      registrationNo: 'Trust Registration No.',
      officeAddress: 'Office Address',
      officialEmail: 'Official Email',
      contactNumbers: 'Contact Numbers',
      youtubeChannel: 'Official YouTube Channel',
      visitYouTube: 'Visit Our YouTube Channel',
      allRightsReserved: 'All rights reserved.',
      ministryTagline: 'Non-Profit Cultural, Religious & Counselling Ministry',
      quickLinks: {
        home: 'Home',
        legacy: 'Legacy',
        mediaArchive: 'Media Archive',
        gallery: 'Ministry in Pictures',
        leadership: 'Leadership',
        visionMission: 'Vision & Mission',
        counselling: 'Counselling',
        donate: 'Donate',
        contact: 'Contact',
      },
    },
  },
  kn: {
    brand: {
      shortName: 'ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್',
      middleWords: 'ಸಾಂಸ್ಕೃತಿಕ, ಧಾರ್ಮಿಕ ಮತ್ತು ಸಲಹಾ ',
      suffix: 'ಟ್ರಸ್ಟ್',
      fullName: 'ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್ ಸಾಂಸ್ಕೃತಿಕ, ಧಾರ್ಮಿಕ ಮತ್ತು ಸಲಹಾ ಟ್ರಸ್ಟ್',
      registeredShort: 'MYTRI CREATIONS C R C TRUST (R)',
      subtitle: 'ದೀರ್ಘಕಾಲದ ಕ್ರಿಶ್ಚಿಯನ್ ಕನ್ನಡ ಧಾರಾವಾಹಿ ‘ರಬ್ಬಿ’ ನಿರ್ಮಾಪಕರು',
      registrationLabel: 'ನೋಂದಾಯಿತ ಸಾರ್ವಜನಿಕ ಧರ್ಮದತ್ತಿ ಟ್ರಸ್ಟ್',
    },
    nav: {
      ariaPrimary: 'ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್',
      ariaMobile: 'ಮೊಬೈಲ್ ನ್ಯಾವಿಗೇಷನ್',
      openMenu: 'ಮೆನು ತೆರೆಯಿರಿ',
      closeMenu: 'ಮೆನು ಮುಚ್ಚಿರಿ',
      backToHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      homeBreadcrumb: 'ಮುಖಪುಟ',
      contactCta: 'ಸಂಪರ್ಕಿಸಿ',
      items: {
        home: 'ಮುಖಪುಟ',
        legacy: 'ಪರಂಪರೆ',
        leadership: 'ನಾಯಕತ್ವ',
        'vision-mission': 'ದೃಷ್ಟಿ ಮತ್ತು ಧ್ಯೇಯ',
        counselling: 'ಸಲಹಾ ಕೇಂದ್ರ',
        donate: 'ದೇಣಿಗೆ',
      },
      pageLabels: {
        home: 'ಮುಖಪುಟ',
        legacy: 'ಪರಂಪರೆ ಮತ್ತು ಸಂಗ್ರಹಾಲಯ',
        leadership: 'ನಾಯಕತ್ವ',
        'vision-mission': 'ದೃಷ್ಟಿ ಮತ್ತು ಧ್ಯೇಯ',
        counselling: 'ಸಲಹಾ ಕೇಂದ್ರ',
        donate: 'ದೇಣಿಗೆ',
        contact: 'ಸಂಪರ್ಕಿಸಿ',
      },
      toggleAriaLabel: 'ವೆಬ್‌ಸೈಟ್ ಭಾಷೆಯನ್ನು ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ನಡುವೆ ಬದಲಿಸಿ',
    },
    hero: {
      eyebrowPrimary: 'ನೋಂದಾಯಿತ ಧರ್ಮದತ್ತಿ ಟ್ರಸ್ಟ್',
      eyebrowSecondary: 'ಸುಮಾರು 30 ವರ್ಷಗಳ ಸೇವೆ',
      missionParagraph:
        'ನಾಟಕ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ದೂರದರ್ಶನ ಮತ್ತು ಸಲಹಾ ಸೇವೆಯ ಮೂಲಕ ಸಮಗ್ರ ಸುವಾರ್ತೆಯನ್ನು ಸಾರುತ್ತಾ — ಸಭೆಯನ್ನು ಮತ್ತು ಜಗತ್ತನ್ನು ಉದ್ದೇಶಪೂರ್ಣ ಜೀವನಕ್ಕೆ ಹಾಗೂ ಪ್ರಭು ಯೇಸು ಕ್ರಿಸ್ತರ ದ್ವಿತೀಯ ಆಗಮನಕ್ಕೆ ಸಿದ್ಧಪಡಿಸುತ್ತಿದ್ದೇವೆ.',
      mottoVerse: 'ಇಗೋ, ನಾನು ಬೇಗನೆ ಬರುತ್ತೇನೆ.',
      mottoReference: 'ಪ್ರಕಟಣೆ 22:12',
      exploreMissionCta: 'ನಮ್ಮ ಧ್ಯೇಯವನ್ನು ತಿಳಿಯಿರಿ',
      requestCounsellingCta: 'ಸಲಹೆಗಾಗಿ ವಿನಂತಿಸಿ',
      estLabel: 'ಸ್ಥಾಪನೆ 1996',
      emblemTagline: 'ಸಾಂಸ್ಕೃತಿಕ · ಧಾರ್ಮಿಕ · ಸಲಹಾ',
      location: 'ಮೈಸೂರು, ಕರ್ನಾಟಕ',
      overviewItems: [
        { label: 'ಸೇವಾ ಪರಂಪರೆ', value: 'ಸುಮಾರು 30 ವರ್ಷಗಳು' },
        { label: 'ರಂಗಭೂಮಿ ಸೇವೆ', value: 'ನಾಟಕ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಕಲೆಗಳು' },
        { label: 'ಮಾಧ್ಯಮ ಸೇವೆ', value: 'ಕ್ರಿಶ್ಚಿಯನ್ ದೂರದರ್ಶನ' },
        { label: 'ಪಾಸ್ಟೋರಲ್ ಕಾಳಜಿ', value: 'ಗೌಪ್ಯ ಸಲಹಾ ಸೇವೆ' },
      ],
    },
    homeOverview: {
      eyebrow: 'ಟ್ರಸ್ಟ್‌ಗೆ ಸ್ವಾಗತ',
      heading: 'ಕ್ರಿಶ್ಚಿಯನ್ ಮಾಧ್ಯಮ, ಕಲೆ ಮತ್ತು ಪಾಸ್ಟೋರಲ್ ಕಾಳಜಿಯ ಸುಮಾರು ಮೂರು ದಶಕಗಳು',
      welcomeSummary:
        'ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್ ಸಾಂಸ್ಕೃತಿಕ, ಧಾರ್ಮಿಕ ಮತ್ತು ಸಲಹಾ ಟ್ರಸ್ಟ್ ರಂಗನಾಟಕ, ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಕಾರ್ಯಕ್ರಮಗಳು, ದೂರದರ್ಶನ ಸೇವೆ ಹಾಗೂ ಕುಟುಂಬಗಳು ಮತ್ತು ಯುವಜನರಿಗೆ ಕರುಣಾಮಯ ಸಲಹಾ ಸೇವೆಯ ಮೂಲಕ ಸಮಗ್ರ ಸುವಾರ್ತೆಯನ್ನು ಸಾರಲು ಸಮರ್ಪಿತವಾಗಿರುವ ನೋಂದಾಯಿತ ಕ್ರಿಶ್ಚಿಯನ್ ಧರ್ಮದತ್ತಿ ಟ್ರಸ್ಟ್ ಆಗಿದೆ.',
      exploreHeading: 'ಟ್ರಸ್ಟ್‌ನ ವಿಭಾಗಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
      exploreSubtitle:
        'ಇತಿಹಾಸ, ನಾಯಕತ್ವ, ಸೇವಾ ಕಾರ್ಯಕ್ರಮಗಳು, ಸಲಹಾ ಮಾರ್ಗದರ್ಶನ ಅಥವಾ ಮಾಧ್ಯಮ ಸಂಗ್ರಹವನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಯಾವುದೇ ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      cards: {
        legacy: {
          kicker: '1996 ರಿಂದ',
          title: 'ಪರಂಪರೆ ಮತ್ತು ಸಂಗ್ರಹಾಲಯ',
          summary:
            'ಕಲಾಮಂದಿರ ರಂಗನಾಟಕಗಳು, ‘ರಬ್ಬಿ’ ಮತ್ತು ‘ದಿವ್ಯ ಆಶೀರ್ವಾದ’ ಪ್ರಸಾರಗಳು ಹಾಗೂ ನಮ್ಮ ಟೆಲಿ-ಫಿಲ್ಮ್ ಒಳಗೊಂಡ 30 ವರ್ಷಗಳ ಪಯಣವನ್ನು ನೋಡಿ.',
          actionLabel: 'ಪರಂಪರೆ ನೋಡಿ',
        },
        leadership: {
          kicker: 'ಆಡಳಿತ',
          title: 'ನಾಯಕತ್ವ',
          summary:
            'ಸ್ಥಾಪಕ ಶ್ರೀ ಎಡ್ವರ್ಡ್ ಶ್ಯಾಮ್ ಪ್ರಸಾದ್ (ನಾಟಕ ಮತ್ತು ಕಲೆಯಲ್ಲಿ ಎಂ.ಎ.) ಮತ್ತು ಟ್ರಸ್ಟ್‌ನ ಆಡಳಿತ ನಡೆಸುವ ಟ್ರಸ್ಟಿಗಳನ್ನು ಪರಿಚಯಿಸಿಕೊಳ್ಳಿ.',
          actionLabel: 'ನಾಯಕತ್ವ ನೋಡಿ',
        },
        'vision-mission': {
          kicker: 'ಪ್ರಮುಖ ಗುರಿ · ಟ್ರಸ್ಟ್ ಧ್ಯೇಯ',
          title: 'ದೃಷ್ಟಿ ಮತ್ತು ಉದ್ದೇಶಗಳು',
          summary:
            'ಕನ್ನಡ ಕ್ರಿಶ್ಚಿಯನ್ ಆಡಿಯೋ ಸಾಹಿತ್ಯ, ಕ್ರಿಸ್ತರ ದ್ವಿತೀಯ ಆಗಮನವನ್ನು ಸಾರುವ ಸಾಂಸ್ಕೃತಿಕ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಬೈಬಲ್ ಸಲಹಾ ಸೇವೆಗಳನ್ನು ತಿಳಿಯಿರಿ.',
          actionLabel: 'ದೃಷ್ಟಿ ಮತ್ತು ಉದ್ದೇಶಗಳು',
        },
        counselling: {
          kicker: 'ಪಾಸ್ಟೋರಲ್ ಕಾಳಜಿ',
          title: 'ಸಲಹಾ ಕೇಂದ್ರ',
          summary:
            'ಕುಟುಂಬ ಸುಧಾರಣೆ, ಯುವಜನರ ಸವಾಲುಗಳು ಮತ್ತು ಶಾಂತಿಯುತ, ಉದ್ದೇಶಪೂರ್ಣ ಜೀವನಕ್ಕಾಗಿ ಗೌಪ್ಯ ಬೈಬಲ್ ಮಾರ್ಗದರ್ಶನ.',
          actionLabel: 'ಸಲಹಾ ಕೇಂದ್ರ ನೋಡಿ',
        },
        'media-gallery': {
          kicker: 'ಸಂಗ್ರಹ ಮತ್ತು ಚಿತ್ರಗಳು',
          title: 'ಮಾಧ್ಯಮ ಮತ್ತು ಗ್ಯಾಲರಿ',
          summary:
            'ರಂಗಭೂಮಿ, ಪ್ರಸಾರ ಮತ್ತು ಟೆಲಿ-ಫಿಲ್ಮ್ ಸಂಗ್ರಹ ಹಾಗೂ ಟ್ರಸ್ಟ್‌ನ ಆಯ್ದ ಮೂಲ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
          actionLabel: 'ಮಾಧ್ಯಮ ಮತ್ತು ಗ್ಯಾಲರಿ',
        },
        contact: {
          kicker: 'ಸಂಪರ್ಕಿಸಿ',
          title: 'ಸಂಪರ್ಕ ಮತ್ತು ಬುಕಿಂಗ್',
          summary:
            'ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಅಥವಾ ನಾಟಕ ತಂಡವನ್ನು ಆಹ್ವಾನಿಸಿ, ಗೌಪ್ಯ ಸಲಹೆಗಾಗಿ ವಿನಂತಿಸಿ, ಅಥವಾ ಸೇವೆಯಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಕೈಜೋಡಿಸಿ.',
          actionLabel: 'ಸಂಪರ್ಕಿಸಿ',
        },
      },
    },
    legacy: {
      eyebrow: '01 · ನಮ್ಮ 30 ವರ್ಷಗಳ ಪರಂಪರೆ',
      heading: 'ಕ್ರಿಶ್ಚಿಯನ್ ಮಾಧ್ಯಮ, ರಂಗಭೂಮಿ ಮತ್ತು ಸುವಾರ್ತಾ ಸಾಕ್ಷ್ಯದ ಸುಮಾರು 30 ವರ್ಷಗಳು',
      leadParagraph:
        'ಸುಮಾರು 30 ವರ್ಷಗಳಿಂದ ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್ ಸಾಂಸ್ಕೃತಿಕ, ಧಾರ್ಮಿಕ ಮತ್ತು ಸಲಹಾ ಟ್ರಸ್ಟ್ ರಂಗಭೂಮಿ, ಸಂಗೀತ, ನೃತ್ಯ, ಕಥಾ ಪ್ರದರ್ಶನಗಳು ಮತ್ತು ದೂರದರ್ಶನದ ಮೂಲಕ ಸುವಾರ್ತೆಯನ್ನು ಸಾರುವ ಸಮರ್ಪಿತ ಕ್ರಿಶ್ಚಿಯನ್ ಮಾಧ್ಯಮ ಸಂಸ್ಥೆಯಾಗಿ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಿದೆ.',
      heritageNote:
        'ಕ್ರಿ.ಶ. 52 ರಲ್ಲಿ ಸಂತ ಥಾಮಸ್ ಅವರ ಆಗಮನದಿಂದ ಆರಂಭವಾದ ಭಾರತದ ಕ್ರಿಶ್ಚಿಯನ್ ಪರಂಪರೆಯಲ್ಲಿ ಬೇರೂರಿರುವ ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್ ಟ್ರಸ್ಟ್, ಪ್ರಾಯೋಗಿಕ ಬೈಬಲ್ ಜೀವನವನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುವ ದೃಢವಾದ ಧ್ಯೇಯವನ್ನು ಹೊಂದಿದೆ.',
      supportingParagraph:
        'ಪ್ರಾದೇಶಿಕ ಸಭಾಂಗಣಗಳು ಮತ್ತು ಬೃಹತ್ ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಕಾರ್ಯಕ್ರಮಗಳಿಂದ ಪೂರ್ಣಾವಧಿ ಟೆಲಿ-ಫಿಲ್ಮ್‌ಗಳು ಮತ್ತು ದೈನಂದಿನ ದೂರದರ್ಶನ ಪ್ರಸಾರಗಳವರೆಗೆ, ಪ್ರತಿಯೊಂದು ಕಾರ್ಯಕ್ರಮವೂ ಹೃದಯಗಳನ್ನು ಪ್ರಭು ಯೇಸು ಕ್ರಿಸ್ತರತ್ತ ಸೆಳೆಯುವಂತೆ ರೂಪಿಸಲಾಗಿದೆ.',
      mediaInquiries: 'ಮಾಧ್ಯಮ ಮತ್ತು ಪ್ರಸಾರ ವಿಚಾರಣೆಗಳು',
      milestonesAria: 'ಐತಿಹಾಸಿಕ ಮೈಲಿಗಲ್ಲುಗಳು',
    },
    gallery: {
      eyebrow: 'ಏಕೀಕೃತ ಛಾಯಾಚಿತ್ರ ಸಂಗ್ರಹ',
      heading: 'ಚಿತ್ರಗಳಲ್ಲಿ ಸೇವೆ',
      subheading:
        'ಟ್ರಸ್ಟ್‌ನ ರಂಗಭೂಮಿ ಇತಿಹಾಸ, ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಸೇವೆ, ದೂರದರ್ಶನ ಹಾಗೂ ನಾಟಕ ನಿರ್ಮಾಣಗಳು, ನಾಯಕತ್ವ ಮತ್ತು ಸ್ಟುಡಿಯೋ ತಂಡವನ್ನು ದಾಖಲಿಸುವ ಆಯ್ದ ಮೂಲ ಛಾಯಾಚಿತ್ರಗಳು.',
      openBtn: 'ಚಿತ್ರಗಳಲ್ಲಿ ಸೇವೆ ತೆರೆಯಿರಿ',
      hideBtn: 'ಛಾಯಾಚಿತ್ರ ಸಂಗ್ರಹ ಮರೆಮಾಡಿ',
      collapseBtn: 'ಛಾಯಾಚಿತ್ರ ಸಂಗ್ರಹ ಮುಚ್ಚಿರಿ',
      categoryBreakdownLabel: 'ವರ್ಗ ವಿಂಗಡಣೆ (ವೀಕ್ಷಿಸಲು ಯಾವುದೇ ವರ್ಗವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ)',
      previewHint: 'ಮುನ್ನೋಟ: ಇತಿಹಾಸ, ರಂಗ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ · ಎಲ್ಲವನ್ನೂ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
      allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
      viewOriginal: 'ಮೂಲ ಚಿತ್ರ ನೋಡಿ',
      archiveLabel: 'ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್ ಟ್ರಸ್ಟ್ ಸಂಗ್ರಹ',
      photosUnit: 'ಮೂಲ ಟ್ರಸ್ಟ್ ಛಾಯಾಚಿತ್ರಗಳು',
      categoriesUnit: 'ಗ್ಯಾಲರಿ ವರ್ಗಗಳು',
      showingLabel: 'ತೋರಿಸಲಾಗುತ್ತಿದೆ:',
      ofLabel: '/',
      showAllPrefix: 'ಎಲ್ಲಾ',
    },
    videos: {
      eyebrow: 'ಅಧಿಕೃತ ವೀಡಿಯೊ ಸಂಗ್ರಹ',
      heading: 'ಯೂಟ್ಯೂಬ್‌ನಲ್ಲಿ ಅಧಿಕೃತ ಟ್ರಸ್ಟ್ ಕಾರ್ಯಕ್ರಮಗಳು',
      subheading:
        'MYTRI CREATIONS C R C TRUST (R) ನ ಅಧಿಕೃತ ಯೂಟ್ಯೂಬ್ ಪ್ರಸಾರಗಳು, ಧಾರಾವಾಹಿ ಸಂಚಿಕೆಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳ ರೆಕಾರ್ಡಿಂಗ್‌ಗಳನ್ನು ವರ್ಗಗಳಾಗಿ ಜೋಡಿಸಲಾಗಿದೆ.',
      visitChannel: 'ನಮ್ಮ ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ',
      verifiedLabel: 'ದೃಢೀಕೃತ ವೀಡಿಯೊಗಳು',
      embeddedLabel: 'ಇನ್-ಪೇಜ್ ಪ್ಲೇಯರ್',
      mediaBroadcastsLabel: 'ಮಾಧ್ಯಮ ಮತ್ತು ಪ್ರಸಾರಗಳು:',
      allProgrammes: 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು',
      otherProgrammes: 'ಇತರೆ ಅಧಿಕೃತ ಕಾರ್ಯಕ್ರಮಗಳು',
      selectedPrefix: 'ಆಯ್ದ ಕಾರ್ಯಕ್ರಮ',
      stageHint:
        'ಈ ಪುಟದಲ್ಲೇ ನೇರವಾಗಿ ವೀಕ್ಷಿಸಿ ಅಥವಾ @EdwardShamprasad ಅಧಿಕೃತ ಚಾನೆಲ್‌ನ ಕೆಳಗಿನ ಯಾವುದೇ ಸಂಚಿಕೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      playEmbedded: 'ವೀಡಿಯೊ ಪ್ಲೇ ಮಾಡಿ',
      closePlayer: 'ಪ್ಲೇಯರ್ ಮುಚ್ಚಿರಿ',
      openOnYouTube: 'ಯೂಟ್ಯೂಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
      watchHere: 'ಇಲ್ಲಿ ವೀಕ್ಷಿಸಿ',
      nowPlaying: 'ಪ್ಲೇ ಆಗುತ್ತಿದೆ',
      youTubeShort: 'ಯೂಟ್ಯೂಬ್',
      videoSingular: 'ವೀಡಿಯೊ',
      videoPlural: 'ವೀಡಿಯೊಗಳು',
    },
    leadership: {
      eyebrow: '02 · ನಾಯಕತ್ವ ಮತ್ತು ಆಡಳಿತ',
      heading: 'ಪದಾಧಿಕಾರಿಗಳು ಮತ್ತು ಟ್ರಸ್ಟಿಗಳ ಮಂಡಳಿ',
      subheading:
        'ದೂರದೃಷ್ಟಿಯ ಆಧ್ಯಾತ್ಮಿಕ ನಾಯಕತ್ವ, ತರಬೇತಿ ಪಡೆದ ರಂಗ ಕಲಾವಿದರು ಮತ್ತು ಸಮರ್ಪಿತ ಟ್ರಸ್ಟಿಗಳಿಂದ ಮಾರ್ಗದರ್ಶಿಸಲ್ಪಡುವ ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್ ಟ್ರಸ್ಟ್.',
      registeredNote: 'ನೋಂದಾಯಿತ ಸಾರ್ವಜನಿಕ ಧರ್ಮದತ್ತಿ ಟ್ರಸ್ಟ್',
      location: 'ಮೈಸೂರು, ಕರ್ನಾಟಕ',
      officeGovernanceLabel: 'ಕಚೇರಿ ಮತ್ತು ಆಡಳಿತ:',
      executiveHeading: 'ಕಾರ್ಯಕಾರಿ ಪದಾಧಿಕಾರಿಗಳು',
      executiveSubtitle:
        'ಸೇವಾ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಟ್ರಸ್ಟ್ ನಿರ್ವಹಣೆಯನ್ನು ಮುನ್ನಡೆಸುವ ಅಧ್ಯಕ್ಷರು, ಕಾರ್ಯದರ್ಶಿ ಮತ್ತು ಖಜಾಂಚಿ.',
      executiveCount: '3 ಕಾರ್ಯಕಾರಿ ಅಧಿಕಾರಿಗಳು',
      trusteesHeading: 'ಟ್ರಸ್ಟಿಗಳ ಮಂಡಳಿ',
      trusteesSubtitle:
        'ಪ್ರಾರ್ಥನಾಪೂರ್ಣ ಮಾರ್ಗದರ್ಶನ, ಪಾರದರ್ಶಕತೆ ಮತ್ತು ಸಮುದಾಯ ಸೇವೆಯನ್ನು ಎತ್ತಿಹಿಡಿಯುವ ಟ್ರಸ್ಟಿಗಳು.',
      trusteesCount: '4 ಟ್ರಸ್ಟಿಗಳು',
      directPhone: 'ನೇರ ದೂರವಾಣಿ',
      charterHeading: 'ಧರ್ಮದತ್ತಿ ನಿರ್ವಹಣೆ ಮತ್ತು ಜವಾಬ್ದಾರಿ ಸನ್ನದು',
      stewardshipPillars: [
        {
          title: 'ನೋಂದಾಯಿತ ಧರ್ಮದತ್ತಿ ಆಡಳಿತ',
          detail:
            'ಪಾರದರ್ಶಕ ಆರ್ಥಿಕ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಟ್ರಸ್ಟಿಗಳ ಜವಾಬ್ದಾರಿಯೊಂದಿಗೆ ಅಧಿಕೃತ ಸಾರ್ವಜನಿಕ ಧರ್ಮದತ್ತಿ ಟ್ರಸ್ಟ್ ಡೀಡ್ ಅಡಿಯಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
        },
        {
          title: 'ಬೈಬಲ್ ಮತ್ತು ಸಿದ್ಧಾಂತ ನಿಷ್ಠೆ',
          detail:
            'ಎಲ್ಲಾ ನಾಟಕ ಕಥೆಗಳು, ದೂರದರ್ಶನ ಪ್ರಸಾರಗಳು ಮತ್ತು ಬೋಧನೆಗಳು ಪವಿತ್ರ ಗ್ರಂಥಕ್ಕೆ ನಿಷ್ಠವಾಗಿವೆ.',
        },
        {
          title: 'ಎಲ್ಲರಿಗೂ ಲಭ್ಯವಿರುವ ಸಲಹಾ ಕಾಳಜಿ',
          detail:
            'ಆರ್ಥಿಕ ಸ್ಥಿತಿಯ ಭೇದವಿಲ್ಲದೆ ಸಂಪೂರ್ಣ ಗೌಪ್ಯತೆ ಮತ್ತು ಕರುಣೆಯಿಂದ ಸಲಹಾ ಸೇವೆಗಳನ್ನು ನೀಡಲಾಗುತ್ತದೆ.',
        },
      ],
    },
    visionMission: {
      eyebrow: '03 · ದೃಷ್ಟಿ ಮತ್ತು ಅಧಿಕೃತ ಟ್ರಸ್ಟ್ ಉದ್ದೇಶಗಳು',
      heading: 'ದೃಷ್ಟಿ ಮತ್ತು ಉದ್ದೇಶಗಳು — ಕ್ರಿಸ್ತನನ್ನು ಸಾರುವುದು ಮತ್ತು ಅವರ ವಾಕ್ಯವನ್ನು ಸಂರಕ್ಷಿಸುವುದು',
      subheading:
        'ಪವಿತ್ರ ಗ್ರಂಥದಲ್ಲಿ ಬೇರೂರಿದ್ದು ಕ್ರಿಶ್ಚಿಯನ್ ಆಡಿಯೋ ಸಾಹಿತ್ಯ, ಸಾಂಸ್ಕೃತಿಕ ಸುವಾರ್ತಾ ಪ್ರಚಾರ ಮತ್ತು ಕರುಣಾಮಯ ಬೈಬಲ್ ಸಲಹೆಗೆ ಸಮರ್ಪಿತವಾಗಿದೆ.',
      visionHeading: 'ದೃಷ್ಟಿ',
      mandateEyebrow: 'ಮೂಲ ಟ್ರಸ್ಟ್ ಗುರಿ · ಅಧಿಕೃತ ಉದ್ದೇಶಗಳು',
      mandateHeading: 'ಕ್ರಿಶ್ಚಿಯನ್ ಸೇವೆಯ ಮೂರು ಸ್ತಂಭಗಳು',
      mandateSubtitle:
        'ಕನ್ನಡ ಕ್ರಿಶ್ಚಿಯನ್ ಸಾಹಿತ್ಯವನ್ನು ಆಡಿಯೋ ರೂಪದಲ್ಲಿ ಸಂರಕ್ಷಿಸುವುದು, ಸಾಂಸ್ಕೃತಿಕ ಕಲೆಗಳ ಮೂಲಕ ಕ್ರಿಸ್ತರ ದ್ವಿತೀಯ ಆಗಮನವನ್ನು ಸಾರುವುದು ಮತ್ತು ಬೈಬಲ್ ಸಲಹೆ ನೀಡುವುದು.',
      coreWingsEyebrow: 'ದೃಷ್ಟಿ ಮತ್ತು ಧ್ಯೇಯ · ಮೂರು ಪ್ರಮುಖ ಸೇವಾ ವಿಭಾಗಗಳು',
      coreWingsHeading: 'ಮೂರು ಪ್ರಮುಖ ಸೇವಾ ವಿಭಾಗಗಳು',
      coreWingsSubtitle:
        'ಸಾಂಸ್ಕೃತಿಕ ಮತ್ತು ಬೆಳಕು-ಧ್ವನಿ ಸೇವೆ, ಡಿಜಿಟಲ್ ಕ್ರಿಶ್ಚಿಯನ್ ಸಾಹಿತ್ಯ ಗ್ರಂಥಾಲಯ ಮತ್ತು ಆಡಿಯೋಬುಕ್ಸ್ ಹಾಗೂ ಆನ್‌ಲೈನ್ ಸಲಹಾ ಕೇಂದ್ರ.',
      activeWingsHeading: 'ಸಕ್ರಿಯ ಸೇವಾ ವಿಭಾಗಗಳು',
      activeWingsSubtitle:
        'ನಮ್ಮ ನಿರಂತರ ಸಾರ್ವಜನಿಕ ಮತ್ತು ಪಾಸ್ಟೋರಲ್ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ವೀಕ್ಷಿಸಲು ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      visitYouTube: 'ನಮ್ಮ ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ',
      audiobooksDesk: 'ಆಡಿಯೋಬುಕ್ಸ್ ವಿಭಾಗ:',
      soundLightBookings: 'ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಬುಕಿಂಗ್:',
      inviteFlagship: 'ಪ್ರಮುಖ ಕಾರ್ಯಕ್ರಮವನ್ನು ಆಹ್ವಾನಿಸಿ',
    },
    counselling: {
      eyebrow: '04 · ಪಾಸ್ಟೋರಲ್ ಮತ್ತು ಕುಟುಂಬ ಕಾಳಜಿ',
      heading: 'ಬೈಬಲ್ ಸಲಹಾ ಸೇವೆಗಳು',
      subheading: 'ಪವಿತ್ರ ಗ್ರಂಥ, ಗೌಪ್ಯತೆ ಮತ್ತು ಕರುಣೆಯಲ್ಲಿ ಬೇರೂರಿರುವ ಮಾರ್ಗದರ್ಶನ',
      servicesHeading: 'ಸಲಹಾ ಸೇವಾ ವಿಭಾಗಗಳು',
      confidentialityHeading: 'ಪಾಸ್ಟೋರಲ್ ಗೌಪ್ಯತಾ ವಾಗ್ದಾನ',
      requestCta: 'ವೈಯಕ್ತಿಕ ಅಥವಾ ಕುಟುಂಬ ಸಲಹೆಗಾಗಿ ವಿನಂತಿಸಿ',
      focusAreasHeading: 'ಪ್ರಮುಖ ಸಲಹಾ ಕ್ಷೇತ್ರಗಳು',
      focusAreasSubtitle:
        'ಕುಟುಂಬಗಳು, ಯುವಜನರು ಮತ್ತು ನವೀಕರಣವನ್ನು ಹುಡುಕುತ್ತಿರುವ ವ್ಯಕ್ತಿಗಳಿಗಾಗಿ ಆಧ್ಯಾತ್ಮಿಕ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಕಾಳಜಿ.',
    },
    donate: {
      eyebrow: 'ಅಧಿಕೃತ UPI ದೇಣಿಗೆ · ಕೆನರಾ ಬ್ಯಾಂಕ್',
      heading: 'ನಮ್ಮ ಸೇವೆಗೆ ಸಹಕರಿಸಿ / ದೇಣಿಗೆ',
      subheading:
        'ಸುವಾರ್ತಾ ಸೇವೆ, ಕನ್ನಡ ಕ್ರಿಶ್ಚಿಯನ್ ಆಡಿಯೋ ಸಾಹಿತ್ಯ, ರಂಗ ನಿರ್ಮಾಣಗಳು ಮತ್ತು ಸಲಹಾ ಸೇವೆಗಳನ್ನು ಬೆಂಬಲಿಸಲು ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್ ಟ್ರಸ್ಟ್‌ನೊಂದಿಗೆ ಸ್ವಯಂಪ್ರೇರಿತವಾಗಿ ಪಾಲುದಾರರಾಗಿ.',
      bankName: 'ಕೆನರಾ ಬ್ಯಾಂಕ್ · BHIM UPI',
      officialUpiLabel: 'ಅಧಿಕೃತ UPI ID',
      copyUpi: 'UPI ID ನಕಲಿಸಿ',
      copied: 'ನಕಲಿಸಲಾಗಿದೆ!',
      copyError: 'ದಯವಿಟ್ಟು UPI ID ಅನ್ನು ಕೈಯಾರೆ ನಕಲಿಸಿ:',
      scanNote:
        'ಮೈತ್ರಿ ಕ್ರಿಯೇಷನ್ಸ್ ಟ್ರಸ್ಟ್‌ಗೆ ನೇರವಾಗಿ ದೇಣಿಗೆ ನೀಡಲು GPay, PhonePe, Paytm ಅಥವಾ ಯಾವುದೇ BHIM UPI ಆ್ಯಪ್‌ನಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.',
      helperEyebrow: 'ಪಾವತಿ ಪೂರ್ಣಗೊಂಡ ನಂತರ',
      helperHeading: 'ಪಾವತಿ ದೃಢೀಕರಣ ಸಹಾಯಕ',
      helperIntroBefore: 'ಕೆಳಗೆ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ, ನಂತರ ',
      helperIntroStrong: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ',
      helperIntroAfter:
        ' ಬಟನ್ ಒತ್ತಿ ನಿಮ್ಮ ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ ಅನ್ನು ಸುಲಭವಾಗಿ ಕಳುಹಿಸಿ.',
      selectedEventLabel: 'ಆಯ್ದ ಕಾರ್ಯಕ್ರಮ',
      selectedEventDetails: 'ಜಯಶಾಲಿಗಳು — 09/01/2027, ಕರ್ನಾಟಕ ಕಲಾ ಮಂದಿರ, ಮೈಸೂರು',
      fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
      fullNamePlaceholder: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
      phoneLabel: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
      phonePlaceholder: '+91 98XXXXXXXX',
      amountLabel: 'ಮೊತ್ತ (₹)',
      amountPlaceholder: '1000',
      purposeLabel: 'ಉದ್ದೇಶ',
      utrLabel: 'UPI ವಹಿವಾಟು ID / UTR ಸಂಖ್ಯೆ',
      optionalTag: '(ಐಚ್ಛಿಕ)',
      utrPlaceholder: 'ಉದಾ: 4356XXXXXXXX',
      confirmWhatsApp: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ',
      whatsAppHintPrefix: 'ನಿಮ್ಮ ವಿವರಗಳೊಂದಿಗೆ ವಾಟ್ಸಾಪ್ (',
      whatsAppHintSuffix: ') ತೆರೆಯುತ್ತದೆ, ಅಲ್ಲಿ ನೀವು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಲಗತ್ತಿಸಬಹುದು.',
      refundNote:
        'ಸೇವಾ ದೇಣಿಗೆಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಮರುಪಾವತಿಗೆ ಒಳಪಡುವುದಿಲ್ಲ; ತಪ್ಪಾಗಿ ಎರಡು ಬಾರಿ ಪಾವತಿಯಾಗಿದ್ದರೆ ಅಥವಾ ಪಾಸ್ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ 24 ಗಂಟೆಯೊಳಗೆ UTR ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಸಹಿತ WhatsApp (+91 91801 49293) ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ.',
      receiptsHeading: 'ಅಧಿಕೃತ ರಶೀದಿಗಳು ಮತ್ತು ವಿಚಾರಣೆಗಳು',
      receiptsTextPrefix: 'ಅಧಿಕೃತ ದೇಣಿಗೆ ರಶೀದಿಗಳು ಮತ್ತು ವಿಚಾರಣೆಗಳಿಗಾಗಿ (',
      receiptsTextSuffix: '), ದಯವಿಟ್ಟು ನಮಗೆ ಇಮೇಲ್ ಮಾಡಿ:',
      purposeLabels: {
        'General Donation': 'ಸಾಮಾನ್ಯ ದೇಣಿಗೆ',
        "Event Pass – 'Jayashaligalu'": "ಕಾರ್ಯಕ್ರಮದ ಪಾಸ್ – 'ಜಯಶಾಲಿಗಳು'",
        'Sponsor a Program': 'ಕಾರ್ಯಕ್ರಮವನ್ನು ಪ್ರಾಯೋಜಿಸಿ',
      },
    },
    contact: {
      eyebrow: 'ಸಂಪರ್ಕ ಮತ್ತು ಸೇವಾ ಬುಕಿಂಗ್',
      heading: 'ಸಂಪರ್ಕಿಸಿ',
      subheading:
        'ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ ಅಥವಾ ನಾಟಕ ಕಾರ್ಯಕ್ರಮಕ್ಕಾಗಿ ನಮ್ಮ ತಂಡವನ್ನು ಆಹ್ವಾನಿಸಿ, ಗೌಪ್ಯ ಸಲಹೆಗಾಗಿ ಸಮಯ ನಿಗದಿಪಡಿಸಿ ಅಥವಾ ಸಾಮಾನ್ಯ ಬೆಂಬಲಕ್ಕಾಗಿ ಟ್ರಸ್ಟ್ ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      readyHeading: 'ನಿಮ್ಮ ವಿಚಾರಣೆ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಿದ್ಧವಾಗಿದೆ',
      thankYouPrefix: 'ಧನ್ಯವಾದಗಳು, ',
      preparedSuffix:
        'ವಾಟ್ಸಾಪ್ (+91 91801 49293) ಗಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ. ವಾಟ್ಸಾಪ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ತೆರೆಯದಿದ್ದರೆ, ಕೆಳಗಿನ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.',
      refNumber: 'ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ',
      loggedDate: 'ದಾಖಲಾದ ದಿನಾಂಕ',
      contactProvided: 'ನೀಡಿದ ಸಂಪರ್ಕ',
      requestType: 'ವಿನಂತಿಯ ವಿಧ',
      churchInstitution: 'ಚರ್ಚ್ / ಸಂಸ್ಥೆ',
      openWhatsAppBtn: 'ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ತೆರೆಯಿರಿ',
      submitAnotherBtn: 'ಮತ್ತೊಂದು ವಿನಂತಿ ಸಲ್ಲಿಸಿ',
      howCanWeServe: 'ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸೇವೆ ಮಾಡಬಹುದು? / ವಿನಂತಿಯ ವಿಧ',
      directDepartmentEmail: 'ನೇರ ವಿಭಾಗದ ಇಮೇಲ್:',
      fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
      fullNamePlaceholder: 'ಉದಾ: ಸ್ಯಾಮ್ಯುಯೆಲ್ ಥಾಮಸ್',
      phoneEmailLabel: 'ದೂರವಾಣಿ / ಇಮೇಲ್',
      phoneEmailPlaceholder: '+91 98450 00000 ಅಥವಾ name@example.org',
      orgLabel: 'ಚರ್ಚ್ ಅಥವಾ ಸಂಸ್ಥೆಯ ಹೆಸರು',
      orgPlaceholder: 'ಉದಾ: ಸೇಂಟ್ ಜಾನ್ಸ್ ಚರ್ಚ್ ಅಥವಾ ಕಾಲೇಜು ಫೆಲೋಶಿಪ್',
      optionalTag: '(ಐಚ್ಛಿಕ)',
      messageLabel: 'ಸಂದೇಶ',
      sendMessageBtn: 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
      whatsAppNote:
        'ನಿಮ್ಮ ವಿಚಾರಣೆಯೊಂದಿಗೆ ವಾಟ್ಸಾಪ್ (+91 91801 49293) ತೆರೆಯುತ್ತದೆ · ಗೌಪ್ಯವಾಗಿ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ',
      recentRequestsHeading: 'ಈ ಅವಧಿಯಲ್ಲಿ ದಾಖಲಾದ ಇತ್ತೀಚಿನ ವಿನಂತಿಗಳು',
      trustInfoHeading: 'ಟ್ರಸ್ಟ್ ಮಾಹಿತಿ',
      registeredTitleLabel: 'ನೋಂದಾಯಿತ ಶೀರ್ಷಿಕೆ',
      registrationNoLabel: 'ಟ್ರಸ್ಟ್ ನೋಂದಣಿ ಸಂಖ್ಯೆ',
      officeAddressLabel: 'ಕಚೇರಿ ವಿಳಾಸ',
      officialEmailLabel: 'ಅಧಿಕೃತ ಇಮೇಲ್',
      contactNumbersLabel: 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳು',
      departmentEmailsHeading: 'ಅಧಿಕೃತ ವಿಭಾಗದ ಇಮೇಲ್‌ಗಳು',
      socialChannelsHeading: 'ಮಾಧ್ಯಮ ಮತ್ತು ಸಾಮಾಜಿಕ ಚಾನೆಲ್‌ಗಳು',
      requestTypeLabels: {
        program: 'ಬೆಳಕು ಮತ್ತು ಧ್ವನಿ / ನಾಟಕ ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಆಹ್ವಾನಿಸಿ',
        counselling: 'ವೈಯಕ್ತಿಕ ಅಥವಾ ಕುಟುಂಬ ಸಲಹೆಗಾಗಿ ವಿನಂತಿಸಿ',
        volunteer: 'ಸ್ವಯಂಸೇವಕರಾಗಿ / ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ',
        partnership: 'ಚರ್ಚ್ ಪಾಲುದಾರಿಕೆ',
        general: 'ಸಾಮಾನ್ಯ ವಿಚಾರಣೆ / ಟ್ರಸ್ಟ್‌ಗೆ ಸಹಕರಿಸಿ',
      },
    },
    footer: {
      missionBlurb:
        'ನಾಟಕ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ದೂರದರ್ಶನ ಮತ್ತು ಸಲಹಾ ಸೇವೆಯ ಮೂಲಕ ಸಮಗ್ರ ಸುವಾರ್ತೆಯನ್ನು ಸಾರುತ್ತಾ — ಸಭೆಯನ್ನು ಮತ್ತು ಜಗತ್ತನ್ನು ಉದ್ದೇಶಪೂರ್ಣ ಜೀವನಕ್ಕೆ ಹಾಗೂ ಪ್ರಭು ಯೇಸು ಕ್ರಿಸ್ತರ ದ್ವಿತೀಯ ಆಗಮನಕ್ಕೆ ಸಿದ್ಧಪಡಿಸುತ್ತಿದ್ದೇವೆ.',
      quickNavHeading: 'ತ್ವರಿತ ನ್ಯಾವಿಗೇಷನ್',
      trustInfoHeading: 'ಟ್ರಸ್ಟ್ ಮಾಹಿತಿ',
      registeredTitle: 'ನೋಂದಾಯಿತ ಶೀರ್ಷಿಕೆ',
      registrationNo: 'ಟ್ರಸ್ಟ್ ನೋಂದಣಿ ಸಂಖ್ಯೆ',
      officeAddress: 'ಕಚೇರಿ ವಿಳಾಸ',
      officialEmail: 'ಅಧಿಕೃತ ಇಮೇಲ್',
      contactNumbers: 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳು',
      youtubeChannel: 'ಅಧಿಕೃತ ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್',
      visitYouTube: 'ನಮ್ಮ ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ',
      allRightsReserved: 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      ministryTagline: 'ಲಾಭರಹಿತ ಸಾಂಸ್ಕೃತಿಕ, ಧಾರ್ಮಿಕ ಮತ್ತು ಸಲಹಾ ಸೇವೆ',
      quickLinks: {
        home: 'ಮುಖಪುಟ',
        legacy: 'ಪರಂಪರೆ',
        mediaArchive: 'ಮಾಧ್ಯಮ ಸಂಗ್ರಹ',
        gallery: 'ಚಿತ್ರಗಳಲ್ಲಿ ಸೇವೆ',
        leadership: 'ನಾಯಕತ್ವ',
        visionMission: 'ದೃಷ್ಟಿ ಮತ್ತು ಧ್ಯೇಯ',
        counselling: 'ಸಲಹಾ ಕೇಂದ್ರ',
        donate: 'ದೇಣಿಗೆ',
        contact: 'ಸಂಪರ್ಕಿಸಿ',
      },
    },
  },
};
