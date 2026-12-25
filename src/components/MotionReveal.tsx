import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const MotionReveal: React.FC<MotionRevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

interface KineticMarqueeProps {
  items: string[];
}

export const KineticMarquee: React.FC<KineticMarqueeProps> = ({ items }) => {
  const prefersReducedMotion = useReducedMotion();
  const trackItems = [...items, ...items, ...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y border-[#0e1015] bg-[#0e1015] py-3.5 select-none"
      aria-hidden="true"
    >
      <div
        className={`flex w-max items-center gap-6 sm:gap-8 text-[11px] sm:text-xs font-medium tracking-wider text-zinc-200 ${
          prefersReducedMotion ? '' : 'animate-marquee'
        }`}
      >
        {trackItems.map((item, idx) => (
          <React.Fragment key={`${item}-${idx}`}>
            <span className="whitespace-nowrap">{item}</span>
            <span className="text-blue-400">·</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
