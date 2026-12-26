import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const xrayTarget = target?.closest('[data-cursor="xray"]');
      const interactiveTarget = target?.closest('a, button, [role="button"], [data-cursor="card"]');

      if (xrayTarget) {
        setActive(true);
        setLabel('X-RAY');
      } else if (interactiveTarget) {
        setActive(true);
        setLabel('');
      } else {
        setActive(false);
        setLabel('');
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border-2 transition-[width,height,background-color,border-color] duration-150 ${
          label
            ? 'h-16 w-16 bg-[#D4FF3F] border-[#111111] text-[#111111]'
            : active
              ? 'h-11 w-11 bg-[#FF4D00]/20 border-[#FF4D00]'
              : 'h-7 w-7 bg-transparent border-[#111111] dark:border-[#D4FF3F]'
        }`}
      >
        {label ? (
          <span className="font-mono text-[9px] font-bold tracking-[0.14em]">{label}</span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 rounded-full bg-[#FF4D00] transition-opacity duration-150 ${
          label ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </>
  );
};
