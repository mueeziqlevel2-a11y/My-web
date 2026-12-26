import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { PopText } from './PopText';

const MANIFESTO_POINTS = [
  {
    num: 'A',
    title: 'AI-Assisted Momentum',
    text: 'I use modern AI-assisted workflows to move rapidly from a blank canvas to clean, mobile-responsive concept websites that actually feel finished.',
  },
  {
    num: 'B',
    title: 'Honest Craft, Zero Fluff',
    text: 'Every project here is a genuine personal or university build — built to test ideas, sharpen interface intuition, and learn software engineering by shipping.',
  },
  {
    num: 'C',
    title: 'Code Meets Creative Media',
    text: 'Alongside Software Engineering at FAST-NUCES Islamabad, I edit videos and craft visual stories for MNAX Studios across YouTube and Instagram.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 bg-white dark:bg-[#141414] border-b-[3px] border-[#111111] dark:border-[#F2EFE9] transition-colors"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header */}
          <MotionReveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
              <span className="px-2 py-0.5 bg-[#D4FF3F] text-[#111111] border-2 border-[#111111]">
                02
              </span>
              <span className="text-[#FF4D00]">About</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-[-0.03em] uppercase text-[#111111] dark:text-[#F2EFE9]">
              <PopText text="Who's behind the code" sound />
            </h2>
            <div className="pt-2">
              <div className="inline-block px-3.5 py-2 bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] font-mono text-xs font-bold uppercase tracking-[0.1em] border-2 border-[#111111] dark:border-[#F2EFE9]">
                Rawalpindi &amp; Islamabad, PK
              </div>
            </div>
          </MotionReveal>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-7 space-y-8">
            <MotionReveal delay={0.05}>
              <p className="text-xl sm:text-2xl md:text-[1.65rem] font-medium leading-[1.4] text-[#111111] dark:text-[#F2EFE9]">
                {PERSONAL_INFO.bio}
              </p>
            </MotionReveal>

            <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
              {MANIFESTO_POINTS.map((point, idx) => (
                <MotionReveal key={point.num} delay={0.08 * idx} className="h-full">
                  <div
                    className={`h-full p-5 sm:p-6 border-[3px] border-[#111111] dark:border-[#F2EFE9] riso-shadow-sm space-y-3 ${
                      idx === 0
                        ? 'bg-[#D4FF3F] text-[#111111]'
                        : idx === 1
                          ? 'bg-[#F2EFE9] dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F2EFE9]'
                          : 'bg-[#FF4D00] text-[#F2EFE9]'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold uppercase tracking-[0.16em] opacity-80">
                      Note {point.num}
                    </div>
                    <h3 className="font-display text-lg uppercase leading-tight">{point.title}</h3>
                    <p className="text-sm leading-relaxed opacity-90">{point.text}</p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
