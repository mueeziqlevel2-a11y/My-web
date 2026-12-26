import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-[#F2EFE9] py-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-center sm:text-left">
        <div className="font-bold uppercase tracking-[0.08em]">
          <span className="text-[#D4FF3F]">Mueez Ahmed</span> · FAST-NUCES Islamabad · MNAX Studios
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 uppercase tracking-[0.08em]">
          <a
            href={PERSONAL_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D4FF3F] transition-colors"
          >
            MNAX Studios
          </a>
          <a
            href={PERSONAL_INFO.zunkTownUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D4FF3F] transition-colors"
          >
            ZunkTown
          </a>
          <a
            href={PERSONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D4FF3F] transition-colors"
          >
            Instagram
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D4FF3F] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-[#FF4D00] transition-colors"
          >
            Email
          </a>
        </div>

        <div className="text-[#F2EFE9]/60 tabular-nums">
          © {new Date().getFullYear()} Mueez Ahmed
        </div>
      </div>
    </footer>
  );
};
