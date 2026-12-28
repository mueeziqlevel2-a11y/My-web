import React, { useState } from 'react';
import { SKILL_CARDS } from '../data/portfolioData';
import { SkillCardItem } from '../types';
import { MotionReveal } from './MotionReveal';
import { PopText } from './PopText';
import { useSound } from '../context/SoundContext';

const GROUPS: ('All' | SkillCardItem['group'])[] = ['All', 'Core Build', 'Workflow', 'Deployment'];

export const SkillsSection: React.FC = () => {
  const { playClick, playHover } = useSound();
  const [groupFilter, setGroupFilter] = useState<'All' | SkillCardItem['group']>('All');
  const [selectedId, setSelectedId] = useState<string>(SKILL_CARDS[0].id);

  const visible =
    groupFilter === 'All' ? SKILL_CARDS : SKILL_CARDS.filter((s) => s.group === groupFilter);

  const activeSkill =
    SKILL_CARDS.find((s) => s.id === selectedId) ?? visible[0] ?? SKILL_CARDS[0];

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-[#0E0E0E] text-[#F2F2ED] border-b border-[#F2F2ED]/10 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <MotionReveal className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF3E]">
              • Toolkit / Skills
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-[-0.03em] uppercase">
              <PopText text="Tools I Build With" variant="subtle" sound />
            </h2>
            <p className="text-sm sm:text-base text-[#F2F2ED]/65">
              Select any skill below to see how it powers my personal and university web projects.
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
                onMouseEnter={playHover}
                className={`min-h-[34px] px-3.5 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                  groupFilter === g
                    ? 'bg-[#C6FF3E] text-[#0A0A0A] border-[#C6FF3E]'
                    : 'bg-transparent text-[#F2F2ED]/70 border-[#F2F2ED]/18 hover:border-[#C6FF3E] hover:text-[#C6FF3E]'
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
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      setSelectedId(skill.id);
                    }}
                    className={`w-full h-full min-h-[120px] text-left p-5 border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#C6FF3E] text-[#0A0A0A] border-[#C6FF3E]'
                        : 'bg-[#111111] text-[#F2F2ED] border-[#F2F2ED]/12 hover:border-[#C6FF3E]/60'
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-65">
                      {skill.group} · {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-lg uppercase leading-tight">{skill.name}</h3>
                      <p className="text-xs opacity-75">{skill.shortNote}</p>
                    </div>
                  </button>
                </MotionReveal>
              );
            })}
          </div>

          {/* Live Detail Panel */}
          <MotionReveal delay={0.08} className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="p-6 sm:p-8 bg-[#111111] border border-[#C6FF3E]/45 space-y-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#C6FF3E]">
                Selected Tool · {activeSkill.group}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl uppercase leading-none text-[#F2F2ED]">
                {activeSkill.name}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#F2F2ED]/75">
                {activeSkill.detail}
              </p>
              <div className="pt-4 border-t border-[#F2F2ED]/12 space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6FF3E]">
                  Applied Across
                </div>
                <div className="font-medium text-sm text-[#F2F2ED]">{activeSkill.usedIn}</div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
