import { useEffect, useRef, useState } from 'react';
import { RouteUnderlineLink } from '../components/RouteUnderlineLink';
import { MagneticButton } from '../components/MagneticButton';

const NAV_LINKS = [
  { label: 'Velocity', href: 'https://www.founderos.com/velocity' },
  { label: 'Edge', href: 'https://www.founderos.com/edge' },
  { label: 'Flagship', href: 'https://www.founderos.com/flagship' },
  { label: 'About', href: 'https://www.founderos.com/about' },
];

const APPLY_URL = 'https://www.founderos.com/apply';

interface NavbarProps {
  onScrollToTop: () => void;
}

export function Navbar({ onScrollToTop }: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastYRef = useRef(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (menuOpen) return;
      const currentY = window.scrollY;
      const delta = currentY - lastYRef.current;

      setScrolled(currentY > 24);

      if (currentY < 80) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastYRef.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        openButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-[#EEF1F4]/95 border-b border-[#C5CEDA]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-[72px] lg:px-12">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onScrollToTop();
            }}
            className="font-display text-xl font-extrabold tracking-[-0.03em] text-[#0E1B2C] whitespace-nowrap shrink-0"
          >
            Founder OS
          </a>

          {/* Zone 2: 4 single-line links (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#0E1B2C]/80"
          >
            {NAV_LINKS.map((link) => (
              <RouteUnderlineLink
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0E1B2C] transition-colors"
              >
                {link.label}
              </RouteUnderlineLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <MagneticButton
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.2}
                className="bg-[#0E1B2C] text-white px-5 py-2.5 text-[14px] hover:bg-[#1F45E0]"
              >
                Book a call
              </MagneticButton>
            </div>

            <button
              ref={openButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#C5CEDA] bg-[#EEF1F4] text-[#0E1B2C] cursor-pointer whitespace-nowrap shrink-0"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 6H17M3 10H17M3 14H12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-0 z-[60] flex flex-col justify-between bg-[#0E1B2C] text-white px-6 py-6 transition-all duration-300 lg:hidden ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-3'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-xl font-extrabold tracking-[-0.03em]">
            Founder OS
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openButtonRef.current?.focus();
            }}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex flex-col gap-5 my-auto">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline gap-4 border-b border-white/15 pb-4 font-display text-4xl font-bold tracking-[-0.03em] text-white hover:text-[#FFC531] transition-colors"
            >
              <span className="text-sm font-sans font-medium text-white/50 tabular-nums">
                0{index + 1}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="pt-6">
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center justify-center rounded-md bg-[#FFC531] px-6 py-4 text-base font-semibold text-[#0E1B2C] hover:bg-white transition-colors"
          >
            Book a call
          </a>
        </div>
      </div>
    </>
  );
}
