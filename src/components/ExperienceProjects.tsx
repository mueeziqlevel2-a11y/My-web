import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { WEB_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { TiltCard } from './TiltCard';
import { MotionReveal } from './MotionReveal';
import { ProjectAnimatedLogo } from './ProjectAnimatedLogo';
import { PopText } from './PopText';
import { useSound } from '../context/SoundContext';

const CATEGORIES: Project['category'][] = [
  'All',
  'Interactive',
  'Studio',
  'Coding',
  'University',
  'Salon',
  'Restaurant',
  'Clinic',
  'Gym',
];

export const ExperienceProjects: React.FC = () => {
  const { playClick, playHover } = useSound();
  const [activeCategory, setActiveCategory] = useState<Project['category']>('All');

  const sunsetDrive = useMemo(
    () => WEB_PROJECTS.find((p) => p.id === 'sunset-drive'),
    [],
  );

  const otherProjects = useMemo(() => {
    const rest = WEB_PROJECTS.filter((p) => p.id !== 'sunset-drive');
    if (activeCategory === 'All') return rest;
    if (activeCategory === 'Interactive') return [];
    return rest.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const showFeaturedSunset =
    Boolean(sunsetDrive) && (activeCategory === 'All' || activeCategory === 'Interactive');

  return (
    <section
      id="work"
      className="relative py-20 sm:py-28 bg-[#0A0A0A] text-[#F2F2ED] border-b border-[#F2F2ED]/10 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <MotionReveal className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF3E]">
              • Selected Work
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-[-0.03em] uppercase text-[#F2F2ED]">
              <PopText text="Featured Builds" variant="subtle" sound />
            </h2>
            <p className="text-sm sm:text-base text-[#F2F2ED]/65">
              Sunset Drive 3D racing game on Vercel, 9 live concept websites on Netlify, and GearVault — our FAST-NUCES SE-B Group 08 project on GitHub Pages.
            </p>
          </MotionReveal>

          {/* Minimal Filter Bar */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playClick();
                    setActiveCategory(cat);
                  }}
                  onMouseEnter={playHover}
                  className={`min-h-[34px] px-3 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#C6FF3E] text-[#0A0A0A] border-[#C6FF3E]'
                      : 'bg-transparent text-[#F2F2ED]/70 border-[#F2F2ED]/18 hover:border-[#C6FF3E] hover:text-[#C6FF3E]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project Card: Sunset Drive - My 3D Racing Game */}
        {showFeaturedSunset && sunsetDrive ? (
          <MotionReveal>
            <div className="group relative bg-[#111111] border border-[#C6FF3E]/55 hover:border-[#C6FF3E] transition-colors overflow-hidden p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6FF3E]">
                  <Gamepad2 className="w-4 h-4" />
                  <span>Featured Game · Vercel</span>
                </div>
                <h3 className="font-display text-3xl sm:text-5xl leading-[0.95] uppercase tracking-[-0.03em] text-[#F2F2ED]">
                  <PopText text="Play Sunset Drive - My 3D Racing Game" variant="subtle" sound />
                </h3>
                <p className="text-sm sm:text-base text-[#F2F2ED]/72 max-w-xl leading-relaxed">
                  {sunsetDrive.description}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={sunsetDrive.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    onMouseEnter={playHover}
                    className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#C6FF3E] hover:bg-[#F2F2ED] text-[#0A0A0A] font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
                  >
                    <span>PLAY GAME</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F2ED]/45">
                    3D · Interactive · Mobile Friendly
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="w-full max-w-[360px] aspect-[16/10] border border-[#F2F2ED]/15 bg-[#0A0A0A] overflow-hidden p-4 flex items-center justify-center">
                  <ProjectAnimatedLogo projectId="sunset-drive" />
                </div>
              </div>
            </div>
          </MotionReveal>
        ) : null}

        {/* Clean Grid of 10 Live Projects */}
        {otherProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherProjects.map((project, idx) => (
              <MotionReveal key={project.id} delay={Math.min(0.28, idx * 0.03)} className="h-full">
                <TiltCard maxTilt={5} glareColor="rgba(198, 255, 62, 0.08)" className="h-full">
                  <article
                    data-cursor="card"
                    onMouseEnter={playHover}
                    className="group h-full flex flex-col justify-between bg-[#111111] border border-[#F2F2ED]/12 hover:border-[#C6FF3E]/70 transition-colors overflow-hidden"
                  >
                    {/* Minimal monochrome header row */}
                    <div className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="h-12 w-12 shrink-0 flex items-center justify-center bg-[#0A0A0A] border border-[#F2F2ED]/15 overflow-hidden p-1">
                            <ProjectAnimatedLogo projectId={project.id} />
                          </div>
                          <span className="font-mono text-[11px] font-bold text-[#C6FF3E] tabular-nums">
                            {project.number}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2F2ED]/45">
                            {project.conceptType}
                          </div>
                          <h3 className="font-display text-xl uppercase tracking-tight text-[#F2F2ED] group-hover:text-[#C6FF3E] transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-sm text-[#F2F2ED]/68 leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4 pt-4">
                        <div className="font-mono text-[10px] text-[#F2F2ED]/45 uppercase tracking-[0.08em]">
                          {project.tags.join(' · ')}
                        </div>
                        <div className="pt-4 border-t border-[#F2F2ED]/10 flex items-center justify-between gap-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#F2F2ED]/50 truncate">
                            {project.stats}
                          </span>
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={playClick}
                              className="min-h-[34px] inline-flex items-center gap-1 px-3.5 rounded-full border border-[#F2F2ED]/25 hover:bg-[#C6FF3E] hover:border-[#C6FF3E] hover:text-[#0A0A0A] font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>Open</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </MotionReveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
};
