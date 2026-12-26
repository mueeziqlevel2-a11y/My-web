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

    // Only animate elements that start below the current viewport fold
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

    // Safety guarantee: never leave any section permanently invisible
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
  '11 LIVE PROJECTS',
  'SUNSET DRIVE MNA',
  'FAST-NUCES SE ’26',
  'VIBE CODING USING AI',
  '3D RUBIK’S CUBE LAB',
  'MNAX STUDIOS & ZUNKTOWN',
  'RAWALPINDI & ISLAMABAD',
];

export const KineticMarquee: React.FC = () => {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative overflow-hidden border-y-[3px] border-[#111111] dark:border-[#F2EFE9] bg-[#D4FF3F] text-[#111111] py-3.5 sm:py-4">
      <div className="flex w-max animate-marquee gap-8 font-display text-sm sm:text-base md:text-lg uppercase tracking-[0.06em]">
        {row.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span aria-hidden="true" className="text-[#FF4D00] font-black">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};
