import React from 'react';
import { useSound } from '../context/SoundContext';

interface PopTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  sound?: boolean;
}

/**
 * Splits text word-by-word so mobile wrapping never breaks words in half,
 * while making every individual letter pop out crisply on pointer hover.
 */
export const PopText: React.FC<PopTextProps> = ({
  text,
  className = '',
  charClassName = '',
  sound = false,
}) => {
  const { playHoverTick } = useSound();
  const words = text.split(' ');

  return (
    <span className={`inline ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap" aria-hidden="true">
          {Array.from(word).map((ch, cIdx) => (
            <span
              key={`${ch}-${cIdx}`}
              onPointerEnter={sound ? playHoverTick : undefined}
              className={`pop-letter inline-block ${charClassName}`}
            >
              {ch}
            </span>
          ))}
          {wIdx < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
        </span>
      ))}
    </span>
  );
};
