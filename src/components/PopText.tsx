import React, { useEffect, useRef, useState } from 'react';
import { useSound } from '../context/SoundContext';

interface PopTextProps {
  text: string;
  variant?: 'hero' | 'subtle';
  className?: string;
  sound?: boolean;
}

/**
 * Interactive per-letter pop-out text:
 * - On desktop: pops smoothly under the pointer with soft click SFX
 * - On mobile: tapping any letter triggers the same spring pop + SFX
 * Words are wrapped individually so mobile text never breaks mid-word.
 */
export const PopText: React.FC<PopTextProps> = ({
  text,
  variant = 'subtle',
  className = '',
  sound = true,
}) => {
  const { playLetterPop } = useSound();
  const [poppedKey, setPoppedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerTapPop = (key: string) => {
    if (sound) playLetterPop();
    setPoppedKey(key);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setPoppedKey(null);
    }, 320);
  };

  const words = text.split(' ');
  const variantClass = variant === 'hero' ? 'pop-letter-hero' : 'pop-letter-subtle';

  return (
    <span className={`inline ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          className="inline-block whitespace-nowrap"
          aria-hidden="true"
        >
          {Array.from(word).map((ch, cIdx) => {
            const key = `${wIdx}-${cIdx}`;
            const rot = (wIdx + cIdx) % 2 === 0 ? '-4deg' : '4deg';
            const isPopped = poppedKey === key;
            return (
              <span
                key={key}
                style={{ ['--pop-rot' as string]: rot }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && sound) playLetterPop();
                }}
                onPointerDown={(e) => {
                  if (e.pointerType !== 'mouse') {
                    triggerTapPop(key);
                  }
                }}
                className={`pop-letter ${variantClass} ${isPopped ? 'is-popped' : ''}`}
              >
                {ch}
              </span>
            );
          })}
          {wIdx < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
        </span>
      ))}
    </span>
  );
};
