import React, { useEffect } from 'react';
import {
  PERSONAL_INFO,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  WEB_PROJECTS,
  CERTIFICATES_DATA,
} from '../data/portfolioData';
import { X, Printer } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white border border-zinc-200 rounded-2xl max-w-3xl w-full my-8 overflow-hidden shadow-xl text-zinc-900 print:border-none print:shadow-none print:my-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="bg-[#FAFAFA] px-6 py-4 border-b border-zinc-200 flex items-center justify-between print:hidden">
          <span className="text-xs font-medium text-zinc-600">Curriculum Vitae</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-zinc-500 hover:text-zinc-900 rounded-lg hover:bg-zinc-200/60 transition-colors cursor-pointer"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div className="p-8 sm:p-10 space-y-8 max-h-[82vh] overflow-y-auto print:max-h-none print:overflow-visible">
          {/* Header */}
          <div className="border-b border-zinc-200 pb-6 space-y-2">
            <h1 className="font-display text-3xl font-bold text-zinc-900">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-medium text-blue-950">
              Vibe Coder · SE Student at FAST-NUCES Islamabad · Web Development using AI
            </p>
            <p className="text-xs text-zinc-500">{PERSONAL_INFO.location}</p>

            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-600">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-zinc-900 underline-offset-4 hover:underline">
                {PERSONAL_INFO.email}
              </a>
              <span aria-hidden="true">·</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 underline-offset-4 hover:underline">
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a href={PERSONAL_INFO.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 underline-offset-4 hover:underline">
                YouTube: {PERSONAL_INFO.youtubeHandle}
              </a>
              <span aria-hidden="true">·</span>
              <a href={PERSONAL_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 underline-offset-4 hover:underline">
                Instagram: @{PERSONAL_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Projects & Practice */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-zinc-900 border-b border-zinc-200 pb-1.5">
              Web Development Practice
            </h2>
            {EXPERIENCE_DATA.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-zinc-900">
                    {exp.role} — {exp.company}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">{exp.period}</span>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">{exp.description}</p>
                <ul className="list-disc list-inside text-xs text-zinc-600 space-y-1">
                  {exp.achievements.map((ach, idx) => (
                    <li key={idx}>{ach}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-zinc-900 border-b border-zinc-200 pb-1.5">
              Education
            </h2>
            <div className="space-y-3">
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">{edu.institution}</div>
                    <div className="text-xs text-zinc-600">
                      {edu.degree} ({edu.duration})
                    </div>
                  </div>
                  <div className="font-mono text-xs font-medium text-zinc-800 tabular-nums">
                    {edu.score} {edu.percentage ? `(${edu.percentage})` : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Web Projects */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-zinc-900 border-b border-zinc-200 pb-1.5">
              Web Projects (Personal &amp; University Builds)
            </h2>
            <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
              {WEB_PROJECTS.map((proj) => (
                <a
                  key={proj.id}
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 border border-zinc-200 rounded-lg hover:border-zinc-300 transition-colors block"
                >
                  <div className="font-medium text-zinc-900">{proj.title}</div>
                  <div className="font-mono text-[11px] text-zinc-500 truncate mt-0.5">
                    {proj.liveUrl}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Honors */}
          <div className="space-y-2.5">
            <h2 className="font-display text-sm font-semibold text-zinc-900 border-b border-zinc-200 pb-1.5">
              Honors & Achievements
            </h2>
            <ul className="space-y-1 text-xs text-zinc-700">
              {CERTIFICATES_DATA.map((c) => (
                <li key={c.id}>
                  <span className="font-semibold text-zinc-900">{c.position}:</span> {c.title} ({c.issuer})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
