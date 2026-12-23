import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

const QUOTES = [
  '“Matt takes you from 0 to 60”',
  '“Only newsletter I read”',
  '“Blown away by the value”',
];

export function ReaderWords() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const lines = gsap.utils.toArray<HTMLElement>('[data-quote-line]', sectionRef.current);

      lines.forEach((line, idx) => {
        const direction = idx % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          line,
          { xPercent: direction * -7 },
          {
            xPercent: direction * 7,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="reader-words"
      ref={sectionRef}
      aria-label="Reader words"
      className="relative z-10 w-full overflow-hidden bg-[#0E1B2C] text-white diagonal-entry-ink py-28 sm:py-36 lg:py-44"
    >
      {/* Subtle dark contour accent inside ink band */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 500"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-60 320 C 260 220, 480 420, 820 260 C 1100 130, 1280 280, 1520 180"
          stroke="#C5CEDA"
          strokeWidth="1.5"
        />
        <path
          d="M-60 380 C 280 270, 520 460, 860 310 C 1120 190, 1300 320, 1520 230"
          stroke="#C5CEDA"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative flex items-center gap-4 pl-10 lg:pl-0 mb-14 lg:mb-20">
          <span
            data-route-anchor="quotes-bend"
            aria-hidden="true"
            className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-[#FFC531] ring-4 ring-[#FFC531]/20 lg:left-[-26px]"
          />
          <p className="text-[15px] font-medium text-[#FFC531]">Reader words</p>
        </div>

        <div className="space-y-10 sm:space-y-14 lg:space-y-16">
          {QUOTES.map((quote, idx) => (
            <blockquote
              key={quote}
              data-quote-line
              className={`display-quote will-change-transform ${
                idx === 1
                  ? 'text-[#FFC531] lg:text-right'
                  : idx === 2
                    ? 'text-white lg:pl-[12%]'
                    : 'text-white'
              }`}
            >
              {quote}
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
