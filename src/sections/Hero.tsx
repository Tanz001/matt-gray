import { useEffect, useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap';
import { MagneticButton } from '../components/MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroProps {
  onGetFramework: () => void;
}

export function Hero({ onGetFramework }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !headlineRef.current) {
        return;
      }

      let splitInstance: SplitText | null = null;

      const initSplit = () => {
        if (!headlineRef.current) return;
        splitInstance = new SplitText(headlineRef.current, {
          type: 'lines',
          mask: 'lines',
        });

        gsap.from(splitInstance.lines, {
          yPercent: 108,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('[data-hero-reveal]', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          delay: 0.25,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      };

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(initSplit);
      } else {
        initSplit();
      }

      return () => {
        splitInstance?.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  // Desktop pointer-reactive layered book & documents composition
  useEffect(() => {
    const container = stackRef.current;
    if (!container || reducedMotion) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    const rotateYTo = gsap.quickTo(container, 'rotationY', {
      duration: 0.65,
      ease: 'power3.out',
    });
    const rotateXTo = gsap.quickTo(container, 'rotationX', {
      duration: 0.65,
      ease: 'power3.out',
    });

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      rotateYTo(nx * 11);
      rotateXTo(-ny * 9);
    };

    const handleLeave = () => {
      rotateYTo(0);
      rotateXTo(0);
    };

    window.addEventListener('pointermove', handleMove);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      gsap.set(container, { rotationX: 0, rotationY: 0 });
    };
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-center pt-24 pb-16 sm:pt-28 lg:pt-24 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left column: Asymmetric editorial copy */}
        <div className="relative lg:col-span-7 xl:col-span-7">
          <p
            data-hero-reveal
            className="mb-5 text-[15px] font-medium text-[#1F45E0] sm:text-base"
          >
            The Founder OS Newsletter, free
          </p>

          <h1
            ref={headlineRef}
            className="display-hero text-[#0E1B2C]"
          >
            <span className="block">Build trust.</span>
            <span className="block">Share your expertise.</span>
            <span className="block">Stay visible.</span>
          </h1>

          {/* Starting anchor for the continuous Content GPS route line */}
          <div className="relative mt-6 mb-7 flex items-center gap-4">
            <span
              data-route-anchor="hero-start"
              aria-hidden="true"
              className="relative z-20 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFC531] ring-4 ring-[#1F45E0]/20"
            />
            <div className="h-[1px] w-20 bg-[#C5CEDA]" aria-hidden="true" />
          </div>

          <p
            data-hero-reveal
            className="max-w-[54ch] text-[17px] leading-[1.6] text-[#0E1B2C]/82 sm:text-[18px]"
          >
            A newsletter for founder-led brands who lead with substance, not spin.
            Subscribe and get the Content GPS series plus the Most Beautiful Business
            Model Workbook and the Clone Yourself Checklist.
          </p>

          <div
            data-hero-reveal
            className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
          >
            <MagneticButton
              type="button"
              onClick={onGetFramework}
              className="h-13 bg-[#1F45E0] px-7 text-[16px] font-semibold text-white hover:bg-[#1635B5]"
            >
              <span>Get the framework</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 3V13M8 13L4 9M8 13L12 9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>

            <p className="text-[15px] font-medium text-[#0E1B2C]/72 tabular-nums">
              Join 302,591 founders. One system a week.
            </p>
          </div>
        </div>

        {/* Right column: Layered book & documents composition */}
        <div
          data-hero-reveal
          className="relative flex items-center justify-center lg:col-span-5 xl:col-span-5 lg:justify-end"
          style={{ perspective: '1200px' }}
        >
          <div
            ref={stackRef}
            className="relative w-full max-w-[390px] aspect-[4/4.35] will-change-transform sm:max-w-[420px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Back layer: Clone Yourself Checklist folio */}
            <div
              className="absolute right-0 top-6 h-[74%] w-[68%] rounded-sm border border-[#C5CEDA] bg-white p-5 guide-cover-shadow"
              style={{ transform: 'rotate(7deg) translateZ(-28px)' }}
            >
              <div className="flex h-full flex-col justify-between border-t-2 border-[#0E1B2C] pt-3">
                <div>
                  <p className="font-display text-sm font-bold leading-snug text-[#0E1B2C]">
                    Clone Yourself Checklist
                  </p>
                  <div className="mt-4 space-y-2.5" aria-hidden="true">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-[2px] border border-[#1F45E0]" />
                      <span className="h-[2px] w-4/5 bg-[#C5CEDA]" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-[2px] border border-[#1F45E0]" />
                      <span className="h-[2px] w-3/5 bg-[#C5CEDA]" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-[2px] border border-[#C5CEDA]" />
                      <span className="h-[2px] w-4/6 bg-[#C5CEDA]" />
                    </div>
                  </div>
                </div>
                <p className="text-xs font-medium text-[#0E1B2C]/55">Founder OS</p>
              </div>
            </div>

            {/* Middle layer: Most Beautiful Business Model Workbook */}
            <div
              className="absolute left-0 bottom-4 h-[68%] w-[68%] rounded-sm border border-[#C5CEDA] bg-[#0E1B2C] p-5 text-white guide-cover-shadow"
              style={{ transform: 'rotate(-6deg) translateZ(10px)' }}
            >
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display text-[15px] font-bold leading-tight text-white">
                    Most Beautiful Business Model Workbook
                  </p>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFC531]" />
                </div>
                <svg
                  viewBox="0 0 180 60"
                  fill="none"
                  className="w-full opacity-60"
                  aria-hidden="true"
                >
                  <path
                    d="M4 46 C 40 42, 60 12, 96 28 C 132 44, 148 16, 176 14"
                    stroke="#C5CEDA"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 54 C 48 50, 74 28, 108 38 C 142 48, 156 26, 176 26"
                    stroke="#1F45E0"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="text-xs font-medium text-white/60">Workbook</p>
              </div>
            </div>

            {/* Foreground focal layer: Content GPS booklet */}
            <div
              className="absolute left-[14%] top-[12%] h-[74%] w-[69%] rounded-sm border border-[#1635B5] bg-[#1F45E0] p-6 text-white guide-cover-shadow"
              style={{ transform: 'rotate(-1.5deg) translateZ(42px)' }}
            >
              <div className="flex h-full flex-col justify-between">
                <div className="border-b border-white/25 pb-4">
                  <p className="text-xs font-medium text-white/80">
                    The Founder OS Newsletter
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] text-white">
                    Content GPS
                  </h2>
                </div>

                {/* Embedded miniature route illustration */}
                <svg
                  viewBox="0 0 200 120"
                  fill="none"
                  className="my-auto w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M14 98 C 44 98, 48 34, 88 34 C 128 34, 120 82, 152 82 C 174 82, 178 46, 186 24"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0 70 C 50 56, 98 86, 200 44"
                    stroke="#FFFFFF"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                  />
                  <path
                    d="M0 94 C 66 80, 122 108, 200 66"
                    stroke="#FFFFFF"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                  />
                  <circle cx="14" cy="98" r="5" fill="#FFFFFF" />
                  <circle cx="88" cy="34" r="5" fill="#FFFFFF" />
                  <circle cx="152" cy="82" r="5" fill="#FFFFFF" />
                  <circle cx="186" cy="24" r="7" fill="#FFC531" />
                </svg>

                <div className="flex items-center justify-between text-xs font-medium text-white/85">
                  <span>Matt Gray</span>
                  <span>Series</span>
                </div>
              </div>
            </div>

            {/* Clearly marked author photo placeholder card */}
            <div
              className="absolute -bottom-3 right-1 flex w-[144px] items-center gap-3 rounded-sm border border-dashed border-[#0E1B2C]/35 bg-[#EEF1F4] p-2.5 guide-cover-shadow"
              style={{ transform: 'rotate(2.5deg) translateZ(64px)' }}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-dashed border-[#0E1B2C]/30 bg-white text-[#0E1B2C]/45">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M5 19C5 15.8 8.1 13.5 12 13.5C15.9 13.5 19 15.8 19 19"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="min-w-0 leading-tight">
                <p className="text-[11px] font-semibold text-[#0E1B2C]">Matt Gray</p>
                <p className="text-[10px] text-[#0E1B2C]/60">Image placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
