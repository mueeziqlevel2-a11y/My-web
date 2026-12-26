import React, { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Play,
  Pause,
  Upload,
  Headphones,
  SkipBack,
  SkipForward,
  Loader2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { PopText } from './PopText';
import { useSound } from '../context/SoundContext';
import {
  useAudioPlayer,
  OMAR_BIN_DIA_INFO,
  OMAR_BIN_DIA_TRACKS,
} from '../context/AudioPlayerContext';

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const HobbiesInterests: React.FC = () => {
  const { playClick, playPop } = useSound();
  const {
    isPlaying,
    isLoading,
    trackLabel,
    activeTrackIndex,
    isLocalFile,
    hasAudioError,
    errorMessage,
    currentTime,
    duration,
    togglePlay,
    selectTrack,
    nextTrack,
    prevTrack,
    seekTo,
    loadLocalFile,
  } = useAudioPlayer();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [runs, setRuns] = useState(184);
  const [wickets, setWickets] = useState(4);
  const [overs, setOvers] = useState(18.2);
  const [lastBall, setLastBall] = useState('Ready');

  const bowlBall = () => {
    playClick();
    const outcomes = ['0', '1', '2', '4', '6', 'W'] as const;
    const result = outcomes[Math.floor(Math.random() * outcomes.length)];
    if (result === 'W') {
      setWickets((w) => Math.min(10, w + 1));
      setLastBall('Wicket!');
    } else {
      const r = Number(result);
      setRuns((prev) => prev + r);
      setLastBall(r === 0 ? 'Dot Ball' : `${r} Run${r === 1 ? '' : 's'}`);
    }
    setOvers((prev) => {
      const whole = Math.floor(prev);
      const balls = Math.round((prev - whole) * 10);
      return balls >= 5 ? whole + 1 : Number((whole + (balls + 1) / 10).toFixed(1));
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      loadLocalFile(file);
    }
    e.target.value = '';
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const interests = [
    {
      num: '01',
      label: 'Media & Video Channels',
      title: 'MNAX Studios & ZunkTown',
      body: 'Video editing, pacing, and creative digital media across @mnaxstudios (YouTube & Instagram) and ZunkTown on YouTube.',
      accent: 'lime' as const,
      footer: (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs font-bold uppercase">
          <a
            href={PERSONAL_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="inline-flex items-center gap-1 underline decoration-2 underline-offset-4 hover:text-[#FF4D00]"
          >
            <span>@mnaxstudios</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={PERSONAL_INFO.zunkTownUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="inline-flex items-center gap-1 underline decoration-2 underline-offset-4 hover:text-[#FF4D00]"
          >
            <span>@ZunkTown</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={PERSONAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="inline-flex items-center gap-1 underline decoration-2 underline-offset-4 hover:text-[#FF4D00]"
          >
            <span>Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      ),
    },
    {
      num: '02',
      label: 'Sport · Top Scorer',
      title: 'Cricket',
      body: 'Left-hand batsman and pace bowler. Awarded Top Scorer in the inter-school cricket tournament.',
      accent: 'white' as const,
      footer: (
        <div className="flex items-center justify-between gap-3">
          <div className="font-mono text-xs font-bold tabular-nums">
            <span>
              {runs}/{wickets} ({overs.toFixed(1)})
            </span>
            <span className="ml-2 text-[#FF4D00]">{lastBall}</span>
          </div>
          <button
            type="button"
            onClick={bowlBall}
            className="min-h-[38px] px-3.5 py-1.5 bg-[#111111] dark:bg-[#D4FF3F] hover:bg-[#FF4D00] dark:hover:bg-[#FF4D00] text-[#F2EFE9] dark:text-[#111111] dark:hover:text-[#F2EFE9] font-mono text-[11px] font-bold uppercase border-2 border-[#111111] dark:border-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
          >
            Bowl Ball
          </button>
        </div>
      ),
    },
    {
      num: '03',
      label: 'Logic · Under 60 Seconds',
      title: "Rubik's Cube (CFOP)",
      body: "Consistently solving 3×3 Rubik's cubes in under 60 seconds using CFOP algorithms and sharp pattern recall.",
      accent: 'orange' as const,
      footer: (
        <a
          href="#cube"
          onClick={playClick}
          className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase underline decoration-2 underline-offset-4 hover:text-[#D4FF3F]"
        >
          <span>Launch 3D Cube Lab</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      ),
    },
    {
      num: '04',
      label: 'Fitness · Reflexes',
      title: 'Badminton',
      body: 'Fast-paced singles and doubles matches to stay agile, focused, and refreshed away from the screen.',
      accent: 'white' as const,
      footer: (
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] opacity-70">
          Campus &amp; Evening Games
        </span>
      ),
    },
    {
      num: '05',
      label: 'Fiction & Mystery',
      title: 'Reading Novels',
      body: 'Diving into sci-fi and mystery novels that sharpen imagination, world-building, and narrative thinking.',
      accent: 'white' as const,
      footer: (
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] opacity-70">
          Sci-Fi · Mystery
        </span>
      ),
    },
    {
      num: '06',
      label: 'Live Quran Recitation',
      title: OMAR_BIN_DIA_INFO.reciter,
      body: 'Direct streaming recitations for calm focus during study and late-night builds. Pick a Surah below or load your own MP3.',
      accent: 'ink' as const,
      footer: (
        <div className="space-y-3">
          {/* Surah quick selector */}
          <div className="grid grid-cols-2 gap-1.5">
            {OMAR_BIN_DIA_TRACKS.map((track, idx) => {
              const selected = !isLocalFile && activeTrackIndex === idx;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    selectTrack(idx, true);
                  }}
                  className={`px-2 py-1.5 text-left border font-mono text-[10px] font-bold uppercase tracking-[0.04em] transition-colors cursor-pointer truncate ${
                    selected
                      ? 'bg-[#D4FF3F] text-[#111111] border-[#D4FF3F]'
                      : 'bg-white/5 text-[#F2EFE9]/85 border-white/20 hover:border-[#D4FF3F]'
                  }`}
                >
                  {track.title.replace('Surah ', '')}
                </button>
              );
            })}
          </div>

          {/* Scrub bar */}
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={1}
              value={duration ? currentTime : 0}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Recitation playback position"
              className="w-full h-1.5 accent-[#D4FF3F] cursor-pointer bg-white/20"
            />
            <div className="flex items-center justify-between font-mono text-[10px] text-[#F2EFE9]/70 tabular-nums">
              <span className="inline-flex items-center gap-1 truncate max-w-[65%]">
                <Headphones className="w-3 h-3 text-[#D4FF3F] shrink-0" />
                <span className="truncate">{trackLabel}</span>
              </span>
              <span>
                {formatClock(currentTime)} /{' '}
                {duration > 0
                  ? formatClock(duration)
                  : isLocalFile
                    ? '--:--'
                    : OMAR_BIN_DIA_TRACKS[activeTrackIndex].durationHint}
              </span>
            </div>
            {/* Visual progress bar indicator fallback */}
            <div className="sr-only">{Math.round(progressPct)}%</div>
          </div>

          {/* Transport buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                playClick();
                prevTrack();
              }}
              aria-label="Previous Surah"
              className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center bg-transparent hover:bg-white/10 text-[#F2EFE9] border-2 border-[#F2EFE9]/40 transition-colors cursor-pointer"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                togglePlay();
              }}
              className="min-h-[36px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#D4FF3F] hover:bg-[#FF4D00] text-[#111111] hover:text-[#F2EFE9] font-mono text-[11px] font-bold uppercase border-2 border-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              <span>{isLoading ? 'Loading' : isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                nextTrack();
              }}
              aria-label="Next Surah"
              className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center bg-transparent hover:bg-white/10 text-[#F2EFE9] border-2 border-[#F2EFE9]/40 transition-colors cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                fileInputRef.current?.click();
              }}
              aria-label="Load custom MP3 file"
              className="min-h-[36px] inline-flex items-center gap-1 px-2.5 bg-transparent hover:bg-white/10 text-[#F2EFE9] font-mono text-[10px] font-bold uppercase border-2 border-[#F2EFE9]/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3 h-3" />
              <span>MP3</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Load Surah recitation MP3"
            />
          </div>

          {hasAudioError ? (
            <div className="font-mono text-[10px] leading-snug text-[#FF4D00]">
              {errorMessage || 'Stream unavailable — try another Surah or load a local MP3.'}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] font-bold uppercase pt-0.5">
            <a
              href={OMAR_BIN_DIA_INFO.archiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="inline-flex items-center gap-1 text-[#D4FF3F] hover:underline underline-offset-4"
            >
              <span>Full Archive (54 Surahs)</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <span aria-hidden="true" className="opacity-40">·</span>
            <a
              href={OMAR_BIN_DIA_INFO.way2QuranUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="inline-flex items-center gap-1 text-[#D4FF3F] hover:underline underline-offset-4"
            >
              <span>Way2Quran</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="beyond"
      className="py-16 sm:py-24 bg-[#F2EFE9] dark:bg-[#0F0F0F] border-b-[3px] border-[#111111] dark:border-[#F2EFE9] transition-colors"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <MotionReveal className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="px-2 py-0.5 bg-[#D4FF3F] text-[#111111] border-2 border-[#111111]">
              07
            </span>
            <span className="text-[#FF4D00]">Beyond Code</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-[-0.03em] uppercase text-[#111111] dark:text-[#F2EFE9]">
            <PopText text="Life Outside the Editor" sound />
          </h2>
          <p className="text-sm sm:text-base text-[#111111]/75 dark:text-[#F2EFE9]/75">
            Cricket, sub-60s speedcubing, badminton, sci-fi &amp; mystery novels, live Quran recitation by Omar Bin Diaa Al-Din, plus video creation for MNAX Studios and ZunkTown.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((item, idx) => (
            <MotionReveal key={item.num} delay={idx * 0.04} className="h-full">
              <div
                onMouseEnter={playPop}
                className={`h-full p-5 sm:p-6 border-[3px] border-[#111111] dark:border-[#F2EFE9] riso-shadow flex flex-col justify-between gap-6 transition-transform duration-150 hover:-translate-y-1 ${
                  item.accent === 'lime'
                    ? 'bg-[#D4FF3F] text-[#111111]'
                    : item.accent === 'orange'
                      ? 'bg-[#FF4D00] text-[#F2EFE9]'
                      : item.accent === 'ink'
                        ? 'bg-[#111111] text-[#F2EFE9]'
                        : 'bg-white dark:bg-[#161616] text-[#111111] dark:text-[#F2EFE9]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-[0.14em] opacity-80">
                    <span>{item.label}</span>
                    <span>{item.num}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl uppercase leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed opacity-90">{item.body}</p>
                </div>

                <div className="pt-4 border-t-2 border-current/20">{item.footer}</div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
