import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Sun, Moon, Menu, X, Play, Pause, Loader2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import { PopText } from './PopText';

const NAV_LINKS = [
  { num: '01', label: 'Hero', href: '#hero' },
  { num: '02', label: 'About', href: '#about' },
  { num: '03', label: 'Work', href: '#work' },
  { num: '04', label: 'Skills', href: '#skills' },
  { num: '05', label: 'Education', href: '#education' },
  { num: '06', label: 'Cube Lab', href: '#cube' },
  { num: '07', label: 'Beyond', href: '#beyond' },
  { num: '08', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, playClick } = useSound();
  const { isPlaying, isLoading, trackLabel, togglePlay } = useAudioPlayer();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setScrollPct(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#F2EFE9]/95 dark:bg-[#0F0F0F]/95 border-b-[3px] border-[#111111] dark:border-[#F2EFE9] transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#hero"
          onClick={playClick}
          className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 whitespace-nowrap group"
        >
          <span className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 flex items-center justify-center bg-[#FF4D00] text-[#F2EFE9] font-display text-xs border-2 border-[#111111] dark:border-[#F2EFE9] riso-shadow-sm transition-transform group-hover:-translate-y-0.5">
            MA
          </span>
          <span className="font-display text-xs sm:text-base tracking-tight uppercase text-[#111111] dark:text-[#F2EFE9] truncate">
            <PopText text="Mueez Ahmed" sound />
          </span>
        </a>

        {/* Desktop numbered nav 01-08 */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.num}
              href={item.href}
              onClick={playClick}
              className="px-2 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111] dark:text-[#F2EFE9] hover:bg-[#D4FF3F] hover:text-[#111111] border-2 border-transparent hover:border-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              <span className="font-mono text-[#FF4D00] mr-1">{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right controls: Recitation + Sound ON/OFF + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playClick();
              togglePlay();
            }}
            aria-label={isPlaying ? 'Pause Surah recitation' : 'Play Omar Bin Diaa Al-Din recitation'}
            className={`min-h-[38px] hidden sm:inline-flex items-center gap-1.5 px-2.5 border-2 border-[#111111] dark:border-[#F2EFE9] text-[11px] font-mono font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
              isPlaying
                ? 'bg-[#FF4D00] text-[#F2EFE9]'
                : 'bg-white dark:bg-[#1A1A1A] text-[#111111] dark:text-[#F2EFE9] hover:bg-[#FF4D00] hover:text-[#F2EFE9]'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span className="hidden xl:inline">
              {isLoading ? 'Loading' : isPlaying ? 'Playing' : 'Recitation'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 border-2 border-[#111111] dark:border-[#F2EFE9] text-[11px] font-mono font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
              soundEnabled
                ? 'bg-[#D4FF3F] text-[#111111]'
                : 'bg-white dark:bg-[#1A1A1A] text-[#111111] dark:text-[#F2EFE9] hover:bg-[#D4FF3F] hover:text-[#111111]'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{soundEnabled ? 'SFX On' : 'Muted'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              toggleTheme();
            }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center bg-white dark:bg-[#1A1A1A] border-2 border-[#111111] dark:border-[#F2EFE9] text-[#111111] dark:text-[#F2EFE9] hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setMenuOpen((o) => !o);
            }}
            aria-label="Toggle navigation menu"
            className="lg:hidden min-h-[38px] min-w-[38px] flex items-center justify-center bg-[#111111] dark:bg-[#D4FF3F] text-[#F2EFE9] dark:text-[#111111] border-2 border-[#111111] dark:border-[#F2EFE9] cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Brutalist scroll progress line */}
      <div className="h-[3px] w-full bg-transparent">
        <div
          className="h-full bg-[#FF4D00] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Mobile slide-down menu */}
      {menuOpen ? (
        <nav
          aria-label="Mobile sections"
          className="lg:hidden bg-[#F2EFE9] dark:bg-[#0F0F0F] border-t-2 border-[#111111] dark:border-[#F2EFE9] px-4 py-4 grid grid-cols-2 gap-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.num}
              href={item.href}
              onClick={() => {
                playClick();
                setMenuOpen(false);
              }}
              className="min-h-[44px] flex items-center gap-2 px-3 bg-white dark:bg-[#1A1A1A] border-2 border-[#111111] dark:border-[#F2EFE9] text-xs font-bold uppercase text-[#111111] dark:text-[#F2EFE9] active:bg-[#D4FF3F] active:text-[#111111]"
            >
              <span className="font-mono text-[#FF4D00]">{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              playClick();
              togglePlay();
            }}
            className={`col-span-2 min-h-[44px] flex items-center justify-center gap-2 px-3 border-2 border-[#111111] dark:border-[#F2EFE9] font-mono text-xs font-bold uppercase ${
              isPlaying
                ? 'bg-[#FF4D00] text-[#F2EFE9]'
                : 'bg-[#D4FF3F] text-[#111111]'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span className="truncate">
              {isLoading ? 'Loading Recitation...' : isPlaying ? `Pause · ${trackLabel}` : `Play · Omar Bin Diaa (${trackLabel})`}
            </span>
          </button>
        </nav>
      ) : null}
    </header>
  );
};
