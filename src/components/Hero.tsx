import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="pt-28 pb-14 md:pt-36 md:pb-20 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typography Hierarchy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
              <span>{PERSONAL_INFO.roleTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{PERSONAL_INFO.specialty}</span>
              <span aria-hidden="true">·</span>
              <span>{PERSONAL_INFO.location}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-zinc-900 tracking-tight leading-[1.08] text-balance">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-blue-950/90 text-balance">
                SE Student at FAST-NUCES Islamabad · Web Development using AI
              </p>
            </div>

            <p className="text-base text-zinc-600 leading-relaxed max-w-xl">
              {PERSONAL_INFO.bio}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-950 hover:bg-blue-900 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-zinc-600" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-zinc-600 hover:text-zinc-900 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Clean Unboxed Social Links */}
            <div className="pt-5 border-t border-zinc-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-700 hover:text-blue-900 underline-offset-4 hover:underline transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-700 hover:text-blue-900 underline-offset-4 hover:underline transition-colors"
              >
                YouTube ({PERSONAL_INFO.youtubeHandle})
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-700 hover:text-blue-900 underline-offset-4 hover:underline transition-colors"
              >
                Instagram (@{PERSONAL_INFO.instagramHandle})
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="font-mono text-zinc-700 hover:text-blue-900 underline-offset-4 hover:underline transition-colors"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
          </div>

          {/* Right Column: Clean Studio Portrait */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:max-w-none">
              <div className="aspect-[4/4.4] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-200 shadow-sm">
                {!imgError ? (
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt="Mueez Ahmed — SE Student at FAST-NUCES Islamabad"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-100 text-zinc-500 p-6 text-center">
                    <span className="font-display text-2xl font-bold text-zinc-800">MA</span>
                    <span className="text-xs mt-1">Mueez Ahmed</span>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                <span>Mueez Ahmed</span>
                <span>FAST-NUCES Islamabad · 2026 Intake (Ongoing)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Metrics Strip */}
        <div className="mt-14 pt-8 pb-8 border-y border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {PERSONAL_INFO.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-zinc-900 tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
