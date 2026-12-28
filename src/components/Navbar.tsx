import React, { useState } from 'react';
import { Volume2, VolumeX, Menu, X } from 'lucide-react';
import { useSound } from '../context/SoundContext';
import { PopText } from './PopText';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const { soundEnabled, toggleSound, playClick, playHover } = useSound();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/92 backdrop-blur-md border-b border-[#F2F2ED]/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Left: Brand */}
        <a
          href="#hero"
          onClick={playClick}
          onMouseEnter={playHover}
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap min-w-0"
        >
          <span className="h-8 w-8 rounded-full bg-[#C6FF3E] text-[#0A0A0A] font-display text-[11px] flex items-center justify-center shrink-0">
            MA
          </span>
          <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#F2F2ED] truncate">
            <PopText text="MUEEZ AHMED" variant="subtle" sound />
          </span>
        </a>

        {/* Centre: Minimal 4-item navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={playClick}
              onMouseEnter={playHover}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F2F2ED]/70 hover:text-[#C6FF3E] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Minimal SFX toggle + LET'S TALK + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Turn sound effects off' : 'Turn sound effects on'}
            className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
              soundEnabled
                ? 'border-[#F2F2ED]/25 text-[#F2F2ED] hover:border-[#C6FF3E] hover:text-[#C6FF3E]'
                : 'border-[#F2F2ED]/15 text-[#F2F2ED]/45 hover:border-[#F2F2ED]/40 hover:text-[#F2F2ED]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#C6FF3E]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>

          <a
            href="#contact"
            onClick={playClick}
            onMouseEnter={playHover}
            className="hidden sm:inline-flex min-h-[36px] items-center px-4 rounded-full border border-[#C6FF3E] text-[#C6FF3E] hover:bg-[#C6FF3E] hover:text-[#0A0A0A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
          >
            LET&apos;S TALK
          </a>

          <button
            type="button"
            onClick={() => {
              playClick();
              setMenuOpen((o) => !o);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden h-9 w-9 rounded-full border border-[#F2F2ED]/25 text-[#F2F2ED] hover:border-[#C6FF3E] hover:text-[#C6FF3E] flex items-center justify-center transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Clean mobile slide-down menu */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#0A0A0A] border-t border-[#F2F2ED]/10 px-4 py-4 flex flex-col gap-1.5"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                playClick();
                setMenuOpen(false);
              }}
              className="min-h-[44px] px-3 flex items-center font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F2F2ED]/85 hover:text-[#C6FF3E] border-b border-[#F2F2ED]/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => {
              playClick();
              setMenuOpen(false);
            }}
            className="mt-2 min-h-[44px] flex items-center justify-center rounded-full bg-[#C6FF3E] text-[#0A0A0A] font-mono text-xs font-bold uppercase tracking-[0.14em]"
          >
            LET&apos;S TALK
          </a>
        </nav>
      ) : null}
    </header>
  );
};
