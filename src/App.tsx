import React, { useState } from 'react';
import { SoundProvider } from './context/SoundContext';
import { AudioPlayerProvider } from './context/AudioPlayerContext';
import { BeastLoader } from './components/BeastLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KineticMarquee } from './components/MotionReveal';
import { AboutSection } from './components/AboutSection';
import { ExperienceProjects } from './components/ExperienceProjects';
import { SkillsSection } from './components/SkillsSection';
import { AboutEducation } from './components/AboutEducation';
import { RubiksCubeWidget } from './components/RubiksCubeWidget';
import { HobbiesInterests } from './components/HobbiesInterests';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [loaderDone, setLoaderDone] = useState(false);

  return (
    <SoundProvider>
      <AudioPlayerProvider>
        <div className="relative min-h-screen bg-[#0A0A0A] text-[#F2F2ED] selection:bg-[#C6FF3E] selection:text-[#0A0A0A] overflow-x-clip">
          {/* Ultra-subtle film grain overlay */}
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] paper-grain" />

          {/* Pointer-only custom cursor */}
          <CustomCursor />

          {/* Car Speedometer Loader (< 3s, hits 100% and slides away) */}
          {!loaderDone ? <BeastLoader onComplete={() => setLoaderDone(true)} /> : null}

          {/* Minimal Top Navigation: MA MUEEZ AHMED | About Work Skills Contact | SFX + LET'S TALK */}
          <Navbar />

          <main>
            <Hero />
            <KineticMarquee />
            <AboutSection />
            <ExperienceProjects />
            <SkillsSection />
            <AboutEducation />
            <RubiksCubeWidget />
            <HobbiesInterests />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </AudioPlayerProvider>
    </SoundProvider>
  );
}

export default App;
