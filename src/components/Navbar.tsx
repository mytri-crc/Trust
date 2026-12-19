import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { TRUST_REGISTRY } from '../data/trustContent';
import type { InquiryMode, PageRoute } from '../utils/trustLogic';
import { TrustLogoSlot } from './TrustLogoSlot';

interface NavbarProps {
  activePage: PageRoute;
  onSelectPage: (page: PageRoute) => void;
  onNavigateContact: (mode: InquiryMode) => void;
}

const NAV_ITEMS: Array<{ page: PageRoute; label: string; href: string }> = [
  { page: 'home', label: 'Home', href: '#home' },
  { page: 'legacy', label: 'Legacy', href: '#legacy' },
  { page: 'leadership', label: 'Leadership', href: '#leadership' },
  { page: 'vision-mission', label: 'Vision & Mission', href: '#vision-mission' },
  { page: 'counselling', label: 'Counselling', href: '#counselling' },
  { page: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ activePage, onSelectPage, onNavigateContact }: NavbarProps) {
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 xl:gap-8">
        {/* Zone 1: Trust Logo Slot + Single-line Trust wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          title={TRUST_REGISTRY.fullName}
          className="inline-flex items-center gap-2.5 text-[#0F2342] hover:text-[#17325C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B27]"
        >
          <TrustLogoSlot
            src={TRUST_REGISTRY.logoSrc}
            alt="Trust Logo"
            shape="square"
            size="sm"
            tone="light"
            priority
          />
          <span className="font-serif text-base sm:text-lg xl:text-[15px] font-semibold tracking-tight">
            Mytri Creations{' '}
            <span className="hidden xl:inline">Cultural, Religious and Counselling </span>
            Trust
          </span>
        </a>

        {/* Zone 2: Clean single-line page navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#1F2937]"
        >
          {NAV_ITEMS.map((item) => {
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
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateContact('program');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
          >
            Contact Us
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-[#E6E0D3] text-[#0F2342] hover:bg-[#F3F0E8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#E6E0D3] bg-[#FAF9F6] px-4 py-4 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-md"
        >
          {NAV_ITEMS.map((item) => {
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
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-[#E6E0D3]">
            <button
              type="button"
              onClick={handleMobileAction}
              className="w-full py-2.5 px-4 text-sm font-semibold text-[#FAF9F6] bg-[#0F2342] hover:bg-[#17325C] rounded transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
