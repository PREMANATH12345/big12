import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Consistency from './components/Consistency';
import VisionMission from './components/VisionMission';
import Empowerment from './components/Empowerment';
import CulturalRichness from './components/CulturalRichness';
import Ambitious from './components/Ambitious';
import CoreValues from './components/CoreValues';
import TargetAudience from './components/TargetAudience';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import Loader from './components/Loader';
import HorizontalScrollText from './components/HorizontalScrollText';
import MouseFluid from './components/MouseFluid';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return;

    // Optional: Add global reveal animations here if desired later.
    // For now, we keep it simple to avoid visibility issues.

    // Refresh ScrollTrigger once everything is mounted
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
  }, [isLoading]);

  if (isLoading) {
    return <Loader onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <SmoothScroll>
      <div className="relative bg-white min-h-screen text-indigo font-body overflow-x-hidden selection:bg-primary selection:text-white">
        <MouseFluid />
        <Navbar />

        <main className="relative z-10 w-full">
          <div id="home"><Hero /></div>
          <div id="consistency"><Consistency /></div>
          <div id="vision"><VisionMission /></div>
          <div id="empowerment"><Empowerment /></div>
          <div id="culture"><CulturalRichness /></div>
          <div id="clients"><Ambitious /></div>
          <div id="values"><CoreValues /></div>
          <div id="audience"><TargetAudience /></div>

          {/* Horizontal Scroll Text Animation */}
          <HorizontalScrollText />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
