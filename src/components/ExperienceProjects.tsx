import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WEB_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectAnimatedLogo } from './ProjectAnimatedLogo';
import { TiltCard } from './TiltCard';
import { MotionReveal } from './MotionReveal';
import { ArrowUpRight, X, Check } from 'lucide-react';

export const ExperienceProjects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Studio', 'Coding', 'University', 'Salon', 'Clinic', 'Gym', 'Restaurant'];

  const filteredProjects =
    selectedCategory === 'All'
      ? WEB_PROJECTS
      : WEB_PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-28 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold text-blue-700">
              Personal Projects · Web Development using AI
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1015] tracking-tight text-balance">
              Web Projects &amp; Live Builds
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Ten live websites spanning personal concept projects built using AI and my FAST-NUCES university project—featuring custom animated logos, interactive 3D tilt cards, and responsive UI flows.
            </p>
          </div>

          {/* Mobile: horizontally scrollable single row; Desktop: clean segmented bar */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="Filter web projects by category"
              className="inline-flex flex-nowrap sm:flex-wrap items-center gap-1 p-1 bg-[#f6f5f1] rounded-lg border border-zinc-200"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active ? 'text-white' : 'text-zinc-700 hover:text-[#0e1015]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeProjectCategory"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#0e1015]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {/* Projects Grid with 3D Perspective Tilt Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.03, 0.18), ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard
                  maxTilt={6}
                  glareColor="rgba(29, 78, 216, 0.08)"
                  className="h-full rounded-xl"
                >
                  <article className="h-full bg-[#f6f5f1]/60 border border-zinc-200 hover:border-[#0e1015]/40 rounded-xl overflow-hidden flex flex-col justify-between transition-colors shadow-sm shadow-zinc-900/5">
                    <div>
                      {/* Clean 16:9 Animated Brand Logo Frame */}
                      <div className="aspect-video overflow-hidden border-b border-zinc-200">
                        <ProjectAnimatedLogo projectId={project.id} />
                      </div>

                      {/* Unboxed Metadata + Content */}
                      <div className="p-5 sm:p-6 space-y-3">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-500">
                          <span>{project.conceptType}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.stats}</span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-[#0e1015]">
                          {project.title}
                        </h3>

                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {project.description}
                        </p>

                        <div className="pt-2 text-xs text-zinc-500 leading-relaxed">
                          {project.features.slice(0, 3).join(' · ')}
                        </div>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="px-5 sm:px-6 py-3.5 border-t border-zinc-200/80 bg-white flex items-center justify-between gap-4">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-[#0e1015] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Visit Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span />
                      )}

                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="min-h-[36px] text-xs font-medium text-zinc-600 hover:text-[#0e1015] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Project Details
                      </button>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Clean Project Details Modal */}
        <AnimatePresence>
          {activeModalProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e1015]/65 backdrop-blur-sm"
              onClick={() => setActiveModalProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-zinc-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white border-b border-zinc-200 px-5 sm:px-6 py-4 flex items-center justify-between gap-4 z-10">
                  <div className="min-w-0">
                    <div className="text-xs text-zinc-500 truncate">
                      {activeModalProject.conceptType} · {activeModalProject.stats}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0e1015] truncate">
                      {activeModalProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-zinc-500 hover:text-[#0e1015] hover:bg-zinc-100 transition-colors cursor-pointer shrink-0"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-5 sm:p-6 space-y-6">
                  <div className="aspect-video rounded-xl overflow-hidden border border-zinc-200">
                    <ProjectAnimatedLogo projectId={activeModalProject.id} />
                  </div>

                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {activeModalProject.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-zinc-100">
                    {activeModalProject.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs text-zinc-700 py-1">
                        <Check className="w-4 h-4 text-blue-700 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-zinc-500">
                      {activeModalProject.tags.join(' · ')}
                    </div>

                    {activeModalProject.liveUrl && (
                      <a
                        href={activeModalProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#0e1015] hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Open Live Website</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
