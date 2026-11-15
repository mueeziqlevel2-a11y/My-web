import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceProjects } from './components/ExperienceProjects';
import { AboutEducation } from './components/AboutEducation';
import { SkillsSection } from './components/SkillsSection';
import { HobbiesInterests } from './components/HobbiesInterests';
import { RubiksCubeWidget } from './components/RubiksCubeWidget';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-blue-950 selection:text-white">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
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
  );
}
