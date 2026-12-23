import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Point {
  x: number;
  y: number;
}

interface RouteGeometry {
  width: number;
  height: number;
  isDesktop: boolean;
  upperPath: string;
  lowerPath: string;
  fullMobilePath: string;
  inkTop: number;
  inkBottom: number;
  endPoint: Point;
}

function buildSmoothCurve(points: Point[], swayFactor = 0.25): string {
  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const dy = p2.y - p1.y;
    const dx = p2.x - p1.x;

    // Gentle cartographic sway on long vertical runs
    const cp1x = p1.x + dx * 0.12;
    const cp1y = p1.y + dy * Math.max(0.32, Math.min(0.48, 0.38));
    const cp2x = p2.x - dx * swayFactor;
    const cp2y = p2.y - dy * 0.38;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return d;
}

function measureAnchor(
  container: HTMLElement,
  name: string,
  containerRect: DOMRect,
): Point | null {
  const el = container.querySelector<HTMLElement>(`[data-route-anchor="${name}"]`);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return null;
  return {
    x: r.left + r.width / 2 - containerRect.left,
    y: r.top + r.height / 2 - containerRect.top,
  };
}

interface ContinuousRouteProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export function ContinuousRoute({ containerRef }: ContinuousRouteProps) {
  const [geom, setGeom] = useState<RouteGeometry | null>(null);
  const reducedMotion = useReducedMotion();

  const upperPathRef = useRef<SVGPathElement | null>(null);
  const lowerPathRef = useRef<SVGPathElement | null>(null);
  const lowerInkPathRef = useRef<SVGPathElement | null>(null);
  const mobilePathRef = useRef<SVGPathElement | null>(null);
  const mobileInkPathRef = useRef<SVGPathElement | null>(null);
  const upperMarkerRef = useRef<SVGGElement | null>(null);
  const lowerMarkerRef = useRef<SVGGElement | null>(null);
  const mobileMarkerRef = useRef<SVGGElement | null>(null);

  const lastSignatureRef = useRef<string>('');

  // Measure DOM anchors and build SVG path geometry
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;

    const compute = () => {
      const containerRect = container.getBoundingClientRect();
      const width = Math.round(container.scrollWidth);
      const height = Math.round(container.scrollHeight);
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

      const inkEl = container.querySelector<HTMLElement>('#reader-words');
      const inkRect = inkEl ? inkEl.getBoundingClientRect() : null;
      const inkTop = inkRect ? Math.round(inkRect.top - containerRect.top + 18) : 0;
      const inkBottom = inkRect ? Math.round(inkRect.bottom - containerRect.top - 18) : 0;

      let nextGeom: RouteGeometry;

      if (isDesktop) {
        const heroStart = measureAnchor(container, 'hero-start', containerRect);
        const proofBend = measureAnchor(container, 'proof-bend', containerRect);
        const routeEntry = measureAnchor(container, 'route-entry', containerRect);
        const routeExit = measureAnchor(container, 'route-exit', containerRect);
        const guidesBend = measureAnchor(container, 'guides-bend', containerRect);
        const quotesBend = measureAnchor(container, 'quotes-bend', containerRect);
        const signupDest = measureAnchor(container, 'signup-destination', containerRect);

        const upperPts = [heroStart, proofBend, routeEntry].filter(Boolean) as Point[];
        const lowerPts = [routeExit, guidesBend, quotesBend, signupDest].filter(
          Boolean,
        ) as Point[];

        if (lowerPts.length >= 2) {
          const dest = lowerPts[lowerPts.length - 1];
          const prev = lowerPts[lowerPts.length - 2];
          if (dest.y - prev.y > 160) {
            lowerPts.splice(lowerPts.length - 1, 0, {
              x: dest.x,
              y: dest.y - 110,
            });
          }
        }

        nextGeom = {
          width,
          height,
          isDesktop: true,
          upperPath: buildSmoothCurve(upperPts, 0.22),
          lowerPath: buildSmoothCurve(lowerPts, 0.16),
          fullMobilePath: '',
          inkTop,
          inkBottom,
          endPoint: signupDest ?? { x: width / 2, y: height - 200 },
        };
      } else {
        const heroStart = measureAnchor(container, 'hero-start', containerRect);
        const proofBend = measureAnchor(container, 'proof-bend', containerRect);
        const stop1 = measureAnchor(container, 'stop-1', containerRect);
        const stop2 = measureAnchor(container, 'stop-2', containerRect);
        const stop3 = measureAnchor(container, 'stop-3', containerRect);
        const guidesBend = measureAnchor(container, 'guides-bend', containerRect);
        const quotesBend = measureAnchor(container, 'quotes-bend', containerRect);
        const signupDest = measureAnchor(container, 'signup-destination', containerRect);

        const mobilePts = [
          heroStart,
          proofBend,
          stop1,
          stop2,
          stop3,
          guidesBend,
          quotesBend,
          signupDest,
        ].filter(Boolean) as Point[];

        if (mobilePts.length >= 2) {
          const dest = mobilePts[mobilePts.length - 1];
          const prev = mobilePts[mobilePts.length - 2];
          if (dest.y - prev.y > 140) {
            mobilePts.splice(mobilePts.length - 1, 0, {
              x: dest.x,
              y: dest.y - 84,
            });
          }
        }

        nextGeom = {
          width,
          height,
          isDesktop: false,
          upperPath: '',
          lowerPath: '',
          fullMobilePath: buildSmoothCurve(mobilePts, 0.08),
          inkTop,
          inkBottom,
          endPoint: signupDest ?? { x: width / 2, y: height - 200 },
        };
      }

      const signature = [
        nextGeom.width,
        nextGeom.height,
        nextGeom.isDesktop,
        nextGeom.inkTop,
        nextGeom.inkBottom,
        nextGeom.upperPath,
        nextGeom.lowerPath,
        nextGeom.fullMobilePath,
      ].join('|');

      if (signature !== lastSignatureRef.current) {
        lastSignatureRef.current = signature;
        setGeom(nextGeom);
      }
    };

