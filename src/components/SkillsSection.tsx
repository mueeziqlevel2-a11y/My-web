import React from 'react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { MotionReveal } from './MotionReveal';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 md:py-28 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-xl space-y-2 mb-10 sm:mb-12">
          <p className="text-xs font-semibold text-blue-700">Capabilities</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1015] tracking-tight">
            Skills &amp; Areas of Focus
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Combining vibe coding and AI-assisted web building with my Software Engineering studies and video production for MNAX Studios.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {SKILLS_CATEGORIES.map((group, idx) => (
            <MotionReveal key={group.name} delay={idx * 0.06} className="h-full">
              <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
                <div className="h-full border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 bg-[#f6f5f1]/65 space-y-5 transition-colors">
                  <div className="border-b border-zinc-200 pb-4">
                    <div className="text-xs font-medium text-blue-800">{group.subtitle}</div>
                    <h3 className="font-display text-lg font-bold text-[#0e1015] mt-1">
                      {group.name}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1">
                        <div className="text-sm font-semibold text-[#0e1015]">{skill.name}</div>
                        <p className="text-xs text-zinc-600 leading-relaxed">{skill.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
