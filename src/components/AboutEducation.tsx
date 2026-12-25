import React from 'react';
import { EDUCATION_DATA, EXPERIENCE_DATA, CERTIFICATES_DATA } from '../data/portfolioData';
import { Check } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { MotionReveal } from './MotionReveal';

export const AboutEducation: React.FC = () => {
  return (
    <section id="education" className="py-16 sm:py-20 md:py-28 bg-[#f6f5f1] border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Experience Overview */}
        <MotionReveal className="grid lg:grid-cols-12 gap-8 items-start">
          <div id="experience" className="lg:col-span-4 space-y-2">
            <p className="text-xs font-semibold text-blue-700">Focus &amp; Practice · Ongoing</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1015] tracking-tight text-balance">
              Vibe Coding &amp; Web Development using AI
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Personal web projects built across Rawalpindi and Islamabad, turning concept ideas into clean, live websites.
            </p>
          </div>

          <div className="lg:col-span-8">
            <TiltCard maxTilt={3.5} glareColor="rgba(29, 78, 216, 0.06)" className="rounded-xl">
              <div className="bg-white border border-zinc-200 rounded-xl p-5 sm:p-8 space-y-5 shadow-sm shadow-zinc-900/5">
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id} className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200/80 pb-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0e1015]">
                          {exp.role}
                        </h3>
                        <div className="text-xs text-zinc-500 mt-0.5">
                          {exp.company} · {exp.location}
                        </div>
                      </div>
                      <span className="font-mono text-xs font-medium text-blue-800 tabular-nums">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm text-zinc-700 leading-relaxed">{exp.description}</p>

                    <ul className="space-y-2.5">
                      {exp.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700">
                          <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-zinc-100 text-xs text-zinc-500">
                      {exp.skillsUsed.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </div>
        </MotionReveal>

        {/* Education Grid */}
        <div className="space-y-8">
          <MotionReveal className="max-w-xl space-y-2">
            <p className="text-xs font-semibold text-blue-700">Academic Background</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1015] tracking-tight">
              Education &amp; Qualifications
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {EDUCATION_DATA.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.06} className="h-full">
                <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
                  <div className="h-full bg-white border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-6 transition-colors shadow-sm shadow-zinc-900/5">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                        <span>{item.label}</span>
                        <span className="font-mono tabular-nums text-blue-800">{item.duration}</span>
                      </div>

                      <div>
                        <h3 className="font-display text-base font-bold text-[#0e1015]">
                          {item.degree}
                        </h3>
                        <div className="text-sm font-medium text-zinc-800 mt-1">{item.institution}</div>
                        <div className="text-xs text-zinc-500 mt-0.5">{item.boardOrCampus}</div>
                      </div>

                      <div className="py-2.5 border-y border-zinc-100 flex items-center justify-between gap-2 text-xs">
                        <span className="text-zinc-500">Result</span>
                        <span className="font-mono font-semibold text-[#0e1015] tabular-nums">
                          {item.score}
                          {item.percentage ? ` (${item.percentage})` : ''}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-2 border-t border-zinc-100 text-xs text-zinc-600">
                      {item.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <span className="text-blue-700 select-none">·</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* Certificates & Honors */}
        <div className="space-y-8 pt-4 border-t border-zinc-300/70">
          <MotionReveal className="max-w-xl space-y-1">
            <p className="text-xs font-semibold text-blue-700">Honors &amp; Competitions</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0e1015] tracking-tight">
              Certificates &amp; Achievements
            </h3>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATES_DATA.map((cert, idx) => (
              <MotionReveal key={cert.id} delay={idx * 0.06} className="h-full">
                <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
                  <div className="h-full bg-white border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 space-y-3 transition-colors shadow-sm shadow-zinc-900/5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                      <span className="font-semibold text-blue-800">{cert.position}</span>
                      <span>{cert.issuer}</span>
                    </div>
                    <h4 className="font-display text-base font-bold text-[#0e1015]">
                      {cert.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </TiltCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
