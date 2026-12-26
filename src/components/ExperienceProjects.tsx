import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
  const { playClick, playPop } = useSound();
  const [activeCategory, setActiveCategory] = useState<Project['category']>('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return WEB_PROJECTS;
    return WEB_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="work"
      className="relative py-16 sm:py-24 bg-[#F2EFE9] dark:bg-[#0F0F0F] border-b-[3px] border-[#111111] dark:border-[#F2EFE9] transition-colors"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <MotionReveal className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
              <span className="px-2 py-0.5 bg-[#FF4D00] text-[#F2EFE9] border-2 border-[#111111]">
                03
              </span>
              <span className="text-[#111111] dark:text-[#D4FF3F]">Selected Work</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-[-0.03em] uppercase text-[#111111] dark:text-[#F2EFE9]">
              <PopText text="11 Live Concept Builds" sound />
            </h2>
            <p className="text-sm sm:text-base text-[#111111]/75 dark:text-[#F2EFE9]/75">
              Nine personal web projects on Netlify, Sunset Drive MNA on Vercel, plus GearVault — our FAST-NUCES SE-B Group 08 university project on GitHub Pages.
            </p>
          </MotionReveal>

          {/* Interactive Filter Bar */}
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
                  className={`min-h-[38px] px-3.5 py-1.5 border-2 border-[#111111] dark:border-[#F2EFE9] font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] riso-shadow-sm'
                      : 'bg-white dark:bg-[#1A1A1A] text-[#111111] dark:text-[#F2EFE9] hover:bg-[#D4FF3F] hover:text-[#111111]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento Grid of All 11 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => {
            const isWide =
              activeCategory === 'All' &&
              (project.id === 'mnaaa' || project.id === 'gearvault' || project.id === 'sunset-drive');

            const bannerBg =
              project.accent === 'lime'
                ? 'bg-[#D4FF3F] text-[#111111]'
                : project.accent === 'orange'
                  ? 'bg-[#FF4D00] text-[#F2EFE9]'
                  : 'bg-[#111111] text-[#D4FF3F]';

            return (
              <MotionReveal
                key={project.id}
                delay={Math.min(0.3, idx * 0.04)}
                className={isWide ? 'lg:col-span-2 h-full' : 'h-full'}
              >
                <TiltCard
                  maxTilt={6}
                  glareColor="rgba(212, 255, 63, 0.16)"
                  className="h-full"
                >
                  <article
                    data-cursor="card"
                    onMouseEnter={playPop}
                    className="group h-full flex flex-col bg-white dark:bg-[#161616] border-[3px] border-[#111111] dark:border-[#F2EFE9] riso-shadow overflow-hidden transition-transform duration-150 hover:-translate-y-1"
                  >
                    {/* Visual Emblem Stage */}
                    <div
                      className={`relative px-5 py-6 sm:px-6 sm:py-7 border-b-[3px] border-[#111111] dark:border-[#F2EFE9] flex items-center justify-between gap-4 overflow-hidden ${bannerBg}`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 halftone-dots opacity-30"
                      />
                      <div className="relative z-10 flex items-center gap-4">
                        <div className="h-14 w-14 shrink-0 flex items-center justify-center bg-white border-2 border-[#111111] riso-shadow-sm overflow-hidden p-1.5">
                          <ProjectAnimatedLogo projectId={project.id} />
                        </div>
                        <div className="space-y-0.5">
                          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] opacity-80">
                            {project.conceptType}
                          </div>
                          <div className="font-display text-3xl sm:text-4xl leading-none tracking-tight tabular-nums">
                            {project.number}
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 text-right hidden sm:block">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <h3 className="font-display text-xl sm:text-2xl uppercase tracking-tight text-[#111111] dark:text-[#F2EFE9]">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#111111]/80 dark:text-[#F2EFE9]/80 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-4">
                        {/* Unboxed typographic metadata per Zero-Pill Discipline */}
                        <div className="font-mono text-[11px] text-[#111111]/65 dark:text-[#F2EFE9]/65 flex flex-wrap items-center gap-x-2 gap-y-1">
                          {project.tags.map((tag, tIdx) => (
                            <React.Fragment key={tag}>
                              {tIdx > 0 ? <span aria-hidden="true">·</span> : null}
                              <span>{tag}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="pt-4 border-t-2 border-[#111111]/15 dark:border-[#F2EFE9]/15 flex items-center justify-between gap-3">
                          <span className="font-mono text-[11px] font-bold uppercase text-[#111111]/60 dark:text-[#F2EFE9]/60 truncate">
                            {project.stats}
                          </span>
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={playClick}
                              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#111111] dark:bg-[#D4FF3F] hover:bg-[#FF4D00] dark:hover:bg-[#FF4D00] text-[#F2EFE9] dark:text-[#111111] dark:hover:text-[#F2EFE9] font-mono text-[11px] font-bold uppercase tracking-[0.08em] border-2 border-[#111111] dark:border-[#F2EFE9] transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>Open Live</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
