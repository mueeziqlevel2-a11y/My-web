import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { HeroScene3D } from './HeroScene3D';
import { TiltCard } from './TiltCard';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="about"
      className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-20 bg-[#f6f5f1]"
    >
      {/* Full-bleed Interactive Three.js 3D Gallery Backdrop */}
      <HeroScene3D />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Contrast Typography Hierarchy */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease }}
              className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-600"
            >
              <span className="text-blue-800 font-semibold">{PERSONAL_INFO.roleTitle}</span>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <span>{PERSONAL_INFO.specialty}</span>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <span>{PERSONAL_INFO.location}</span>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease }}
              className="space-y-2.5 sm:space-y-3"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-extrabold text-[#0e1015] tracking-tight leading-[1.03] text-balance">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-base sm:text-xl font-medium text-blue-900 text-balance">
                Vibe Coder · SE Student at FAST-NUCES Islamabad
              </p>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease }}
              className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-xl"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Primary & Secondary Actions (mobile-friendly full-height touch targets) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0e1015] hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white hover:bg-zinc-100 border border-zinc-300 text-[#0e1015] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-blue-800" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-zinc-700 hover:text-[#0e1015] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>
            </motion.div>

            {/* Clean Unboxed Social Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.3, ease }}
              className="pt-5 border-t border-zinc-300/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-600"
            >
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0e1015] hover:text-blue-700 underline-offset-4 hover:underline transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0e1015] hover:text-blue-700 underline-offset-4 hover:underline transition-colors"
              >
                YouTube ({PERSONAL_INFO.youtubeHandle})
              </a>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0e1015] hover:text-blue-700 underline-offset-4 hover:underline transition-colors"
              >
                Instagram (@{PERSONAL_INFO.instagramHandle})
              </a>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="font-mono text-[#0e1015] hover:text-blue-700 underline-offset-4 hover:underline transition-colors break-all"
              >
                {PERSONAL_INFO.email}
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Tilt Studio Portrait */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-[340px] sm:max-w-sm lg:max-w-none">
              <TiltCard
                maxTilt={8}
                glareColor="rgba(255, 255, 255, 0.28)"
                className="rounded-2xl border border-[#0e1015]/15 bg-white shadow-xl shadow-zinc-900/10"
              >
                <div className="aspect-[4/4.4] rounded-2xl overflow-hidden bg-zinc-200">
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
                      <span className="font-display text-3xl font-bold text-[#0e1015]">MA</span>
                      <span className="text-xs mt-1">Mueez Ahmed</span>
                    </div>
                  )}
                </div>
              </TiltCard>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600">
                <span className="text-[#0e1015] font-semibold">Mueez Ahmed</span>
                <span>FAST-NUCES Islamabad · 2026 Intake (Ongoing)</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Key Metrics Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease }}
          className="mt-12 sm:mt-14 pt-7 pb-7 border-y border-zinc-300/80 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8"
        >
          {PERSONAL_INFO.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-lg sm:text-2xl font-bold text-[#0e1015] tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
