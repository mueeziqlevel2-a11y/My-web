import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { PopText } from './PopText';

const MANIFESTO_POINTS = [
  {
    num: '01',
    title: 'AI-Assisted Momentum',
    text: 'I use modern AI-assisted workflows to move swiftly from a blank canvas to clean, mobile-responsive concept websites that feel finished.',
  },
  {
    num: '02',
    title: 'Honest Craft, Zero Fluff',
    text: 'Every project here is a genuine personal or university build — made to test ideas, sharpen interface intuition, and learn software engineering by shipping.',
  },
  {
    num: '03',
    title: 'Code Meets Creative Media',
    text: 'Alongside Software Engineering at FAST-NUCES Islamabad, I edit videos and craft visual stories for MNAX Studios and ZunkTown on YouTube.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#0A0A0A] text-[#F2F2ED] border-b border-[#F2F2ED]/10 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header */}
          <MotionReveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF3E]">
              • About
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-[-0.03em] uppercase text-[#F2F2ED]">
              <PopText text="Who's behind the code" variant="subtle" sound />
            </h2>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F2F2ED]/50 pt-1">
              {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
            </p>
          </MotionReveal>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-7 space-y-10">
            <MotionReveal delay={0.05}>
              <p className="text-xl sm:text-2xl font-normal leading-[1.45] text-[#F2F2ED]/90">
                {PERSONAL_INFO.bio}
              </p>
            </MotionReveal>

            {/* Clean stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#F2F2ED]/12 border border-[#F2F2ED]/12">
              {PERSONAL_INFO.stats.map((stat) => (
                <div key={stat.label} className="bg-[#0F0F0F] p-4 sm:p-5 space-y-1">
                  <div className="font-display text-lg sm:text-xl text-[#C6FF3E] tabular-nums">
                    {stat.value.replace(' Live Projects', '').replace(' Ongoing', '')}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F2F2ED]/55">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {MANIFESTO_POINTS.map((point, idx) => (
                <MotionReveal key={point.num} delay={0.06 * idx} className="h-full">
                  <div className="h-full p-5 sm:p-6 bg-[#111111] border border-[#F2F2ED]/12 hover:border-[#C6FF3E]/60 transition-colors space-y-3">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6FF3E]">
                      {point.num}
                    </div>
                    <h3 className="font-display text-base uppercase leading-tight text-[#F2F2ED]">
                      {point.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#F2F2ED]/68">{point.text}</p>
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
