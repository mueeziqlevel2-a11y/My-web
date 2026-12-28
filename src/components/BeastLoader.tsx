import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FastForward } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface BeastLoaderProps {
  onComplete: () => void;
}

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
  const { unlockAudio, playClick } = useSound();
  const [progress, setProgress] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const exitedRef = useRef(false);

  const slideOut = () => {
    if (exitedRef.current) return;
    exitedRef.current = true;

    const el = rootRef.current;
    const inner = innerRef.current;
    if (!el) {
      onComplete();
      return;
    }

    const tl = gsap.timeline({ onComplete });
    if (inner) {
      tl.to(inner, { opacity: 0, y: -18, duration: 0.2, ease: 'power2.in' });
    }
    tl.to(el, { yPercent: -100, duration: 0.58, ease: 'expo.inOut' }, '-=0.06');
  };

  // Smoothly sweep 0 -> 100% in ~1.85s, hold 0.28s at 100%, slide away (total ~2.7s < 3s!)
  useEffect(() => {
    const start = performance.now();
    const duration = 1850;
    let rafId = 0;
    let holdTimer = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Punchy automotive acceleration easing curve
      const eased = 1 - Math.pow(1 - t, 2.35);
      const val = Math.min(100, Math.round(eased * 100));
      setProgress(val);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        holdTimer = window.setTimeout(slideOut, 280);
      }
    };

    rafId = requestAnimationFrame(tick);

    // Absolute safety guarantee so loader never gets stuck under 100%
    const safety = window.setTimeout(() => {
      setProgress(100);
      slideOut();
    }, 2800);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(safety);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const angle = START_ANGLE + (progress / 100) * SWEEP;
  const trackPath = describeArc(140, 140, 102, START_ANGLE, END_ANGLE);
  const activePath =
    progress > 0 ? describeArc(140, 140, 102, START_ANGLE, Math.min(END_ANGLE, angle)) : '';
  const rpm = ((progress / 100) * 9.0).toFixed(1);
  const atMax = progress >= 100;

  const ticks = Array.from({ length: 25 }, (_, i) => {
    const pct = i / 24;
    const deg = START_ANGLE + pct * SWEEP;
    const major = i % 4 === 0;
    const inner = polarToCartesian(140, 140, major ? 78 : 86, deg);
    const outer = polarToCartesian(140, 140, 93, deg);
    const lit = pct * 100 <= progress;
    return { i, inner, outer, major, lit };
  });

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Mueez Ahmed portfolio"
      className="fixed inset-0 z-[100] bg-[#0A0A0A] text-[#F2F2ED] flex flex-col justify-between p-5 sm:p-8 select-none overflow-hidden"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-7 w-7 rounded-full bg-[#C6FF3E] text-[#0A0A0A] font-display text-[10px] flex items-center justify-center">
            MA
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2F2ED]/60">
            MUEEZ AHMED
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            unlockAudio();
            playClick();
            setProgress(100);
            slideOut();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#F2F2ED]/25 hover:border-[#C6FF3E] hover:text-[#C6FF3E] font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          <span>Skip</span>
          <FastForward className="w-3 h-3" />
        </button>
      </div>

      {/* Centrepiece Speedometer Gauge */}
      <div ref={innerRef} className="my-auto flex flex-col items-center text-center gap-4 sm:gap-5">
        <div className="relative w-[228px] h-[228px] sm:w-[276px] sm:h-[276px]">
          {atMax ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-5 rounded-full bg-[#C6FF3E]/15 blur-2xl"
            />
          ) : null}

          <svg viewBox="0 0 280 280" className="w-full h-full">
            <circle
              cx="140"
              cy="140"
              r="126"
              fill="#0E0E0E"
              stroke={atMax ? '#C6FF3E' : 'rgba(242,242,237,0.14)'}
              strokeWidth={atMax ? '2.5' : '1.5'}
            />

            {/* Background Track Arc */}
            <path d={trackPath} fill="none" stroke="rgba(242,242,237,0.12)" strokeWidth="10" strokeLinecap="round" />

            {/* Active Revving Lime Arc */}
            {activePath ? (
              <path d={activePath} fill="none" stroke="#C6FF3E" strokeWidth="10" strokeLinecap="round" />
            ) : null}

            {/* Precision Tick Marks */}
            {ticks.map((t) => (
              <line
                key={t.i}
                x1={t.inner.x}
                y1={t.inner.y}
                x2={t.outer.x}
                y2={t.outer.y}
                stroke={t.lit ? '#C6FF3E' : 'rgba(242,242,237,0.22)'}
                strokeWidth={t.major ? '2.5' : '1.2'}
                strokeLinecap="round"
              />
            ))}

            {/* Needle */}
            <g
              style={{
                transform: `rotate(${angle}deg)`,
                transformOrigin: '140px 140px',
              }}
            >
              <polygon points="137.5,146 140,46 142.5,146" fill="#C6FF3E" />
            </g>

            {/* Centre Hub */}
            <circle cx="140" cy="140" r="9" fill="#0A0A0A" stroke="#F2F2ED" strokeWidth="2" />
            <circle cx="140" cy="140" r="3" fill="#C6FF3E" />

            {/* Big 0% -> 100% Digital Readout */}
            <text
              x="140"
              y="188"
              textAnchor="middle"
              fill={atMax ? '#C6FF3E' : '#F2F2ED'}
              fontFamily="Archivo Black, sans-serif"
              fontSize="34"
            >
              {progress}%
            </text>
            <text
              x="140"
              y="209"
              textAnchor="middle"
              fill="rgba(242,242,237,0.55)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fontWeight="600"
              letterSpacing="2"
            >
              {rpm}K RPM
            </text>
          </svg>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-4xl uppercase tracking-[-0.03em] text-[#F2F2ED]">
            MUEEZ AHMED
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C6FF3E]">
            {atMax ? 'READY' : 'LOADING...'}
          </p>
        </div>
      </div>

      {/* Bottom slim progress hairline */}
      <div className="w-full max-w-md mx-auto h-[2px] bg-[#F2F2ED]/12 overflow-hidden">
        <div
          className="h-full bg-[#C6FF3E]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
