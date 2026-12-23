import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { RouteUnderlineLink } from '../components/RouteUnderlineLink';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PROGRAMS = [
  { label: 'Velocity', href: 'https://www.founderos.com/velocity' },
  { label: 'Edge', href: 'https://www.founderos.com/edge' },
  { label: 'Flagship', href: 'https://www.founderos.com/flagship' },
];

const COMPANY = [
  { label: 'About', href: 'https://www.founderos.com/about' },
  { label: 'Book a call', href: 'https://www.founderos.com/apply' },
  { label: 'Privacy Policy', href: 'https://www.founderos.com/privacy-policy' },
  { label: 'Terms of Service', href: 'https://www.founderos.com/terms-of-service' },
];

const SOCIALS = [
  { label: 'X', href: 'https://x.com/matt_gray_' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mattgray1' },
  { label: 'YouTube', href: 'https://www.youtube.com/@realmattgray' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@realmattgray' },
  { label: 'Instagram', href: 'https://www.instagram.com/matthgray' },
  { label: 'Spotify', href: 'https://open.spotify.com/show/2OAaHpzK2XInvo3KL5EotD' },
];

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !wordmarkRef.current || !footerRef.current) return;

      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 52, opacity: 0.15 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        },
      );
    },
    { scope: footerRef, dependencies: [reducedMotion] },
  );

  return (
    <footer
      ref={footerRef}
      className="relative z-10 w-full overflow-hidden bg-[#0E1B2C] text-white pt-16 sm:pt-20 lg:pt-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 lg:grid-cols-12">
          {/* Positioning line */}
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-bold leading-snug tracking-[-0.025em] text-white sm:text-[26px] max-w-[28ch]">
              The step-by-step operating system to build a profitable founder-led brand.
            </p>
            <p className="mt-5 text-[14px] text-white/60">
              Concept design. Not affiliated with Founder OS.
            </p>
          </div>

          {/* Programs */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div>
              <h2 className="text-[14px] font-semibold text-white/55">Programs</h2>
              <ul className="mt-4 space-y-3 text-[15px]">
                {PROGRAMS.map((item) => (
                  <li key={item.label}>
                    <RouteUnderlineLink
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/90 hover:text-[#FFC531] transition-colors"
                    >
                      {item.label}
                    </RouteUnderlineLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[14px] font-semibold text-white/55">Company</h2>
              <ul className="mt-4 space-y-3 text-[15px]">
                {COMPANY.map((item) => (
                  <li key={item.label}>
                    <RouteUnderlineLink
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/90 hover:text-[#FFC531] transition-colors"
                    >
                      {item.label}
                    </RouteUnderlineLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[14px] font-semibold text-white/55">Follow</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[15px] sm:grid-cols-1">
                {SOCIALS.map((item) => (
                  <li key={item.label}>
                    <RouteUnderlineLink
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/90 hover:text-[#FFC531] transition-colors"
                    >
                      {item.label}
                    </RouteUnderlineLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Scroll-revealed huge wordmark */}
        <div className="overflow-hidden pt-8 pb-6 sm:pt-10 sm:pb-8">
          <div
            ref={wordmarkRef}
            aria-hidden="true"
            className="font-display text-[clamp(3.6rem,18vw,16.5rem)] font-extrabold leading-[0.82] tracking-[-0.055em] text-white select-none will-change-transform whitespace-nowrap"
          >
            Founder OS
          </div>
        </div>
      </div>
    </footer>
  );
}
