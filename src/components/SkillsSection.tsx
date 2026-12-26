import React, { useState } from 'react';
import { SKILL_CARDS } from '../data/portfolioData';
import { SkillCardItem } from '../types';
import { MotionReveal } from './MotionReveal';
import { PopText } from './PopText';
import { useSound } from '../context/SoundContext';

const GROUPS: ('All' | SkillCardItem['group'])[] = ['All', 'Core Build', 'Workflow', 'Deployment'];

export const SkillsSection: React.FC = () => {
  const { playClick, playPop } = useSound();
  const [groupFilter, setGroupFilter] = useState<'All' | SkillCardItem['group']>('All');
  const [selectedId, setSelectedId] = useState<string>(SKILL_CARDS[0].id);

  const visible =
    groupFilter === 'All' ? SKILL_CARDS : SKILL_CARDS.filter((s) => s.group === groupFilter);

  const activeSkill =
    SKILL_CARDS.find((s) => s.id === selectedId) ?? visible[0] ?? SKILL_CARDS[0];

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-[#111111] dark:bg-[#0B0B0B] text-[#F2EFE9] border-b-[3px] border-[#111111] dark:border-[#F2EFE9]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <MotionReveal className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
              <span className="px-2 py-0.5 bg-[#D4FF3F] text-[#111111] border-2 border-[#F2EFE9]">
                04
              </span>
              <span className="text-[#D4FF3F]">Toolkit / Skills</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-[-0.03em] uppercase">
              <PopText text="Tools I Build With" sound charClassName="pop-letter-dark" />
            </h2>
            <p className="text-sm sm:text-base text-[#F2EFE9]/75">
              Select any skill card below to inspect how I apply it across my personal and university web builds.
            </p>
          </MotionReveal>

          <div className="flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  playClick();
                  setGroupFilter(g);
                }}
                className={`min-h-[38px] px-3.5 py-1.5 border-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap ${
                  groupFilter === g
                    ? 'bg-[#FF4D00] text-[#F2EFE9] border-[#F2EFE9]'
                    : 'bg-transparent text-[#F2EFE9] border-[#F2EFE9]/40 hover:border-[#D4FF3F] hover:text-[#D4FF3F]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Skill Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {visible.map((skill, idx) => {
              const isSelected = activeSkill.id === skill.id;
              return (
                <MotionReveal key={skill.id} delay={idx * 0.03}>
                  <button
                    type="button"
                    onMouseEnter={playPop}
                    onClick={() => {
                      playClick();
                      setSelectedId(skill.id);
                    }}
                    className={`w-full h-full min-h-[126px] text-left p-5 border-[3px] transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#D4FF3F] text-[#111111] border-[#F2EFE9] riso-shadow-orange -translate-y-1'
                        : 'bg-[#1A1A1A] text-[#F2EFE9] border-[#F2EFE9]/30 hover:border-[#D4FF3F] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-75">
                      {skill.group} · {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-lg uppercase leading-tight">{skill.name}</h3>
                      <p className="text-xs opacity-80">{skill.shortNote}</p>
                    </div>
                  </button>
                </MotionReveal>
              );
            })}
          </div>

          {/* Live Detail Panel */}
          <MotionReveal delay={0.1} className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="p-6 sm:p-7 bg-[#FF4D00] text-[#F2EFE9] border-[3px] border-[#F2EFE9] riso-shadow-lime space-y-5">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#D4FF3F]">
                Selected Tool · {activeSkill.group}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl uppercase leading-none">
                {activeSkill.name}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#F2EFE9]/95">
                {activeSkill.detail}
              </p>
              <div className="pt-4 border-t-2 border-[#F2EFE9]/30 space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4FF3F]">
                  Applied Across
                </div>
                <div className="font-bold text-sm">{activeSkill.usedIn}</div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
