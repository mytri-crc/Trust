import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { TRUST_REGISTRY } from '../data/trustContent';
import { useLanguage } from '../context/LanguageContext';
import type { InquiryMode, PageRoute } from '../utils/trustLogic';
import { TrustLogoSlot } from './TrustLogoSlot';

interface NavbarProps {
  activePage: PageRoute;
  onSelectPage: (page: PageRoute) => void;
  onNavigateContact: (mode: InquiryMode) => void;
}

const NAV_PAGES: Array<{ page: Exclude<PageRoute, 'contact'>; href: string }> = [
  { page: 'home', href: '#home' },
  { page: 'legacy', href: '#legacy' },
  { page: 'leadership', href: '#leadership' },
  { page: 'vision-mission', href: '#vision-mission' },
  { page: 'counselling', href: '#counselling' },
  { page: 'donate', href: '#donate' },
];

export function Navbar({ activePage, onSelectPage, onNavigateContact }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    event.preventDefault();
    setMobileOpen(false);
    onSelectPage(page);
  };

  const handleMobileAction = () => {
    setMobileOpen(false);
    onNavigateContact('program');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E0D3] shadow-[0_2px_14px_-6px_rgba(15,35,66,0.08)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
        {/* Zone 1: Trust Logo Slot + Single-line Trust wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          title={t.brand.fullName}
          className="inline-flex items-center gap-2 sm:gap-2.5 text-[#0F2342] hover:text-[#17325C] transition-colors whitespace-nowrap shrink-0 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B27]"
        >
          <TrustLogoSlot
            src={TRUST_REGISTRY.logoSrc}
            alt="Trust Logo"
            shape="square"
            size="sm"
            tone="light"
            priority
          />
          <span className="font-serif text-[13px] sm:text-base xl:text-[15px] font-semibold tracking-tight truncate max-w-[140px] sm:max-w-none">
            <span className="hidden sm:inline">{t.brand.shortName} </span>
            <span className="sm:hidden">{language === 'kn' ? 'ಮೈತ್ರಿ ಟ್ರಸ್ಟ್' : 'Mytri Trust'}</span>
            <span className="hidden 2xl:inline">{t.brand.middleWords}</span>
            <span className="hidden sm:inline">{t.brand.suffix}</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line page navigation links */}
        <nav
          aria-label={t.nav.ariaPrimary}
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-sm font-medium text-[#1F2937]"
        >
          {NAV_PAGES.map((item) => {
            const isActive = activePage === item.page;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.page)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B27] ${
                  isActive
                    ? 'border-[#C59B27] text-[#0F2342] font-semibold'
                    : 'border-transparent hover:border-[#C59B27] hover:text-[#0F2342]'
                }`}
              >
                {t.nav.items[item.page]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (ಕನ್ನಡ | English) + Contact CTA + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t.nav.toggleAriaLabel}
            className="inline-flex items-center rounded-md border border-[#C59B27]/60 bg-[#FAF9F6] p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLanguage('kn')}
              aria-pressed={language === 'kn'}
              className={`px-2 sm:px-2.5 py-1 min-h-[30px] text-[11px] sm:text-xs font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap font-kannada focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C59B27] ${
                language === 'kn'
                  ? 'bg-[#0F2342] text-[#FAF9F6]'
                  : 'text-[#0F2342] hover:bg-[#F3F0E8]'
              }`}
            >
              ಕನ್ನಡ
            </button>
            <span aria-hidden="true" className="text-[#C59B27]/70 text-[11px] select-none px-0.5">
              |
            </span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2 sm:px-2.5 py-1 min-h-[30px] text-[11px] sm:text-xs font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C59B27] ${
                language === 'en'
                  ? 'bg-[#0F2342] text-[#FAF9F6]'
                  : 'text-[#0F2342] hover:bg-[#F3F0E8]'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateContact('program');
            }}
            className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
          >
            {t.nav.contactCta}
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-[#E6E0D3] text-[#0F2342] hover:bg-[#F3F0E8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label={t.nav.ariaMobile}
          className="lg:hidden border-t border-[#E6E0D3] bg-[#FAF9F6] px-4 py-4 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-md"
        >
          {NAV_PAGES.map((item) => {
            const isActive = activePage === item.page;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.page)}
                className={`block px-3 py-2.5 text-base font-medium rounded transition-colors ${
                  isActive
                    ? 'bg-[#0F2342] text-[#FAF9F6]'
                    : 'text-[#1F2937] hover:bg-[#F3F0E8] hover:text-[#0F2342]'
                }`}
              >
                {t.nav.items[item.page]}
              </a>
            );
          })}
          <div className="pt-3 border-t border-[#E6E0D3]">
            <button
              type="button"
              onClick={handleMobileAction}
              className="w-full py-2.5 px-4 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors cursor-pointer"
            >
              {t.nav.contactCta}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
