import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

const TARGET_SUBSCRIBERS = 302591;

export function ProofStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !countRef.current || !sectionRef.current) {
        if (countRef.current) {
          countRef.current.textContent = TARGET_SUBSCRIBERS.toLocaleString('en-US');
        }
        return;
      }

      const counter = { value: 0 };
      countRef.current.textContent = '0';

      gsap.to(counter, {
        value: TARGET_SUBSCRIBERS,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 45%',
          scrub: true,
        },
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = Math.round(counter.value).toLocaleString('en-US');
          }
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="proof"
      ref={sectionRef}
      aria-label="Newsletter proof figures"
      className="relative z-10 w-full border-t border-[#C5CEDA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric 12-col layout: subscriber count leading, 3 unevenly spaced figures */}
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16 items-end">
          {/* Primary scrubbed counter */}
          <div className="relative pl-10 lg:col-span-6 lg:pl-0">
            <span
              data-route-anchor="proof-bend"
              aria-hidden="true"
              className="absolute left-0 top-5 h-3.5 w-3.5 rounded-full bg-[#1F45E0] ring-4 ring-[#EEF1F4] lg:left-[-26px] lg:top-8"
            />
            <p className="font-display text-[clamp(3.25rem,8vw,6.75rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-[#0E1B2C] tabular-nums">
              <span ref={countRef}>302,591</span>
            </p>
            <p className="mt-3 text-[17px] text-[#0E1B2C]/72">
              founders subscribed. One system a week.
            </p>
          </div>

          {/* Right uneven stagger */}
          <div className="grid grid-cols-1 gap-10 pl-10 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-12 lg:gap-y-12 lg:pl-0">
            <div className="lg:col-span-6 lg:col-start-1 border-t border-[#C5CEDA] pt-4">
              <p className="display-figure text-[#0E1B2C]">2-min read</p>
              <p className="mt-1.5 text-[15px] text-[#0E1B2C]/68">
                Clear, tight issues built for busy weeks.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 lg:translate-y-6 border-t border-[#C5CEDA] pt-4">
              <p className="display-figure text-[#0E1B2C]">0.4%</p>
              <p className="mt-1.5 text-[15px] text-[#0E1B2C]/68">
                unsubscribe rate
              </p>
            </div>

            <div className="sm:col-span-2 lg:col-span-9 lg:col-start-3 lg:mt-4 border-t border-[#C5CEDA] pt-4">
              <p className="display-figure text-[#1F45E0]">Easy to implement</p>
              <p className="mt-1.5 text-[15px] text-[#0E1B2C]/68">
                Practical playbooks ready to put in motion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
