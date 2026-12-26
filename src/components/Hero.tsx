import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Clock, MapPin } from 'lucide-react';
import portraitRiso from '../assets/images/mueez_riso_hero_1798302754113.jpg';
import portraitHd from '../assets/images/mueez_jacket_hd_1798301890016.jpg';
import portraitXray from '../assets/images/mueez_jacket_xray_1798301890695.jpg';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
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

type PortraitMode = 'riso' | 'hd' | 'xray';

export const Hero: React.FC = () => {
  const { playClick } = useSound();
  const [pktTime, setPktTime] = useState(formatPktTime);
  const [mode, setMode] = useState<PortraitMode>('riso');
  const [hovering, setHovering] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 45 });
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setPktTime(formatPktTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const updateSpot = (clientX: number, clientY: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setSpot({ x, y });
  };

  const baseSrc = mode === 'hd' ? portraitHd : mode === 'xray' ? portraitXray : portraitRiso;
  const hoverOverlaySrc = mode === 'riso' ? portraitHd : mode === 'hd' ? portraitXray : portraitRiso;

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F2EFE9] dark:bg-[#0B0B0B] border-b-[3px] border-[#111111] dark:border-[#F2EFE9] transition-colors"
    >
      {/* Subtle geometric grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.38] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(17,17,17,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        {/* Top meta bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b-2 border-[#111111]/20 dark:border-[#F2EFE9]/20 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em]">
          <div className="inline-flex items-center gap-2 text-[#111111] dark:text-[#F2EFE9]">
            <span className="px-2 py-0.5 bg-[#FF4D00] text-[#F2EFE9] border border-[#111111]">01</span>
            <span>{PERSONAL_INFO.title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[#111111]/80 dark:text-[#F2EFE9]/80">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FF4D00]" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#FF4D00]" />
              <span>{pktTime} PKT</span>
            </span>
          </div>
        </div>

        {/* Main Hero Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div className="select-none pt-2">
              <h1 className="font-display text-[clamp(3.15rem,11vw,8.8rem)] leading-[0.88] tracking-[-0.04em] uppercase">
                <span className="block text-[#111111] dark:text-[#F2EFE9]">
                  <PopText text="MUEEZ" sound />
                </span>
                <span className="block hero-outline-text mt-1">
                  <PopText text="AHMED" sound />
                </span>
              </h1>
            </div>

            <p className="max-w-xl text-base sm:text-lg md:text-xl font-medium text-[#111111]/85 dark:text-[#F2EFE9]/85 leading-relaxed">
              {PERSONAL_INFO.tagline}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <MagneticButton
                href="#work"
                className="min-h-[50px] inline-flex items-center gap-2 px-6 sm:px-7 py-3 bg-[#D4FF3F] hover:bg-[#FF4D00] text-[#111111] hover:text-[#F2EFE9] font-display text-xs sm:text-sm uppercase tracking-[0.08em] border-[3px] border-[#111111] dark:border-[#F2EFE9] riso-shadow transition-colors whitespace-nowrap"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="min-h-[50px] inline-flex items-center gap-2 px-6 sm:px-7 py-3 bg-[#111111] dark:bg-[#F2EFE9] hover:bg-[#FF4D00] dark:hover:bg-[#FF4D00] text-[#F2EFE9] dark:text-[#111111] dark:hover:text-[#F2EFE9] font-display text-xs sm:text-sm uppercase tracking-[0.08em] border-[3px] border-[#111111] dark:border-[#F2EFE9] riso-shadow-orange transition-colors whitespace-nowrap"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>

            {/* Direct social links line */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#111111]/75 dark:text-[#F2EFE9]/75">
              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="underline decoration-2 underline-offset-4 hover:text-[#FF4D00] transition-colors"
              >
                YouTube @mnaxstudios
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.zunkTownUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="underline decoration-2 underline-offset-4 hover:text-[#FF4D00] transition-colors"
              >
                YouTube @ZunkTown
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="underline decoration-2 underline-offset-4 hover:text-[#FF4D00] transition-colors"
              >
                Instagram @mnaxstudios
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="underline decoration-2 underline-offset-4 hover:text-[#FF4D00] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Column: Iconic 3-Tone Risograph Screenprint Portrait with Orbital Rings */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] mx-auto lg:mx-0">
              {/* Subtle orbital geometric rings behind portrait */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 420"
                className="pointer-events-none absolute -top-6 -left-6 sm:-top-8 sm:-left-10 w-[112%] h-[112%] z-0 opacity-70 animate-slow-spin hidden sm:block"
              >
                <ellipse
                  cx="210"
                  cy="210"
                  rx="185"
                  ry="95"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                  transform="rotate(-24 210 210)"
                />
                <ellipse
                  cx="210"
                  cy="210"
                  rx="170"
                  ry="120"
                  fill="none"
                  stroke="#D4FF3F"
                  strokeWidth="1.2"
                  transform="rotate(32 210 210)"
                />
                <circle cx="378" cy="150" r="5" fill="#D4FF3F" />
                <circle cx="48" cy="240" r="4" fill="#FF4D00" />
              </svg>

              {/* Rotating circular stamp badge */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 left-1 sm:-bottom-7 sm:-left-10 z-20 w-20 h-20 sm:w-28 sm:h-28 pointer-events-none"
              >
                <svg viewBox="0 0 120 120" className="w-full h-full animate-slow-spin">
                  <defs>
                    <path
                      id="stampPath"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="#D4FF3F"
                    stroke="#111111"
                    strokeWidth="3"
                  />
                  <text
                    fill="#111111"
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    letterSpacing="1.6"
                  >
                    <textPath href="#stampPath">
                      FAST-NUCES • SE &apos;26 • VIBE CODER •{' '}
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="h-6 w-6 bg-[#FF4D00] border-2 border-[#111111] rounded-full flex items-center justify-center text-[9px] font-display text-white">
                    ↗
                  </span>
                </div>
              </div>

              {/* Clean label above portrait */}
              <div className="relative z-10 mb-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#111111]/70 dark:text-[#F2EFE9]/60">
                <span>RISOGRAPH / MA-01</span>
                <span className="text-[#FF4D00]">
                  {mode === 'riso' ? 'POSTERISED' : mode === 'hd' ? 'HD STUDIO' : 'X-RAY'}
                </span>
              </div>

              {/* Seamless Portrait Stage */}
              <div
                ref={frameRef}
                data-cursor="xray"
                onPointerEnter={() => setHovering(true)}
                onPointerLeave={() => setHovering(false)}
                onPointerMove={(e) => updateSpot(e.clientX, e.clientY)}
                className="relative z-10 aspect-[3/4] w-full overflow-hidden border-[3px] border-[#111111] dark:border-[#F2EFE9]/80 bg-[#0F0F0F] riso-shadow-lg select-none"
              >
                <img
                  src={baseSrc}
                  alt="Mueez Ahmed stylized Risograph portrait"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />

                {/* Smooth cursor spotlight lens peeking into alternate mode */}
                <img
                  src={hoverOverlaySrc}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-[clip-path] duration-150 ease-out"
                  style={{
                    clipPath: hovering
                      ? `circle(110px at ${spot.x}% ${spot.y}%)`
                      : 'circle(0px at 50% 50%)',
                  }}
                />
              </div>

              {/* Sleek 3-mode portrait switcher */}
              <div className="relative z-10 mt-4 flex items-center justify-end gap-2">
                {(
                  [
                    { id: 'riso', label: 'Riso' },
                    { id: 'hd', label: 'HD' },
                    { id: 'xray', label: 'X-Ray' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      setMode(item.id);
                    }}
                    className={`min-h-[34px] px-3 py-1 border-2 border-[#111111] dark:border-[#F2EFE9] font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                      mode === item.id
                        ? 'bg-[#FF4D00] text-[#F2EFE9]'
                        : 'bg-white dark:bg-[#1A1A1A] text-[#111111] dark:text-[#F2EFE9] hover:bg-[#D4FF3F] hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Proof Strip */}
      <div className="relative z-10 border-t-[3px] border-[#111111] dark:border-[#F2EFE9] bg-[#111111] dark:bg-[#161616] text-[#F2EFE9]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x-2 divide-y-2 lg:divide-y-0 divide-[#F2EFE9]/20">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div key={stat.label} className="px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-1">
              <div
                className={`font-display text-lg sm:text-2xl tracking-tight tabular-nums ${
                  idx % 2 === 0 ? 'text-[#D4FF3F]' : 'text-[#FF4D00]'
                }`}
              >
                {stat.value}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2EFE9]/75">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
