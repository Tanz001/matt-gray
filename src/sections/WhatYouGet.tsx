import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function WhatYouGet() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fanContainerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        if (reducedMotion || !fanContainerRef.current || !sectionRef.current) {
          return;
        }

        const leftGuide = fanContainerRef.current.querySelector('[data-guide="left"]');
        const centerGuide = fanContainerRef.current.querySelector('[data-guide="center"]');
        const rightGuide = fanContainerRef.current.querySelector('[data-guide="right"]');

        if (!leftGuide || !centerGuide || !rightGuide) return;

        // Start tightly stacked / overlapping
        gsap.set(leftGuide, { xPercent: 48, y: 24, rotation: -4, scale: 0.96 });
        gsap.set(centerGuide, { y: 0, rotation: 0, scale: 1 });
        gsap.set(rightGuide, { xPercent: -48, y: 24, rotation: 4, scale: 0.96 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'center 38%',
            scrub: true,
          },
        });

        // Fan out cleanly on scroll
        tl.to(
          leftGuide,
          { xPercent: -6, y: 18, rotation: -6, scale: 1, ease: 'none' },
          0,
        )
          .to(
            centerGuide,
            { y: -14, rotation: 0, scale: 1.02, ease: 'none' },
            0,
          )
          .to(
            rightGuide,
            { xPercent: 6, y: 18, rotation: 6, scale: 1, ease: 'none' },
            0,
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="what-you-get"
      ref={sectionRef}
      aria-label="Included field guides"
      className="relative z-10 w-full border-t border-[#C5CEDA] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="relative pl-10 lg:col-span-6 lg:pl-0">
            <span
              data-route-anchor="guides-bend"
              aria-hidden="true"
              className="absolute left-0 top-4 h-3.5 w-3.5 rounded-full bg-[#1F45E0] ring-4 ring-[#EEF1F4] lg:left-[-26px] lg:top-6"
            />
            <p className="text-[15px] font-medium text-[#1F45E0]">What you get</p>
            <h2 className="display-section mt-2 text-[#0E1B2C]">
              Three field guides included free.
            </h2>
          </div>

          <p className="max-w-[44ch] pl-10 text-[17px] leading-[1.6] text-[#0E1B2C]/76 lg:col-span-5 lg:col-start-8 lg:pl-0">
            Subscribe once and receive the Content GPS series alongside the workbook
            and checklist designed for founder-led brands.
          </p>
        </div>

        {/* Overlapping HTML/CSS Field Guides that fan out on scroll */}
        <div
          ref={fanContainerRef}
          className="relative mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-3 md:items-center md:gap-4 lg:gap-6"
        >
          {/* Guide 1: Content GPS series */}
          <article
            data-guide="left"
            className="relative z-20 flex aspect-[3/3.9] w-full flex-col justify-between overflow-hidden rounded-sm border border-[#1635B5] bg-[#1F45E0] p-7 text-white guide-cover-shadow will-change-transform sm:p-8 md:-rotate-3"
          >
            {/* Subtle cloth spine line */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-0 bottom-0 w-[1px] bg-white/20"
            />
            <div className="pl-3">
              <p className="text-sm font-medium text-white/80">Founder OS</p>
              <h3 className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
                Content GPS series
              </h3>
            </div>

            <svg
              viewBox="0 0 240 130"
              fill="none"
              className="my-auto w-full pl-3"
              aria-hidden="true"
            >
              <path
                d="M12 108 C 52 108, 60 32, 110 32 C 158 32, 148 92, 188 92 C 212 92, 222 50, 228 24"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M0 78 C 60 60, 128 96, 240 46"
                stroke="#FFFFFF"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <circle cx="12" cy="108" r="5" fill="#FFFFFF" />
              <circle cx="110" cy="32" r="5" fill="#FFFFFF" />
              <circle cx="188" cy="92" r="5" fill="#FFFFFF" />
              <circle cx="228" cy="24" r="7" fill="#FFC531" />
            </svg>

            <div className="flex items-center justify-between border-t border-white/25 pt-4 pl-3 text-sm font-medium text-white/85">
              <span>Field Guide 01</span>
              <span>Matt Gray</span>
            </div>
          </article>

          {/* Guide 2: Most Beautiful Business Model Workbook */}
          <article
            data-guide="center"
            className="relative z-30 flex aspect-[3/3.9] w-full flex-col justify-between overflow-hidden rounded-sm border border-[#0E1B2C] bg-[#0E1B2C] p-7 text-white guide-cover-shadow will-change-transform sm:p-8"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-0 bottom-0 w-[1px] bg-white/15"
            />
            <div className="pl-3">
              <p className="text-sm font-medium text-[#FFC531]">Founder OS</p>
              <h3 className="mt-4 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                Most Beautiful Business Model Workbook
              </h3>
            </div>

            <svg
              viewBox="0 0 240 120"
              fill="none"
              className="my-auto w-full pl-3 opacity-85"
              aria-hidden="true"
            >
              <rect x="8" y="18" width="224" height="84" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
              <path
                d="M24 84 C 68 78, 86 30, 128 50 C 170 70, 188 28, 216 26"
                stroke="#FFC531"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M24 96 C 72 90, 96 48, 138 66 C 180 84, 198 44, 216 42"
                stroke="#1F45E0"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex items-center justify-between border-t border-white/20 pt-4 pl-3 text-sm font-medium text-white/80">
              <span>Field Guide 02</span>
              <span>Workbook</span>
            </div>
          </article>

          {/* Guide 3: Clone Yourself Checklist */}
          <article
            data-guide="right"
            className="relative z-10 flex aspect-[3/3.9] w-full flex-col justify-between overflow-hidden rounded-sm border border-[#C5CEDA] bg-white p-7 text-[#0E1B2C] guide-cover-shadow will-change-transform sm:p-8 md:rotate-3"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-0 bottom-0 w-[1px] bg-[#C5CEDA]"
            />
            <div className="pl-3">
              <p className="text-sm font-medium text-[#1F45E0]">Founder OS</p>
              <h3 className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
                Clone Yourself Checklist
              </h3>
            </div>

            <div className="my-auto space-y-5 pl-3" aria-hidden="true">
              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#1F45E0] text-white">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6.2L5 8.7L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="h-[2px] w-4/5 bg-[#0E1B2C]/18" />
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#FFC531] text-[#0E1B2C]">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6.2L5 8.7L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="h-[2px] w-3/4 bg-[#0E1B2C]/18" />
              </div>
              <div className="flex items-center gap-3">
                <span className="h-5 w-5 shrink-0 rounded-[2px] border-2 border-[#C5CEDA]" />
                <span className="h-[2px] w-2/3 bg-[#0E1B2C]/12" />
              </div>
              <div className="flex items-center gap-3">
                <span className="h-5 w-5 shrink-0 rounded-[2px] border-2 border-[#C5CEDA]" />
                <span className="h-[2px] w-4/6 bg-[#0E1B2C]/12" />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#C5CEDA] pt-4 pl-3 text-sm font-medium text-[#0E1B2C]/70">
              <span>Field Guide 03</span>
              <span>Checklist</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
