import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KineticMarquee } from './components/MotionReveal';
import { ExperienceProjects } from './components/ExperienceProjects';
import { AboutEducation } from './components/AboutEducation';
import { SkillsSection } from './components/SkillsSection';
import { HobbiesInterests } from './components/HobbiesInterests';
import { RubiksCubeWidget } from './components/RubiksCubeWidget';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

const MARQUEE_ITEMS = [
  'Mueez Ahmed',
  'Vibe Coding using AI',
  'FAST-NUCES Islamabad · 2026 Intake',
  '10 Live Websites',
  'Interactive 3D & Motion',
  'MNAX Studios · @mnaxstudios',
];

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f6f5f1] text-[#0e1015] font-sans selection:bg-[#0e1015] selection:text-white overflow-x-clip">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <KineticMarquee items={MARQUEE_ITEMS} />
          <ExperienceProjects />
          <AboutEducation />
          <SkillsSection />
          <HobbiesInterests />
          <RubiksCubeWidget />
          <ContactSection />
        </main>

        <Footer />

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
