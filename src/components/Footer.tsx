import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0A0A] text-[#F2F2ED] py-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-center sm:text-left">
        <div className="uppercase tracking-[0.12em]">
          <span className="text-[#C6FF3E] font-bold">Mueez Ahmed</span>
          <span className="text-[#F2F2ED]/45"> · FAST-NUCES Islamabad</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 uppercase tracking-[0.1em] text-[#F2F2ED]/60">
          <a
            href={PERSONAL_INFO.zunkTownUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C6FF3E] transition-colors"
          >
            ZunkTown
          </a>
          <a
            href={PERSONAL_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C6FF3E] transition-colors"
          >
            MNAX Studios
          </a>
          <a
            href={PERSONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C6FF3E] transition-colors"
          >
            Instagram
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C6FF3E] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-[#C6FF3E] transition-colors"
          >
            Email
          </a>
        </div>

        <div className="text-[#F2F2ED]/40 tabular-nums">
          © {new Date().getFullYear()} Mueez Ahmed
        </div>
      </div>
    </footer>
  );
};
