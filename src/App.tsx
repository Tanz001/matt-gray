import { useCallback, useRef } from 'react';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import { TopographicBackground } from './components/TopographicBackground';
import { ContinuousRoute } from './components/ContinuousRoute';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { ProofStrip } from './sections/ProofStrip';
import { RouteStops } from './sections/RouteStops';
import { WhatYouGet } from './sections/WhatYouGet';
import { ReaderWords } from './sections/ReaderWords';
import { Signup } from './sections/Signup';
import { Footer } from './sections/Footer';

export default function App() {
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useLenis({ enabled: !reducedMotion });
  const mainRef = useRef<HTMLElement | null>(null);

  const handleGetFramework = useCallback(() => {
    scrollTo('#signup', -24);
  }, [scrollTo]);

  const handleScrollToTop = useCallback(() => {
    scrollTo(0);
  }, [scrollTo]);

  return (
    <div id="top" className="relative min-h-screen w-full overflow-x-clip bg-[#EEF1F4] text-[#0E1B2C]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#signup"
        onClick={(e) => {
          e.preventDefault();
          handleGetFramework();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#1F45E0] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to signup form
      </a>

      <TopographicBackground />
      <Navbar onScrollToTop={handleScrollToTop} />

      <main ref={mainRef} className="relative z-10 w-full">
        <ContinuousRoute containerRef={mainRef} />
        <Hero onGetFramework={handleGetFramework} />
        <ProofStrip />
        <RouteStops />
        <WhatYouGet />
        <ReaderWords />
        <Signup />
      </main>

      <Footer />
      <MobileStickyBar onGetFramework={handleGetFramework} />
    </div>
  );
}
