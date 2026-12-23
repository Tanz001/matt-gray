import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import {
  HandshakeIllustration,
  LighthouseIllustration,
  OpenNotebookIllustration,
} from '../components/StopIllustrations';
import { useReducedMotion } from '../hooks/useReducedMotion';

const STOPS = [
  {
    number: '01',
    title: 'Build trust',
    description:
      'Lead with substance so founders recognize the depth of your thinking before you ever ask for anything.',
    anchor: 'stop-1',
    Illustration: HandshakeIllustration,
  },
  {
    number: '02',
    title: 'Share your expertise',
    description:
      'Turn what you already know into clear weekly systems your audience can actually put to work.',
    anchor: 'stop-2',
    Illustration: OpenNotebookIllustration,
  },
  {
    number: '03',
    title: 'Stay visible',
    description:
      'Keep a steady signal in the feed so the right people remember your name when the moment arrives.',
    anchor: 'stop-3',
    Illustration: LighthouseIllustration,
  },
];

// Curving route path inside the pinned desktop stage (viewBox 0 0 1200 180)
const DESKTOP_STAGE_PATH =
  'M 40 90 C 210 90, 220 38, 360 38 C 500 38, 520 142, 660 142 C 800 142, 840 52, 980 52 C 1070 52, 1110 90, 1160 90';

const STOP_NODE_POSITIONS = [
  { x: 185, y: 74 },
  { x: 600, y: 120 },
  { x: 1015, y: 54 },
];

