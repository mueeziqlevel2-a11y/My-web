import React, { useState, useEffect } from 'react';
import { WEB_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectAnimatedLogo } from './ProjectAnimatedLogo';
import { ArrowUpRight, X, Check } from 'lucide-react';

export const ExperienceProjects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Coding', 'University', 'Salon', 'Clinic', 'Gym', 'Restaurant'];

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
    <section id="projects" className="py-16 md:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-zinc-500">
              Personal Projects · Web Development using AI
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
              Web Projects &amp; Live Builds
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Eight live websites spanning personal concept projects built using AI and my FAST-NUCES university project—featuring custom animated logos, responsive layouts, and interactive UI flows.
            </p>
          </div>

          {/* Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter web projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg border border-zinc-200 self-start md:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-zinc-900 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-zinc-300 transition-colors"
            >
              <div>
                {/* Clean 16:9 Animated Brand Logo Frame */}
                <div className="aspect-video overflow-hidden border-b border-zinc-200">
                  <ProjectAnimatedLogo projectId={project.id} />
                </div>

                {/* Unboxed Metadata + Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>{project.conceptType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.stats}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-zinc-900">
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
              <div className="px-6 py-4 border-t border-zinc-100 flex items-center justify-between gap-4">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-950 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span />
                )}

                <button
                  onClick={() => setActiveModalProject(project)}
                  className="text-xs font-medium text-zinc-600 hover:text-zinc-900 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Project Details
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Project Details Modal */}
        {activeModalProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm"
            onClick={() => setActiveModalProject(null)}
          >
            <div
              className="bg-white border border-zinc-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-zinc-200 px-6 py-4 flex items-center justify-between gap-4 z-10">
                <div className="min-w-0">
                  <div className="text-xs text-zinc-500">
                    {activeModalProject.conceptType} · {activeModalProject.stats}
                  </div>
                  <h3 className="font-display text-lg font-bold text-zinc-900 truncate">
                    {activeModalProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="aspect-video rounded-xl overflow-hidden border border-zinc-200">
                  <ProjectAnimatedLogo projectId={activeModalProject.id} />
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed">
                  {activeModalProject.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-100">
                  {activeModalProject.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs text-zinc-700 py-1">
                      <Check className="w-4 h-4 text-blue-900 shrink-0" />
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-950 hover:bg-blue-900 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Live Website</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
