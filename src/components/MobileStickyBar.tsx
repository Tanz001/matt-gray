import { useEffect, useState } from 'react';

interface MobileStickyBarProps {
  onGetFramework: () => void;
}

export function MobileStickyBar({ onGetFramework }: MobileStickyBarProps) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const signupEl = document.getElementById('signup');
    if (!heroEl || !signupEl) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.08 },
    );

    const signupObserver = new IntersectionObserver(
      ([entry]) => {
        setFormVisible(entry.isIntersecting);
      },
      { threshold: 0.12 },
    );

    heroObserver.observe(heroEl);
    signupObserver.observe(signupEl);

    return () => {
      heroObserver.disconnect();
      signupObserver.disconnect();
    };
  }, []);

  const show = pastHero && !formVisible;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 border-t border-[#C5CEDA] bg-[#EEF1F4]/95 px-4 py-2.5 lg:hidden transition-transform duration-300 ease-out ${
        show ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
      aria-hidden={!show}
    >
      <button
        type="button"
        onClick={onGetFramework}
        tabIndex={show ? 0 : -1}
        className="flex h-11 w-full items-center justify-center rounded-md bg-[#1F45E0] px-5 text-[15px] font-semibold text-white hover:bg-[#1635B5] transition-colors cursor-pointer"
      >
        Get the framework
      </button>
    </div>
  );
}
