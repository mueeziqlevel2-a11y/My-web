import React, { useEffect, useRef, useState } from 'react';

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const MotionReveal: React.FC<MotionRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 18,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.05) {
      setVisible(true);
      return;
    }

    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: '120px 0px 120px 0px' },
    );

    observer.observe(el);
    const safety = window.setTimeout(() => setVisible(true), 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
        transition: `opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const MARQUEE_ITEMS = [
  'SUNSET DRIVE 3D',
  '10 LIVE PROJECTS',
  'FAST-NUCES SE ’26',
  'VIBE CODING USING AI',
  '3D RUBIK’S CUBE LAB',
  'MNAX STUDIOS',
  'ZUNKTOWN',
];

export const KineticMarquee: React.FC = () => {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-[#F2F2ED]/12 bg-[#C6FF3E] text-[#0A0A0A] py-3 sm:py-3.5">
      <div className="flex w-max animate-marquee gap-10 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.16em]">
        {row.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-10 whitespace-nowrap">
            <span>{item}</span>
            <span aria-hidden="true" className="opacity-45">
              •
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};