    const scheduleCompute = (shouldRefreshScrollTrigger = false) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (shouldRefreshScrollTrigger) {
          ScrollTrigger.refresh();
        }
        compute();
      });
    };

    scheduleCompute(false);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => scheduleCompute(true));
    }

    const resizeObserver = new ResizeObserver(() => {
      scheduleCompute(false);
    });
    resizeObserver.observe(container);

    const onResize = () => scheduleCompute(true);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, [containerRef]);

  // Scrubbed SVG draw + MotionPath markers
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !geom) return;

    const ctx = gsap.context(() => {
      if (geom.isDesktop) {
        const upper = upperPathRef.current;
        const lower = lowerPathRef.current;
        const lowerInk = lowerInkPathRef.current;
        const upperMarker = upperMarkerRef.current;
        const lowerMarker = lowerMarkerRef.current;

        if (upper && upperMarker) {
          const uLen = upper.getTotalLength();
          if (reducedMotion) {
            gsap.set(upper, { strokeDasharray: uLen, strokeDashoffset: 0 });
            gsap.set(upperMarker, { opacity: 0 });
          } else {
            gsap.set(upper, { strokeDasharray: uLen, strokeDashoffset: uLen });
            const tlUpper = gsap.timeline({
              scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                endTrigger: '#route',
                end: 'top 15%',
                scrub: true,
              },
            });
            tlUpper
              .to(upper, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
              .to(
                upperMarker,
                {
                  motionPath: { path: upper, align: upper, alignOrigin: [0.5, 0.5] },
                  ease: 'none',
                  duration: 1,
                },
                0,
              );
          }
        }

        if (lower && lowerMarker) {
          const lLen = lower.getTotalLength();
          if (reducedMotion) {
            gsap.set(lower, { strokeDasharray: lLen, strokeDashoffset: 0 });
            if (lowerInk) gsap.set(lowerInk, { strokeDasharray: lLen, strokeDashoffset: 0 });
            gsap.set(lowerMarker, { opacity: 0 });
          } else {
            gsap.set(lower, { strokeDasharray: lLen, strokeDashoffset: lLen });
            if (lowerInk) gsap.set(lowerInk, { strokeDasharray: lLen, strokeDashoffset: lLen });

            const tlLower = gsap.timeline({
              scrollTrigger: {
                trigger: '#what-you-get',
                start: 'top 85%',
                endTrigger: '#signup',
                end: 'top 35%',
                scrub: true,
              },
            });
            tlLower.to(lower, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
            if (lowerInk) {
              tlLower.to(lowerInk, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
            }
            tlLower.to(
              lowerMarker,
              {
                motionPath: { path: lower, align: lower, alignOrigin: [0.5, 0.5] },
                ease: 'none',
                duration: 1,
              },
              0,
            );
          }
        }
      } else {
        const mobile = mobilePathRef.current;
        const mobileInk = mobileInkPathRef.current;
        const mobileMarker = mobileMarkerRef.current;

        if (mobile && mobileMarker) {
          const mLen = mobile.getTotalLength();
          if (reducedMotion) {
            gsap.set(mobile, { strokeDasharray: mLen, strokeDashoffset: 0 });
            if (mobileInk) gsap.set(mobileInk, { strokeDasharray: mLen, strokeDashoffset: 0 });
            gsap.set(mobileMarker, { opacity: 0 });
          } else {
            gsap.set(mobile, { strokeDasharray: mLen, strokeDashoffset: mLen });
            if (mobileInk) gsap.set(mobileInk, { strokeDasharray: mLen, strokeDashoffset: mLen });

            const tlMobile = gsap.timeline({
              scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                endTrigger: '#signup',
                end: 'top 42%',
                scrub: true,
              },
            });
            tlMobile.to(mobile, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
            if (mobileInk) {
              tlMobile.to(mobileInk, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
            }
            tlMobile.to(
              mobileMarker,
              {
                motionPath: { path: mobile, align: mobile, alignOrigin: [0.5, 0.5] },
                ease: 'none',
                duration: 1,
              },
              0,
            );
          }
        }
      }
    }, container);

    return () => ctx.revert();
  }, [geom, reducedMotion, containerRef]);

  if (!geom) return null;

  const inkClipHeight = Math.max(0, geom.inkBottom - geom.inkTop);

  return (
    <svg
      aria-hidden="true"
      width={geom.width}
      height={geom.height}
      viewBox={`0 0 ${geom.width} ${geom.height}`}
      className="pointer-events-none absolute inset-0 z-[15] overflow-visible"
      style={{ width: `${geom.width}px`, height: `${geom.height}px` }}
    >
      <defs>
        <clipPath id="route-ink-band-clip">
          <rect x="0" y={geom.inkTop} width={geom.width} height={inkClipHeight} />
        </clipPath>
      </defs>

      {geom.isDesktop ? (
        <>
          {/* Upper route: Hero -> Proof -> Route Entry */}
          {geom.upperPath && (
            <g>
              <path
                d={geom.upperPath}
                fill="none"
                stroke="#C5CEDA"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                strokeLinecap="round"
              />
              <path
                ref={upperPathRef}
                d={geom.upperPath}
                fill="none"
                stroke="#1F45E0"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <g ref={upperMarkerRef}>
                <circle r="10" fill="#FFC531" stroke="#0E1B2C" strokeWidth="2.2" />
                <circle r="3" fill="#0E1B2C" />
              </g>
            </g>
          )}

          {/* Lower route: Route Exit -> Field Guides -> Reader Words -> Signup Pin */}
          {geom.lowerPath && (
            <g>
              <path
                d={geom.lowerPath}
                fill="none"
                stroke="#C5CEDA"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                ref={lowerPathRef}
                d={geom.lowerPath}
                fill="none"
                stroke="#1F45E0"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Yellow stroke segment strictly clipped over the dark Ink band */}
              {inkClipHeight > 0 && (
                <path
                  ref={lowerInkPathRef}
                  d={geom.lowerPath}
                  fill="none"
                  stroke="#FFC531"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  clipPath="url(#route-ink-band-clip)"
                />
              )}
              <g ref={lowerMarkerRef}>
                <circle r="10" fill="#FFC531" stroke="#0E1B2C" strokeWidth="2.2" />
                <circle r="3" fill="#0E1B2C" />
              </g>
            </g>
          )}
        </>
      ) : (
        /* Mobile/Tablet: One single unbroken path down the left edge into Signup Pin */
        geom.fullMobilePath && (
          <g>
            <path
              d={geom.fullMobilePath}
              fill="none"
              stroke="#C5CEDA"
              strokeWidth="2.2"
              strokeDasharray="5 7"
              strokeLinecap="round"
            />
            <path
              ref={mobilePathRef}
              d={geom.fullMobilePath}
              fill="none"
              stroke="#1F45E0"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {inkClipHeight > 0 && (
              <path
                ref={mobileInkPathRef}
                d={geom.fullMobilePath}
                fill="none"
                stroke="#FFC531"
                strokeWidth="3.2"
                strokeLinecap="round"
                clipPath="url(#route-ink-band-clip)"
              />
            )}
            <g ref={mobileMarkerRef}>
              <circle r="8.5" fill="#FFC531" stroke="#0E1B2C" strokeWidth="2" />
              <circle r="2.6" fill="#0E1B2C" />
            </g>
          </g>
        )
      )}
    </svg>
  );
}
