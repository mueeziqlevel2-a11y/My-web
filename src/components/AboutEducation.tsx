import React from 'react';
import { EDUCATION_DATA, EXPERIENCE_DATA, CERTIFICATES_DATA } from '../data/portfolioData';
import { Check } from 'lucide-react';

export const AboutEducation: React.FC = () => {
  return (
    <section id="education" className="py-16 md:py-24 bg-[#FAFAFA] border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Experience Overview */}
        <div id="experience" className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-medium text-zinc-500">Focus &amp; Practice · Ongoing</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
              Vibe Coding &amp; Web Development using AI
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Personal web projects built across Rawalpindi and Islamabad, turning concept ideas into clean, live websites.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-5">
            {EXPERIENCE_DATA.map((exp) => (
              <div key={exp.id} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-100 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-900">
                      {exp.role}
                    </h3>
                    <div className="text-xs text-zinc-500 mt-0.5">
                      {exp.company} · {exp.location}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed">{exp.description}</p>

                <ul className="space-y-2.5">
                  {exp.achievements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700">
                      <Check className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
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
        </div>

        {/* Education Grid */}
        <div className="space-y-8">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-zinc-500">Academic Background</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
              Education & Qualifications
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {EDUCATION_DATA.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                    <span>{item.label}</span>
                    <span className="font-mono tabular-nums">{item.duration}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-zinc-900">
                      {item.degree}
                    </h3>
                    <div className="text-sm text-zinc-700 mt-1">{item.institution}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">{item.boardOrCampus}</div>
                  </div>

                  <div className="py-2.5 border-y border-zinc-100 flex items-center justify-between text-xs">
                    <span className="text-zinc-500">Result</span>
                    <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                      {item.score}
                      {item.percentage ? ` (${item.percentage})` : ''}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-2 border-t border-zinc-100 text-xs text-zinc-600">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-zinc-400 select-none">·</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certificates & Honors */}
        <div className="space-y-8 pt-4 border-t border-zinc-200">
          <div className="max-w-xl space-y-1">
            <p className="text-xs font-medium text-zinc-500">Honors & Competitions</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
              Certificates & Achievements
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CERTIFICATES_DATA.map((cert) => (
              <div
                key={cert.id}
                className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                  <span className="font-semibold text-blue-950">{cert.position}</span>
                  <span>{cert.issuer}</span>
                </div>
                <h4 className="font-display text-base font-semibold text-zinc-900">
                  {cert.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