export function RouteStops() {
  const desktopSectionRef = useRef<HTMLElement | null>(null);
  const mobileSectionRef = useRef<HTMLElement | null>(null);
  const stagePathRef = useRef<SVGPathElement | null>(null);
  const stageMarkerRef = useRef<SVGGElement | null>(null);
  const [activeStop, setActiveStop] = useState(0);
  const reducedMotion = useReducedMotion();

  // Desktop pinned interactive route progression
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const section = desktopSectionRef.current;
        const path = stagePathRef.current;
        const marker = stageMarkerRef.current;
        if (!section || !path || !marker) return;

        const pathLength = path.getTotalLength();
        const panels = gsap.utils.toArray<HTMLElement>('[data-stop-panel]', section);
        const illusStrokes = gsap.utils.toArray<SVGPathElement>(
          '[data-draw-stroke]',
          section,
        );

        if (reducedMotion) {
          gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: 0 });
          gsap.set(marker, { opacity: 1 });
          gsap.set(panels, { opacity: 1, y: 0 });
          gsap.set(illusStrokes, { strokeDashoffset: 0 });
          setActiveStop(2);
          return;
        }

        // Prepare stroke draws for the route rail
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        // Prepare panels: Stop 1 visible at start, 2 & 3 cross-fade as marker advances
        panels.forEach((panel, idx) => {
          gsap.set(panel, {
            opacity: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 28,
            pointerEvents: idx === 0 ? 'auto' : 'none',
          });
        });

        // Prepare illustration strokes
        illusStrokes.forEach((stroke) => {
          const len = stroke.getTotalLength();
          gsap.set(stroke, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
        });

        // Draw first illustration immediately on approach
        const firstStrokes = gsap.utils.toArray<SVGPathElement>(
          '[data-stop-panel="0"] [data-draw-stroke]',
          section,
        );
        gsap.set(firstStrokes, { strokeDashoffset: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=240%',
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const next = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
              setActiveStop(next);
            },
          },
        });

        // Advance the route line and marker continuously across the entire pinned scroll
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 3,
            ease: 'none',
          },
          0,
        );

        tl.to(
          marker,
          {
            motionPath: {
              path: path,
              align: path,
              alignOrigin: [0.5, 0.5],
              autoRotate: false,
            },
            duration: 3,
            ease: 'none',
          },
          0,
        );

        // Transition Stop 1 -> Stop 2
        const secondStrokes = gsap.utils.toArray<SVGPathElement>(
          '[data-stop-panel="1"] [data-draw-stroke]',
          section,
        );
        tl.to(
          panels[0],
          { opacity: 0, y: -24, duration: 0.38, ease: 'power2.inOut', pointerEvents: 'none' },
          0.85,
        )
          .to(
            panels[1],
            { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out', pointerEvents: 'auto' },
            0.98,
          )
          .to(
            secondStrokes,
            { strokeDashoffset: 0, duration: 0.6, stagger: 0.03, ease: 'none' },
            0.98,
          );

        // Transition Stop 2 -> Stop 3
        const thirdStrokes = gsap.utils.toArray<SVGPathElement>(
          '[data-stop-panel="2"] [data-draw-stroke]',
          section,
        );
        tl.to(
          panels[1],
          { opacity: 0, y: -24, duration: 0.38, ease: 'power2.inOut', pointerEvents: 'none' },
          1.9,
        )
          .to(
            panels[2],
            { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out', pointerEvents: 'auto' },
            2.04,
          )
          .to(
            thirdStrokes,
            { strokeDashoffset: 0, duration: 0.6, stagger: 0.03, ease: 'none' },
            2.04,
          );

        return () => {
          ScrollTrigger.getAll().forEach((st) => {
            if (st.trigger === section) st.kill();
          });
        };
      });

      return () => mm.revert();
    },
    { scope: desktopSectionRef, dependencies: [reducedMotion] },
  );

  // Mobile vertical scrub illustration draws (no pinning)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(max-width: 1023px)', () => {
        const container = mobileSectionRef.current;
        if (!container) return;

        const cards = gsap.utils.toArray<HTMLElement>('[data-mobile-stop]', container);
        cards.forEach((card) => {
          const strokes = gsap.utils.toArray<SVGPathElement>('[data-draw-stroke]', card);

          if (reducedMotion) {
            gsap.set(strokes, { strokeDashoffset: 0 });
            return;
          }

          strokes.forEach((stroke) => {
            const len = stroke.getTotalLength();
            gsap.set(stroke, { strokeDasharray: len, strokeDashoffset: len });
          });

          gsap.to(strokes, {
            strokeDashoffset: 0,
            stagger: 0.03,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              end: 'top 38%',
              scrub: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: mobileSectionRef, dependencies: [reducedMotion] },
  );

  return (
    <div id="route" className="relative z-10 w-full">
      {/* DESKTOP: Pinned Route Stage */}
      <section
        ref={desktopSectionRef}
        aria-label="Content GPS route stops"
        className="hidden lg:flex relative min-h-[100svh] w-full flex-col justify-between overflow-hidden border-t border-[#C5CEDA] bg-[#EEF1F4] py-16"
      >
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-12">
          {/* Route entry/exit anchors aligned to the editorial gutter */}
          <span
            data-route-anchor="route-entry"
            aria-hidden="true"
            className="pointer-events-none absolute left-[22px] top-1 h-3.5 w-3.5 rounded-full bg-[#1F45E0] ring-4 ring-[#EEF1F4]"
          />
          <span
            data-route-anchor="route-exit"
            aria-hidden="true"
            className="pointer-events-none absolute left-[22px] bottom-1 h-3.5 w-3.5 rounded-full bg-[#1F45E0] ring-4 ring-[#EEF1F4]"
          />
          {/* Header row */}
          <div className="flex items-end justify-between gap-8 border-b border-[#C5CEDA] pb-6">
            <div>
              <p className="text-[15px] font-medium text-[#1F45E0]">The Content GPS route</p>
              <h2 className="display-section mt-2 text-[#0E1B2C]">
                Three stops on the map.
              </h2>
            </div>

            <div className="flex items-center gap-8 text-[15px] font-medium">
              {STOPS.map((stop, idx) => (
                <div
                  key={stop.number}
                  className={`flex items-baseline gap-2 transition-colors duration-200 ${
                    activeStop === idx ? 'text-[#0E1B2C]' : 'text-[#0E1B2C]/38'
                  }`}
                >
                  <span className="tabular-nums text-xs">{stop.number}</span>
                  <span>{stop.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active stop stage */}
          <div className="relative my-auto min-h-[270px] w-full py-6">
            {reducedMotion ? (
              <div className="grid grid-cols-3 gap-10">
                {STOPS.map((stop) => {
                  const Icon = stop.Illustration;
                  return (
                    <article key={stop.number} className="flex flex-col justify-between gap-6">
                      <div>
                        <p className="text-sm font-semibold text-[#1F45E0] tabular-nums">
                          Stop {stop.number}
                        </p>
                        <h3 className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] text-[#0E1B2C]">
                          {stop.title}
                        </h3>
                        <p className="mt-4 max-w-[36ch] text-[17px] leading-[1.6] text-[#0E1B2C]/78">
                          {stop.description}
                        </p>
                      </div>
                      <Icon className="w-44 text-[#0E1B2C]" />
                    </article>
                  );
                })}
              </div>
            ) : (
              STOPS.map((stop, idx) => {
                const Icon = stop.Illustration;
                return (
                  <article
                    key={stop.number}
                    data-stop-panel={idx}
                    className="absolute inset-0 grid grid-cols-12 items-center gap-8"
                  >
                    <div className="col-span-7">
                      <p className="text-[15px] font-semibold text-[#1F45E0] tabular-nums">
                        Stop {stop.number} of 03
                      </p>
                      <h3 className="mt-3 font-display text-[clamp(3rem,6vw,5.25rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-[#0E1B2C]">
                        {stop.title}
                      </h3>
                      <p className="mt-5 max-w-[46ch] text-[19px] leading-[1.6] text-[#0E1B2C]/80">
                        {stop.description}
                      </p>
                    </div>
                    <div className="col-span-5 flex justify-end">
                      <Icon className="w-full max-w-[320px] text-[#0E1B2C]" />
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* Interactive SVG route rail across the bottom of the pinned stage */}
          <div className="relative pt-4">
            <svg
              viewBox="0 0 1200 180"
              fill="none"
              className="h-[150px] w-full overflow-visible"
              aria-hidden="true"
            >
              {/* Faint base track */}
              <path
                d={DESKTOP_STAGE_PATH}
                stroke="#C5CEDA"
                strokeWidth="3"
                strokeDasharray="6 8"
                strokeLinecap="round"
              />
              {/* Active scrubbed Route Blue path */}
              <path
                ref={stagePathRef}
                d={DESKTOP_STAGE_PATH}
                stroke="#1F45E0"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Stop anchor nodes */}
              {STOP_NODE_POSITIONS.map((pos, idx) => (
                <g key={idx}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="11"
                    fill={activeStop >= idx ? '#1F45E0' : '#EEF1F4'}
                    stroke="#1F45E0"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="4"
                    fill={activeStop >= idx ? '#FFFFFF' : '#1F45E0'}
                  />
                </g>
              ))}
              {/* Moving Signal Yellow marker */}
              <g ref={stageMarkerRef}>
                <circle cx="0" cy="0" r="14" fill="#FFC531" stroke="#0E1B2C" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="4.5" fill="#0E1B2C" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* MOBILE & TABLET: Stacked stops with route on left edge (no pinning) */}
      <section
        ref={mobileSectionRef}
        aria-label="Content GPS route stops"
        className="lg:hidden relative w-full border-t border-[#C5CEDA] py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
          <div className="pl-10 pb-10">
            <p className="text-[15px] font-medium text-[#1F45E0]">The Content GPS route</p>
            <h2 className="display-section mt-2 text-[#0E1B2C]">
              Three stops on the map.
            </h2>
          </div>

          <div className="space-y-14">
            {STOPS.map((stop) => {
              const Icon = stop.Illustration;
              return (
                <article
                  key={stop.number}
                  data-mobile-stop
                  className="relative pl-10 border-t border-[#C5CEDA] pt-8"
                >
                  {/* Route dot anchor on left edge */}
                  <span
                    data-route-anchor={stop.anchor}
                    aria-hidden="true"
                    className="absolute left-0 top-9 h-4 w-4 rounded-full bg-[#FFC531] ring-4 ring-[#1F45E0]/20"
                  />

                  <p className="text-sm font-semibold text-[#1F45E0] tabular-nums">
                    Stop {stop.number}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-[#0E1B2C] sm:text-4xl">
                    {stop.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-[17px] leading-[1.6] text-[#0E1B2C]/80">
                    {stop.description}
                  </p>
                  <Icon className="mt-6 w-48 text-[#0E1B2C]" />
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
