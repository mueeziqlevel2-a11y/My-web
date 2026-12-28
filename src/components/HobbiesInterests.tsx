import React, { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Play,
  Pause,
  Upload,
  SkipBack,
  SkipForward,
  Loader2,
  Volume2,
  VolumeX,
  AlertCircle,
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
  const { playClick, playHover } = useSound();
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
    volume,
    isMuted,
    togglePlay,
    selectTrack,
    nextTrack,
    prevTrack,
    seekTo,
    setVolume,
    toggleMute,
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
    if (file) loadLocalFile(file);
    e.target.value = '';
  };

  return (
    <section
      id="beyond"
      className="py-20 sm:py-28 bg-[#0A0A0A] text-[#F2F2ED] border-b border-[#F2F2ED]/10 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-12">
        <MotionReveal className="space-y-3 max-w-2xl">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF3E]">
            • Beyond Code
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-[-0.03em] uppercase text-[#F2F2ED]">
            <PopText text="Life Outside the Editor" variant="subtle" sound />
          </h2>
          <p className="text-sm sm:text-base text-[#F2F2ED]/65">
            Cricket, sub-60s speedcubing, badminton, reading, MNAX Studios, ZunkTown on YouTube, and Quran recitation by Omar Bin Diaa Al-Din.
          </p>
        </MotionReveal>

        {/* Dedicated Quran Recitation Player Card — verified direct Archive.org MP3 stream */}
        <MotionReveal>
          <div className="bg-[#111111] border border-[#C6FF3E]/40 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#C6FF3E]">
                  Quran Recitation · Direct Stream
                </div>
                <h3 className="font-display text-xl sm:text-2xl uppercase text-[#F2F2ED] truncate">
                  Now Playing: {trackLabel} — {OMAR_BIN_DIA_INFO.reciter}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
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
                      className={`px-3 py-1.5 rounded-full border font-mono text-[10px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-[#C6FF3E] text-[#0A0A0A] border-[#C6FF3E]'
                          : 'bg-transparent text-[#F2F2ED]/70 border-[#F2F2ED]/18 hover:border-[#C6FF3E] hover:text-[#C6FF3E]'
                      }`}
                    >
                      {track.title.replace('Surah ', '')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={1}
                value={duration ? currentTime : 0}
                onChange={(e) => seekTo(Number(e.target.value))}
                aria-label="Recitation progress bar"
                className="w-full lime-slider cursor-pointer"
              />
              <div className="flex items-center justify-between font-mono text-[11px] text-[#F2F2ED]/55 tabular-nums">
                <span>{formatClock(currentTime)}</span>
                <span>
                  {duration > 0
                    ? formatClock(duration)
                    : isLocalFile
                      ? '--:--'
                      : OMAR_BIN_DIA_TRACKS[activeTrackIndex].durationHint}
                </span>
              </div>
            </div>

            {/* Transport + Volume controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    prevTrack();
                  }}
                  aria-label="Previous Surah"
                  className="h-10 w-10 rounded-full border border-[#F2F2ED]/20 hover:border-[#C6FF3E] hover:text-[#C6FF3E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    togglePlay();
                  }}
                  onMouseEnter={playHover}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-[#C6FF3E] hover:bg-[#F2F2ED] text-[#0A0A0A] font-mono text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                  <span>{isLoading ? 'Loading...' : isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    nextTrack();
                  }}
                  aria-label="Next Surah"
                  className="h-10 w-10 rounded-full border border-[#F2F2ED]/20 hover:border-[#C6FF3E] hover:text-[#C6FF3E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Volume Control + Custom MP3 */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      toggleMute();
                    }}
                    aria-label={isMuted ? 'Unmute recitation' : 'Mute recitation'}
                    className="h-9 w-9 rounded-full border border-[#F2F2ED]/20 hover:border-[#C6FF3E] hover:text-[#C6FF3E] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#C6FF3E]" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Recitation volume"
                    className="w-24 lime-slider cursor-pointer"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    fileInputRef.current?.click();
                  }}
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 rounded-full border border-[#F2F2ED]/20 hover:border-[#C6FF3E] hover:text-[#C6FF3E] font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Load MP3</span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Load custom Surah MP3"
                />
              </div>
            </div>

            {hasAudioError ? (
              <div className="flex items-start gap-2.5 p-3 bg-[#0A0A0A] border border-[#C6FF3E]/50 font-mono text-xs text-[#F2F2ED]/85">
                <AlertCircle className="w-4 h-4 text-[#C6FF3E] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div>{errorMessage}</div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={OMAR_BIN_DIA_INFO.archiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C6FF3E] underline underline-offset-4"
                    >
                      Open on Internet Archive
                    </a>
                    <a
                      href={OMAR_BIN_DIA_INFO.way2QuranUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C6FF3E] underline underline-offset-4"
                    >
                      Open on Way2Quran
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F2F2ED]/45">
                <a
                  href={OMAR_BIN_DIA_INFO.archiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C6FF3E] transition-colors"
                >
                  <span>Full Archive (54 Surahs)</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={OMAR_BIN_DIA_INFO.way2QuranUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C6FF3E] transition-colors"
                >
                  <span>Way2Quran Fallback</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        </MotionReveal>

        {/* Interests Grid (including ZunkTown on YouTube + WATCH button) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* ZunkTown on YouTube */}
          <MotionReveal delay={0.02} className="h-full">
            <div
              onMouseEnter={playHover}
              className="h-full p-6 bg-[#C6FF3E] text-[#0A0A0A] flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-75">
                  <span>YouTube Channel</span>
                  <span>01</span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight">
                  ZunkTown on YouTube
                </h3>
                <p className="text-sm leading-relaxed opacity-85">
                  Check out ZunkTown (@ZunkTown) on YouTube for fresh video drops and creative uploads.
                </p>
              </div>
              <div className="pt-4 border-t border-[#0A0A0A]/20">
                <a
                  href={PERSONAL_INFO.zunkTownUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#0A0A0A] hover:bg-[#1A1A1A] text-[#C6FF3E] font-mono text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>WATCH</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </MotionReveal>

          {/* MNAX Studios */}
          <MotionReveal delay={0.04} className="h-full">
            <div
              onMouseEnter={playHover}
              className="h-full p-6 bg-[#111111] border border-[#F2F2ED]/12 hover:border-[#C6FF3E]/60 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF3E]">
                  <span>Media &amp; Editing</span>
                  <span>02</span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight text-[#F2F2ED]">
                  MNAX Studios
                </h3>
                <p className="text-sm leading-relaxed text-[#F2F2ED]/70">
                  Video editing, pacing, and creative digital media produced under @mnaxstudios across YouTube and Instagram.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F2ED]/12 flex flex-wrap gap-4 font-mono text-xs font-bold uppercase">
                <a
                  href={PERSONAL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-1 text-[#C6FF3E] hover:underline underline-offset-4"
                >
                  <span>YouTube</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-1 text-[#F2F2ED]/80 hover:text-[#C6FF3E]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </MotionReveal>

          {/* Cricket */}
          <MotionReveal delay={0.06} className="h-full">
            <div
              onMouseEnter={playHover}
              className="h-full p-6 bg-[#111111] border border-[#F2F2ED]/12 hover:border-[#C6FF3E]/60 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF3E]">
                  <span>Sport · Top Scorer</span>
                  <span>03</span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight text-[#F2F2ED]">
                  Cricket
                </h3>
                <p className="text-sm leading-relaxed text-[#F2F2ED]/70">
                  Left-hand batsman and pace bowler. Awarded Top Scorer in the inter-school cricket tournament.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F2ED]/12 flex items-center justify-between gap-3">
                <div className="font-mono text-xs font-bold tabular-nums">
                  <span>
                    {runs}/{wickets} ({overs.toFixed(1)})
                  </span>
                  <span className="ml-2 text-[#C6FF3E]">{lastBall}</span>
                </div>
                <button
                  type="button"
                  onClick={bowlBall}
                  className="min-h-[36px] px-4 rounded-full bg-[#F2F2ED] hover:bg-[#C6FF3E] text-[#0A0A0A] font-mono text-[10px] font-bold uppercase cursor-pointer transition-colors"
                >
                  Bowl
                </button>
              </div>
            </div>
          </MotionReveal>

          {/* Speedcubing */}
          <MotionReveal delay={0.08} className="h-full">
            <div
              onMouseEnter={playHover}
              className="h-full p-6 bg-[#111111] border border-[#F2F2ED]/12 hover:border-[#C6FF3E]/60 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF3E]">
                  <span>Under 60 Seconds</span>
                  <span>04</span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight text-[#F2F2ED]">
                  Speedcubing (CFOP)
                </h3>
                <p className="text-sm leading-relaxed text-[#F2F2ED]/70">
                  Solving 3×3 Rubik&apos;s cubes consistently in under 60 seconds using CFOP algorithms and sharp pattern recall.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F2ED]/12">
                <a
                  href="#cube"
                  onClick={playClick}
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase text-[#C6FF3E] hover:underline underline-offset-4"
                >
                  <span>Open 3D Cube Lab</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </MotionReveal>

          {/* Badminton */}
          <MotionReveal delay={0.1} className="h-full">
            <div
              onMouseEnter={playHover}
              className="h-full p-6 bg-[#111111] border border-[#F2F2ED]/12 hover:border-[#C6FF3E]/60 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF3E]">
                  <span>Fitness · Reflexes</span>
                  <span>05</span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight text-[#F2F2ED]">
                  Badminton
                </h3>
                <p className="text-sm leading-relaxed text-[#F2F2ED]/70">
                  Fast-paced singles and doubles matches to stay agile, focused, and refreshed away from the screen.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F2ED]/12 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2F2ED]/45">
                Campus &amp; Evening Games
              </div>
            </div>
          </MotionReveal>

          {/* Reading */}
          <MotionReveal delay={0.12} className="h-full">
            <div
              onMouseEnter={playHover}
              className="h-full p-6 bg-[#111111] border border-[#F2F2ED]/12 hover:border-[#C6FF3E]/60 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF3E]">
                  <span>Fiction &amp; Mystery</span>
                  <span>06</span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight text-[#F2F2ED]">
                  Reading Novels
                </h3>
                <p className="text-sm leading-relaxed text-[#F2F2ED]/70">
                  Diving into sci-fi and mystery novels that sharpen imagination, world-building, and narrative thinking.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F2F2ED]/12 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2F2ED]/45">
                Sci-Fi · Mystery
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
