import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import portraitDark from '../assets/images/mueez_dark_editorial_hero_1798304582022.jpg';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PopText } from './PopText';
import { useSound } from '../context/SoundContext';

function formatPktTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export const Hero: React.FC = () => {
  const { playClick, playHover } = useSound();
  const [pktTime, setPktTime] = useState(formatPktTime);

  useEffect(() => {
    const id = window.setInterval(() => setPktTime(formatPktTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-[calc(100svh-72px)] bg-[#0A0A0A] text-[#F2F2ED] overflow-x-clip flex flex-col justify-between"
    >
      {/* Subtle editorial grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 editorial-grid" />

      {/* Faint ambient lime glow behind portrait area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[-8%] w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full opacity-[0.12] blur-[110px]"
        style={{ background: '#C6FF3E' }}
      />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 pt-10 sm:pt-16 lg:pt-20 pb-8 flex-1 flex flex-col justify-center">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          {/* Left Typographic Column — spacious, minimal, iconic */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 pb-2 lg:pb-12">
            {/* Huge 2-line Name with per-letter pop */}
            <h1 className="font-display text-[clamp(3.1rem,13.5vw,8.6rem)] leading-[0.88] tracking-[-0.04em] uppercase select-none">
              <span className="block text-[#F2F2ED]">
                <PopText text="MUEEZ" variant="hero" sound />
              </span>
              <span className="block hero-outline-text mt-1 sm:mt-2 lg:pl-14">
                <PopText text="AHMED" variant="hero" sound />
              </span>
            </h1>

            {/* Single crisp tagline */}
            <p className="max-w-lg text-base sm:text-lg text-[#F2F2ED]/78 leading-relaxed">
              <PopText
                text="I build clean, mobile-responsive concept websites using AI-assisted workflows."
                variant="subtle"
                sound
              />
            </p>

            {/* Exactly 2 buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#work"
                onClick={playClick}
                onMouseEnter={playHover}
                className="min-h-[48px] inline-flex items-center justify-center px-6 sm:px-7 rounded-full bg-[#F2F2ED] hover:bg-[#C6FF3E] text-[#0A0A0A] font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
              >
                VIEW SELECTED WORK
              </a>
              <a
                href="#contact"
                onClick={playClick}
                onMouseEnter={playHover}
                className="min-h-[48px] inline-flex items-center justify-center px-6 sm:px-7 rounded-full border border-[#F2F2ED]/30 hover:border-[#C6FF3E] hover:text-[#C6FF3E] text-[#F2F2ED] font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
              >
                GET IN TOUCH
              </a>
            </div>

            {/* Exactly 3 small links underneath */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F2F2ED]/55">
              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="hover:text-[#C6FF3E] transition-colors whitespace-nowrap"
              >
                YouTube @MNAXSTUDIOS
              </a>
              <span aria-hidden="true" className="text-[#F2F2ED]/20">
                /
              </span>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="hover:text-[#C6FF3E] transition-colors whitespace-nowrap"
              >
                Instagram @MNAXSTUDIOS
              </a>
              <span aria-hidden="true" className="text-[#F2F2ED]/20">
                /
              </span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="hover:text-[#C6FF3E] transition-colors whitespace-nowrap"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Column: Seamless Blended Portrait on #0A0A0A + ONE lime rotating badge */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]">
              {/* Subtle orbital rings behind portrait */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 420"
                className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-[108%] h-[108%] z-0 opacity-45 animate-slow-spin hidden sm:block"
              >
                <ellipse
                  cx="210"
                  cy="210"
                  rx="178"
                  ry="88"
                  fill="none"
                  stroke="#C6FF3E"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  transform="rotate(-24 210 210)"
                />
                <ellipse
                  cx="210"
                  cy="210"
                  rx="162"
                  ry="114"
                  fill="none"
                  stroke="#F2F2ED"
                  strokeOpacity="0.35"
                  strokeWidth="0.9"
                  transform="rotate(30 210 210)"
                />
                <circle cx="372" cy="148" r="3.5" fill="#C6FF3E" />
                <circle cx="58" cy="252" r="2.5" fill="#F2F2ED" />
              </svg>

              {/* Subtle tiny metadata label above */}
              <div className="relative z-10 mb-1 pl-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#F2F2ED]/40">
                PORTRAIT / MA-01
              </div>

              {/* Borderless seamless portrait melting directly into #0A0A0A */}
              <div className="relative z-10 w-full aspect-[3/4] overflow-hidden">
                <img
                  src={portraitDark}
                  alt="Mueez Ahmed editorial portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top portrait-mask select-none"
                />
                {/* Extra soft bottom melt to guarantee zero seam line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-transparent"
                />
              </div>

              {/* ONE small lime rotating badge: OPEN TO WORK */}
              <a
                href="#contact"
                onClick={playClick}
                onMouseEnter={playHover}
                aria-label="Open to work — go to contact section"
                className="group absolute bottom-6 left-0 sm:bottom-10 sm:-left-10 z-20 h-20 w-20 sm:h-24 sm:w-24 rounded-full block transition-transform hover:scale-105"
              >
                <svg viewBox="0 0 120 120" className="w-full h-full animate-slow-spin">
                  <defs>
                    <path
                      id="openWorkPath"
                      d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                    />
                  </defs>
                  <circle cx="60" cy="60" r="57" fill="#C6FF3E" />
                  <text
                    fill="#0A0A0A"
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    letterSpacing="2.2"
                  >
                    <textPath href="#openWorkPath">
                      OPEN TO WORK • OPEN TO WORK •{' '}
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[#0A0A0A]">
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal bottom fold cue + live PKT time */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 pb-6 flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F2F2ED]/40">
        <span>Scroll</span>
        <span className="tabular-nums truncate">
          Pakistan · {pktTime} PKT
        </span>
      </div>
    </section>
  );
};
