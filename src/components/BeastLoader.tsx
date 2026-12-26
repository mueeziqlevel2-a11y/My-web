import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, FastForward, ArrowRight, Gauge } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface BeastLoaderProps {
  onComplete: () => void;
}

const SYSTEM_LINES = [
  'IGNITION ON · RISOGRAPH ENGINE BOOT...',
  'LOADING 11 LIVE PROJECTS (INCL. SUNSET DRIVE)...',
  'MOUNTING 6 STUDIO SHIELDS & 3 CERTIFICATES...',
  'CONNECTING OMAR BIN DIA AUDIO STREAM...',
  'RENDERING 3D RUBIK’S CUBE LAB...',
  'ARMING WEB AUDIO SFX BUS (ON)...',
  'SYNCING FAST-NUCES SE ’26 PROFILE...',
  'REDLINE REACHED · 100% READY TO LAUNCH',
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

const START_ANGLE = -135;
const END_ANGLE = 135;
const SWEEP = END_ANGLE - START_ANGLE;

export const BeastLoader: React.FC<BeastLoaderProps> = ({ onComplete }) => {
  const { unlockAndEnable, playClick } = useSound();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'exiting'>('loading');
  const [countdown, setCountdown] = useState(3);
  const [lineIndex, setLineIndex] = useState(0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const topCurtainRef = useRef<HTMLDivElement | null>(null);
  const bottomCurtainRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const exitedRef = useRef(false);

  // Smooth automotive acceleration curve that guarantees hitting a crisp 100%
  useEffect(() => {
    const start = performance.now();
    const duration = 2000;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Punchy launch, slight gear-shift pause around 62%, rockets smoothly to 100%
      const eased =
        t < 0.58
          ? (t / 0.58) * 68
          : t < 0.68
            ? 68 + ((t - 0.58) / 0.1) * 5
            : 73 + ((t - 0.68) / 0.32) * 27;
      const val = Math.min(100, Math.round(eased));
      setProgress(val);
      setLineIndex(Math.min(SYSTEM_LINES.length - 1, Math.floor((val / 100) * SYSTEM_LINES.length)));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setProgress(100);
        setLineIndex(SYSTEM_LINES.length - 1);
        setPhase('ready');
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const triggerExit = (withSound: boolean) => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    setPhase('exiting');

    if (withSound) {
      unlockAndEnable();
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    if (contentRef.current) {
      tl.to(contentRef.current, {
        opacity: 0,
        scale: 0.96,
        duration: 0.24,
        ease: 'power2.in',
      });
    }

    if (topCurtainRef.current && bottomCurtainRef.current) {
      tl.to(
        topCurtainRef.current,
        { yPercent: -100, duration: 0.7, ease: 'expo.inOut' },
        '-=0.05',
      );
      tl.to(
        bottomCurtainRef.current,
        { yPercent: 100, duration: 0.7, ease: 'expo.inOut' },
        '<',
      );
    } else {
      onComplete();
    }
  };

  // Auto-enter 3 seconds after hitting 100% if user does not click
  useEffect(() => {
    if (phase !== 'ready') return;
    const interval = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          triggerExit(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const currentAngle = START_ANGLE + (progress / 100) * SWEEP;
  const activeArcPath =
    progress > 0 ? describeArc(130, 130, 96, START_ANGLE, Math.min(END_ANGLE, currentAngle)) : '';
  const trackArcPath = describeArc(130, 130, 96, START_ANGLE, END_ANGLE);
  const redlineArcPath = describeArc(130, 130, 96, START_ANGLE + SWEEP * 0.78, END_ANGLE);
  const kmh = Math.round((progress / 100) * 260);
  const rpm = ((progress / 100) * 9.0).toFixed(1);
  const gear = progress < 15 ? 'N' : progress < 35 ? '1' : progress < 55 ? '2' : progress < 72 ? '3' : progress < 88 ? '4' : '5';

  // Generate crisp speedometer tick marks
  const ticks = Array.from({ length: 25 }, (_, i) => {
    const pct = i / 24;
    const angle = START_ANGLE + pct * SWEEP;
    const isMajor = i % 4 === 0;
    const isRed = pct >= 0.78;
    const inner = polarToCartesian(130, 130, isMajor ? 74 : 81, angle);
    const outer = polarToCartesian(130, 130, 88, angle);
    const lit = pct * 100 <= progress;
    return { i, inner, outer, isMajor, isRed, lit };
  });

  const atRedline = progress >= 100;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Loading Mueez Ahmed portfolio"
      className="fixed inset-0 z-[100] overflow-hidden select-none"
    >
      {/* Dual split-screen curtains */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0A0A0A] border-b border-[#D4FF3F]/25"
      />
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0A0A0A]"
      />

      {/* Scanlines & subtle flicker */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-55 animate-flicker" />

      {/* Inner loader HUD */}
      <div
        ref={contentRef}
        className="relative z-10 h-full w-full flex flex-col justify-between p-4 sm:p-8 lg:p-10 text-[#F2EFE9] overflow-y-auto"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-[#D4FF3F] text-[#111111] font-display text-xs border-2 border-[#F2EFE9]">
              MA
            </span>
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#D4FF3F] truncate">
              MNAX STUDIOS · ’26
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playClick();
              triggerExit(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 border-2 border-[#F2EFE9]/50 hover:border-[#D4FF3F] hover:text-[#D4FF3F] text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Skip</span>
            <FastForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Centrepiece: Name + Car Speedometer Gauge */}
        <div className="my-auto py-3 flex flex-col items-center text-center gap-3 sm:gap-5">
          <div className="space-y-1">
            <div className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#FF4D00]">
              MNAX STUDIOS PRESENTS
            </div>
            <h1 className="font-display animate-glitch text-[clamp(2.2rem,9.5vw,5.8rem)] leading-[0.88] tracking-[-0.04em] uppercase text-[#F2EFE9]">
              MUEEZ AHMED
            </h1>
          </div>

          {/* Automotive Tachometer / Speedometer Meter */}
          <div className="relative flex flex-col items-center">
            <div className="relative w-[220px] h-[220px] sm:w-[260px] sm:h-[260px]">
              {/* Shift light glow at 100% */}
              {atRedline ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-[#D4FF3F]/20 blur-xl animate-pulse"
                />
              ) : null}

              <svg viewBox="0 0 260 260" className="w-full h-full">
                {/* Outer housing ring */}
                <circle
                  cx="130"
                  cy="130"
                  r="116"
                  fill="#101010"
                  stroke={atRedline ? '#D4FF3F' : 'rgba(242,239,233,0.22)'}
                  strokeWidth={atRedline ? '3' : '2'}
                />
                <circle
                  cx="130"
                  cy="130"
                  r="107"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Base track arc */}
                <path
                  d={trackArcPath}
                  fill="none"
                  stroke="rgba(242,239,233,0.14)"
                  strokeWidth="12"
                  strokeLinecap="butt"
                />

                {/* Redline danger zone arc */}
                <path
                  d={redlineArcPath}
                  fill="none"
                  stroke="rgba(255,77,0,0.42)"
                  strokeWidth="12"
                />

                {/* Active revving progress arc */}
                {activeArcPath ? (
                  <path
                    d={activeArcPath}
                    fill="none"
                    stroke={atRedline ? '#D4FF3F' : progress >= 78 ? '#FF4D00' : '#D4FF3F'}
                    strokeWidth="12"
                  />
                ) : null}

                {/* Precision tick marks */}
                {ticks.map((tick) => (
                  <line
                    key={tick.i}
                    x1={tick.inner.x}
                    y1={tick.inner.y}
                    x2={tick.outer.x}
                    y2={tick.outer.y}
                    stroke={
                      tick.isRed
                        ? tick.lit
                          ? '#FF4D00'
                          : 'rgba(255,77,0,0.45)'
                        : tick.lit
                          ? '#D4FF3F'
                          : 'rgba(242,239,233,0.35)'
                    }
                    strokeWidth={tick.isMajor ? '3' : '1.5'}
                  />
                ))}

                {/* Sweeping Gauge Needle */}
                <g
                  style={{
                    transform: `rotate(${currentAngle}deg)`,
                    transformOrigin: '130px 130px',
                    transition: 'transform 60ms linear',
                  }}
                >
                  <polygon points="127,136 130,44 133,136" fill="#FF4D00" />
                  <line x1="130" y1="54" x2="130" y2="82" stroke="#D4FF3F" strokeWidth="1.5" />
                </g>

                {/* Centre Cap */}
                <circle cx="130" cy="130" r="10" fill="#111111" stroke="#F2EFE9" strokeWidth="2.5" />
                <circle cx="130" cy="130" r="3.5" fill={atRedline ? '#D4FF3F' : '#FF4D00'} />

                {/* Digital telemetry readout inside gauge bottom */}
                <text
                  x="130"
                  y="174"
                  textAnchor="middle"
                  fill={atRedline ? '#D4FF3F' : '#F2EFE9'}
                  fontFamily="Archivo Black, sans-serif"
                  fontSize="30"
                >
                  {String(progress).padStart(3, '0')}%
                </text>
                <text
                  x="130"
                  y="194"
                  textAnchor="middle"
                  fill="#FF4D00"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="2"
                >
                  {kmh} KM/H · {rpm}K RPM
                </text>
              </svg>

              {/* Shift-light pill above hub */}
              <div className="pointer-events-none absolute top-[23%] inset-x-0 flex items-center justify-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] border ${
                    atRedline
                      ? 'bg-[#D4FF3F] text-[#111111] border-[#111111]'
                      : 'bg-black/70 text-[#F2EFE9]/75 border-white/25'
                  }`}
                >
                  <Gauge className="w-2.5 h-2.5" />
                  <span>G{gear}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Rolling system status line */}
          <div className="w-full max-w-lg bg-white/5 border border-white/15 px-3.5 py-2.5 text-left font-mono text-[10px] sm:text-xs space-y-0.5 overflow-hidden">
            {SYSTEM_LINES.slice(Math.max(0, lineIndex - 1), lineIndex + 1).map((line, i, arr) => (
              <div
                key={line}
                className={
                  i === arr.length - 1 ? 'text-[#D4FF3F] truncate' : 'text-[#F2EFE9]/45 truncate'
                }
              >
                {line}
              </div>
            ))}
          </div>

          {/* Enter action when 100% reached */}
          <div className="min-h-[76px] flex flex-col items-center justify-center gap-2">
            {phase === 'ready' ? (
              <>
                <button
                  type="button"
                  onClick={() => triggerExit(true)}
                  className="group inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 bg-[#D4FF3F] hover:bg-[#FF4D00] text-[#111111] hover:text-[#F2EFE9] font-display text-xs sm:text-sm uppercase tracking-[0.12em] border-[3px] border-[#F2EFE9] riso-shadow-orange transition-all duration-150 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>100% · Click to Enter</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <span className="font-mono text-[10.5px] text-[#F2EFE9]/65 tabular-nums">
                  SFX On by default · Auto-launch in {countdown}s
                </span>
              </>
            ) : (
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4FF3F]/85">
                Revving to 100%...
              </span>
            )}
          </div>
        </div>

        {/* Bottom thick progress bar */}
        <div className="space-y-1.5 shrink-0">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-xs uppercase tracking-[0.16em] text-[#F2EFE9]/70">
            <span>{progress < 100 ? 'Calibrating Build Engine' : 'Launch Control Armed'}</span>
            <span className="text-[#D4FF3F] font-bold tabular-nums">{progress}% / 100%</span>
          </div>
          <div className="w-full h-3.5 sm:h-4 bg-white/10 border-2 border-[#F2EFE9] overflow-hidden">
            <div
              className="h-full transition-all duration-75 ease-out"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #FF4D00 0%, #D4FF3F 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
