/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { UpcomingEventSection } from './components/UpcomingEventSection';
import { HomeOverviewSection } from './components/HomeOverviewSection';
import { LegacySection } from './components/LegacySection';
import { MediaArchiveStrip } from './components/MediaArchiveStrip';
import { LeadershipSection } from './components/LeadershipSection';
import { VisionMissionSection } from './components/VisionMissionSection';
import { ChurchPartnershipSection } from './components/ChurchPartnershipSection';
import { CounsellingSection } from './components/CounsellingSection';
import { MinistryGallerySection } from './components/MinistryGallerySection';
import { YouTubeProgramArchiveSection } from './components/YouTubeProgramArchiveSection';
import { DonateSection } from './components/DonateSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import {
  EVENT_PASS_DONATE_HREF,
  EVENT_PASS_PURPOSE_VALUE,
  resolveRouteFromHash,
  type InquiryMode,
  type PageRoute,
} from './utils/trustLogic';

function AppShell() {
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState<PageRoute>(() => {
    if (typeof window === 'undefined') {
      return 'home';
    }
    const resolved = resolveRouteFromHash(window.location.hash, window.location.search);
    if (
      resolved.page === 'home' &&
      !window.location.hash &&
      /\/donate\/?$/i.test(window.location.pathname)
    ) {
      return 'donate';
    }
    return resolved.page;
  });
  const [pendingAnchor, setPendingAnchor] = useState<string | undefined>(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }
    return resolveRouteFromHash(window.location.hash, window.location.search).anchorId;
  });
  const [donationPurpose, setDonationPurpose] = useState<string | undefined>(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }
    return resolveRouteFromHash(window.location.hash, window.location.search).donationPurpose;
  });
  const [donationPurposeNonce, setDonationPurposeNonce] = useState<number>(0);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('program');
  const [prefilledSubject, setPrefilledSubject] = useState<string | undefined>(undefined);
  const [prefillNonce, setPrefillNonce] = useState<number>(0);

  useEffect(() => {
    const handleHashChange = () => {
      const resolved = resolveRouteFromHash(window.location.hash, window.location.search);
      setActivePage(resolved.page);
      setPendingAnchor(resolved.anchorId);
      if (resolved.donationPurpose) {
        setDonationPurpose(resolved.donationPurpose);
        setDonationPurposeNonce((n) => n + 1);
      }
      if (!resolved.anchorId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!pendingAnchor) {
      return;
    }
    const targetId = pendingAnchor;
    let rafInner = 0;
    const rafOuter = window.requestAnimationFrame(() => {
      rafInner = window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({
            behavior: targetId === 'payment-confirmation' ? 'smooth' : 'auto',
            block: 'start',
          });
        }
        setPendingAnchor(undefined);
      });
    });
    return () => {
      window.cancelAnimationFrame(rafOuter);
      if (rafInner) {
        window.cancelAnimationFrame(rafInner);
      }
    };
  }, [activePage, pendingAnchor]);

  const navigateToPage = (page: PageRoute, anchorId?: string, nextHashOverride?: string) => {
    setActivePage(page);
    setPendingAnchor(anchorId);

    const nextHash = nextHashOverride ?? (anchorId ? `#${anchorId}` : `#${page}`);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', nextHash);
    }
    if (!anchorId && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const navigateToHref = (href: string) => {
    const resolved = resolveRouteFromHash(href);
    if (resolved.donationPurpose) {
      setDonationPurpose(resolved.donationPurpose);
      setDonationPurposeNonce((n) => n + 1);
    }
    navigateToPage(
      resolved.page,
      resolved.anchorId,
      resolved.donationPurpose ? href : undefined
    );
  };

  const navigateToDonateEventPass = () => {
    setDonationPurpose(EVENT_PASS_PURPOSE_VALUE);
    setDonationPurposeNonce((n) => n + 1);
    navigateToPage('donate', 'payment-confirmation', EVENT_PASS_DONATE_HREF);
  };

  const navigateToContact = (mode: InquiryMode, subject?: string) => {
    setInquiryMode(mode);
    setPrefilledSubject(subject);
    setPrefillNonce((n) => n + 1);
    navigateToPage('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1F2937]">
        <Navbar
          activePage={activePage}
          onSelectPage={(page) => navigateToPage(page)}
          onNavigateContact={(mode) => navigateToContact(mode)}
        />

        <main className="flex-1">
          {activePage !== 'home' && (
            <div className="bg-[#F3F0E8] border-b border-[#E6E0D3]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => navigateToPage('home')}
                  className="inline-flex items-center gap-1.5 font-medium text-[#0F2342] hover:text-[#856108] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.nav.backToHome}</span>
                </button>
                <div className="text-[#4B5563]">
                  <span>{t.nav.homeBreadcrumb}</span>
                  <span aria-hidden="true" className="mx-2">/</span>
                  <span className="font-medium text-[#0F2342]">{t.nav.pageLabels[activePage]}</span>
                </div>
              </div>
            </div>
          )}

          {activePage === 'home' && (
            <>
              <HeroSection
                onExploreMission={(page) => navigateToPage(page)}
                onRequestCounselling={(mode) => navigateToContact(mode)}
              />
              <UpcomingEventSection
                variant="home"
                onRegisterPasses={() => navigateToDonateEventPass()}
                onSupportDonate={() => navigateToPage('donate')}
              />
              <HomeOverviewSection onNavigateHref={navigateToHref} />
            </>
          )}

          {activePage === 'legacy' && (
            <>
              <LegacySection />
              <MediaArchiveStrip
                onInquireArchive={(mode, subject) => navigateToContact(mode, subject)}
                onNavigateHref={navigateToHref}
              />
              <MinistryGallerySection />
              <YouTubeProgramArchiveSection />
            </>
          )}

          {activePage === 'leadership' && <LeadershipSection />}

          {activePage === 'vision-mission' && (
            <>
              <VisionMissionSection
                onSelectProgramInquiry={(mode, subject) => navigateToContact(mode, subject)}
                onNavigateDonate={() => navigateToPage('donate')}
                onRegisterEventPass={() => navigateToDonateEventPass()}
              />
              <ChurchPartnershipSection
                onJoinMission={(mode, subject) => navigateToContact(mode, subject)}
              />
            </>
          )}

          {activePage === 'counselling' && (
            <CounsellingSection
              onRequestCounselling={(mode, subject) => navigateToContact(mode, subject)}
            />
          )}

          {activePage === 'donate' && (
            <DonateSection
              initialPurpose={donationPurpose}
              purposeNonce={donationPurposeNonce}
            />
          )}

          {activePage === 'contact' && (
            <ContactSection
              activeMode={inquiryMode}
              onModeChange={setInquiryMode}
              prefilledSubject={prefilledSubject}
              prefillNonce={prefillNonce}
            />
          )}
        </main>

        <Footer onNavigateHref={navigateToHref} />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
