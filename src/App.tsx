import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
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
    <ThemeProvider>
      <SoundProvider>
        <AudioPlayerProvider>
        <div className="relative min-h-screen bg-[#F2EFE9] dark:bg-[#0F0F0F] text-[#111111] dark:text-[#F2EFE9] selection:bg-[#D4FF3F] selection:text-[#111111] transition-colors">
          {/* Global tactile paper grain texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[70] paper-grain"
          />

          {/* Pointer-only custom cursor */}
          <CustomCursor />

          {/* Cinematic Beast Loading Screen */}
          {!loaderDone ? <BeastLoader onComplete={() => setLoaderDone(true)} /> : null}

          {/* Sticky Numbered Navigation 01-08 */}
          <Navbar />

          <main>
            {/* 01 Hero */}
            <Hero />

            {/* Kinetic Risograph Marquee Ribbon */}
            <KineticMarquee />

            {/* 02 About */}
            <AboutSection />

            {/* 03 Selected Work (11 Live Projects) */}
            <ExperienceProjects />

            {/* 04 Toolkit / Skills */}
            <SkillsSection />

            {/* 05 Education, Achievements & 9 Recreated White Certificates/Shields */}
            <AboutEducation />

            {/* 06 3D Rubik's Cube Lab */}
            <RubiksCubeWidget />

            {/* 07 Beyond Code */}
            <HobbiesInterests />

            {/* 08 Contact */}
            <ContactSection />
          </main>

          <Footer />
        </div>
        </AudioPlayerProvider>
      </SoundProvider>
    </ThemeProvider>
  );
}

export default App;
