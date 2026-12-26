import React, { useEffect } from 'react';
import {
  PERSONAL_INFO,
  EDUCATION_DATA,
  WEB_PROJECTS,
  CORE_ACHIEVEMENTS,
  RECREATED_CERTIFICATES,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white border-[3px] border-[#111111] max-w-3xl w-full my-8 overflow-hidden riso-shadow-orange text-[#111111] print:border-none print:shadow-none print:my-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#111111] px-6 py-4 flex items-center justify-between print:hidden">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#D4FF3F]">
            Curriculum Vitae
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FF4D00] hover:bg-[#D4FF3F] hover:text-[#111111] text-[#F2EFE9] text-xs font-mono font-bold uppercase transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#F2EFE9] hover:text-[#D4FF3F] transition-colors cursor-pointer"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-8 sm:p-10 space-y-8 max-h-[82vh] overflow-y-auto print:max-h-none print:overflow-visible">
          <div className="border-b-2 border-[#111111] pb-5 space-y-2">
            <h1 className="font-display text-3xl uppercase">{PERSONAL_INFO.name}</h1>
            <p className="text-sm font-bold text-[#FF4D00]">{PERSONAL_INFO.title}</p>
            <p className="text-xs text-[#111111]/70">{PERSONAL_INFO.location}</p>
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="underline">
                {PERSONAL_INFO.email}
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
                LinkedIn
              </a>
              <a href={PERSONAL_INFO.youtubeUrl} target="_blank" rel="noopener noreferrer" className="underline">
                YouTube {PERSONAL_INFO.youtubeHandle}
              </a>
              <a href={PERSONAL_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline">
                Instagram @{PERSONAL_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-sm uppercase border-b border-[#111111]/20 pb-1">
              Education
            </h2>
            {EDUCATION_DATA.map((edu) => (
              <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <div className="text-sm font-bold">{edu.institution}</div>
                  <div className="text-xs text-[#111111]/70">
                    {edu.degree} ({edu.duration})
                  </div>
                </div>
                <div className="font-mono text-xs font-bold tabular-nums">
                  {edu.score} {edu.percentage ? `(${edu.percentage})` : ''}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-sm uppercase border-b border-[#111111]/20 pb-1">
              Live Web Projects (10 Builds)
            </h2>
            <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
              {WEB_PROJECTS.map((proj) => (
                <a
                  key={proj.id}
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 border border-[#111111]/30 hover:border-[#FF4D00] block"
                >
                  <div className="font-bold">{proj.number}. {proj.title}</div>
                  <div className="font-mono text-[11px] text-[#111111]/60 truncate">
                    {proj.liveUrl}
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-sm uppercase border-b border-[#111111]/20 pb-1">
              Honours &amp; Certificates
            </h2>
            <ul className="space-y-1 text-xs">
              {CORE_ACHIEVEMENTS.map((a) => (
                <li key={a.id}>
                  <strong>{a.position}:</strong> {a.title} ({a.issuer})
                </li>
              ))}
              {RECREATED_CERTIFICATES.map((c) => (
                <li key={c.id}>
                  <strong>{c.awardLabel}:</strong> {c.heading} — {c.issuer} ({c.sessionOrDate})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
