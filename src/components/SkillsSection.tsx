import React from 'react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 md:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-2 mb-12">
          <p className="text-xs font-medium text-zinc-500">Capabilities</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
            Skills & Areas of Focus
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Combining vibe coding and AI-assisted web building with my Software Engineering studies and video production for MNAX Studios.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SKILLS_CATEGORIES.map((group) => (
            <div
              key={group.name}
              className="border border-zinc-200 rounded-xl p-6 bg-[#FAFAFA]/60 space-y-5"
            >
              <div className="border-b border-zinc-200 pb-4">
                <div className="text-xs text-zinc-500">{group.subtitle}</div>
                <h3 className="font-display text-lg font-semibold text-zinc-900 mt-1">
                  {group.name}
                </h3>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1">
                    <div className="text-sm font-medium text-zinc-900">{skill.name}</div>
                    <p className="text-xs text-zinc-600 leading-relaxed">{skill.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
