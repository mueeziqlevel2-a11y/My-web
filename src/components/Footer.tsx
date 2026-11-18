import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-zinc-200 py-8 text-zinc-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="text-zinc-700 font-medium">
          Mueez Ahmed · Vibe Coder &amp; SE Student at FAST-NUCES Islamabad
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            YouTube
          </a>
          <a
            href={PERSONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            Instagram
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-zinc-900 transition-colors"
          >
            Email
          </a>
        </div>

        <div className="tabular-nums">
          © {new Date().getFullYear()} Mueez Ahmed
        </div>
      </div>
    </footer>
  );
};
