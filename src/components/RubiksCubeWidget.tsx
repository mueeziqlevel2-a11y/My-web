import React, { useEffect, useRef, useState } from 'react';
import { Shuffle, Wand2, Timer, RotateCcw, Play, Pause } from 'lucide-react';
import { RubiksCube3D, RubiksCube3DHandle } from './RubiksCube3D';
import { MotionReveal } from './MotionReveal';
import { PopText } from './PopText';
import { useSound } from '../context/SoundContext';

const SLICE_MOVES = ['R', "R'", 'U', "U'", 'F', "F'", 'L', "L'", 'D', 'B'] as const;
const SCRAMBLE_POOL = ['R', "R'", 'U', "U'", 'F', "F'", 'L', "L'", 'D', "D'", 'B', "B'"] as const;

function invertMove(move: string): string {
  if (move.endsWith("'")) return move.slice(0, -1);
  if (move.endsWith('2')) return move;
  return `${move}'`;
}

function formatTimer(ms: number): string {
  const mins = Math.floor(ms / 60000);
  const secs = Math.floor((ms % 60000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

export const RubiksCubeWidget: React.FC = () => {
  const cubeRef = useRef<RubiksCube3DHandle | null>(null);
  const { playClick, playCubeTurn, playSuccess } = useSound();

  const [autoRotate, setAutoRotate] = useState(true);
  const [busy, setBusy] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [moveCount, setMoveCount] = useState(0);
  const [statusLabel, setStatusLabel] = useState('Solved · Ready');

  // Speedcubing Timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const timerStartRef = useRef(0);
  const baseElapsedRef = useRef(0);
  const solvingFlagRef = useRef(false);

  useEffect(() => {
    if (!timerRunning) return;
    timerStartRef.current = performance.now();
    const id = window.setInterval(() => {
      setElapsedMs(baseElapsedRef.current + (performance.now() - timerStartRef.current));
    }, 33);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const handleBusyChange = (nextBusy: boolean) => {
    setBusy(nextBusy);
    if (!nextBusy && solvingFlagRef.current) {
      solvingFlagRef.current = false;
      setHistory([]);
      setStatusLabel('Solved!');
      if (timerRunning) {
        setTimerRunning(false);
      }
      playSuccess();
    }
  };

  const handleMove = (move: string) => {
    if (busy) return;
    playCubeTurn();
    cubeRef.current?.executeMove(move);
    setHistory((prev) => [...prev, move]);
    setMoveCount((c) => c + 1);
    setStatusLabel(`Turned ${move}`);
  };

  const handleScramble = () => {
    if (busy) return;
    playClick();
    const moves: string[] = [];
    let lastAxis = '';
    for (let i = 0; i < 12; i++) {
      let candidate: string;
      do {
        candidate = SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)];
      } while (candidate[0] === lastAxis);
      lastAxis = candidate[0];
      moves.push(candidate);
    }
    setAutoRotate(false);
    setHistory((prev) => [...prev, ...moves]);
    setMoveCount((c) => c + moves.length);
    setStatusLabel(`Scrambled (${moves.length} moves)`);
    cubeRef.current?.scramble(moves);
  };

  const handleSolve = () => {
    if (busy || history.length === 0) return;
    playClick();
    const inverse = [...history].reverse().map(invertMove);
    solvingFlagRef.current = true;
    setStatusLabel(`Solving (${inverse.length} steps)...`);
    cubeRef.current?.solveMoves(inverse);
  };

  const handleReset = () => {
    playClick();
    solvingFlagRef.current = false;
    cubeRef.current?.resetSolved();
    setHistory([]);
    setMoveCount(0);
    setStatusLabel('Solved · Ready');
  };

  const toggleTimer = () => {
    playClick();
    if (timerRunning) {
      baseElapsedRef.current = elapsedMs;
      setTimerRunning(false);
    } else {
      timerStartRef.current = performance.now();
      setTimerRunning(true);
    }
  };

  const resetTimer = () => {
    playClick();
    setTimerRunning(false);
    baseElapsedRef.current = 0;
    setElapsedMs(0);
  };

  return (
    <section
      id="cube"
      className="py-16 sm:py-24 bg-[#111111] dark:bg-[#0B0B0B] text-[#F2EFE9] border-b-[3px] border-[#111111] dark:border-[#F2EFE9]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <MotionReveal className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
              <span className="px-2 py-0.5 bg-[#FF4D00] text-[#F2EFE9] border-2 border-[#F2EFE9]">
                06
              </span>
              <span className="text-[#D4FF3F]">3D Rubik&apos;s Cube Lab</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-[-0.03em] uppercase">
              <PopText text="Drag, Scramble & Solve" sound charClassName="pop-letter-dark" />
            </h2>
            <p className="text-sm sm:text-base text-[#F2EFE9]/75">
              I solve 3×3 speedcubes in under 60 seconds using CFOP. Drag to orbit the live Three.js cube, scramble it, time yourself, or watch it reverse-solve step by step.
            </p>
          </MotionReveal>

          {/* Timer Readout */}
          <div className="flex flex-wrap items-center gap-3 p-4 bg-[#1A1A1A] border-[3px] border-[#F2EFE9] riso-shadow-orange">
            <div className="pr-3 border-r-2 border-[#F2EFE9]/20">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4FF3F]">
                CFOP Timer
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#F2EFE9]">
                {formatTimer(elapsedMs)}
              </div>
            </div>

            <button
              type="button"
              onClick={toggleTimer}
              className={`min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 border-2 border-[#F2EFE9] font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap ${
                timerRunning
                  ? 'bg-[#FF4D00] text-[#F2EFE9]'
                  : 'bg-[#D4FF3F] text-[#111111] hover:bg-[#FF4D00] hover:text-[#F2EFE9]'
              }`}
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Timer className="w-3.5 h-3.5" />}
              <span>{timerRunning ? 'Stop' : 'Start Timer'}</span>
            </button>

            <button
              type="button"
              onClick={resetTimer}
              aria-label="Reset timer"
              className="min-h-[42px] min-w-[42px] flex items-center justify-center border-2 border-[#F2EFE9]/40 hover:border-[#D4FF3F] hover:text-[#D4FF3F] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cube Viewport + Unified Control Dock */}
        <MotionReveal delay={0.08} className="border-[4px] border-[#F2EFE9] riso-shadow-lime overflow-hidden bg-[#1A1A1A]">
          <RubiksCube3D
            ref={cubeRef}
            autoRotate={autoRotate}
            onBusyChange={handleBusyChange}
          />

          {/* Compact Bottom Control Dock */}
          <div className="border-t-[3px] border-[#F2EFE9] bg-[#161616] p-4 sm:p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleScramble}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4FF3F] hover:bg-[#FF4D00] disabled:opacity-50 text-[#111111] hover:text-[#F2EFE9] border-2 border-[#111111] font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Scramble</span>
                </button>

                <button
                  type="button"
                  disabled={busy || history.length === 0}
                  onClick={handleSolve}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF4D00] hover:bg-[#D4FF3F] disabled:opacity-40 text-[#F2EFE9] hover:text-[#111111] border-2 border-[#F2EFE9] font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Solve</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 bg-transparent hover:bg-white/10 text-[#F2EFE9] border-2 border-[#F2EFE9]/40 font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setAutoRotate((r) => !r);
                  }}
                  className={`min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 border-2 font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                    autoRotate
                      ? 'bg-white text-[#111111] border-[#F2EFE9]'
                      : 'bg-transparent text-[#F2EFE9] border-[#F2EFE9]/40'
                  }`}
                >
                  {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>Auto-Orbit</span>
                </button>
              </div>

              <div className="font-mono text-xs text-[#F2EFE9]/80 flex items-center gap-4 tabular-nums">
                <span>
                  Status: <strong className="text-[#D4FF3F]">{statusLabel}</strong>
                </span>
                <span>
                  Moves: <strong className="text-[#FF4D00]">{moveCount}</strong>
                </span>
              </div>
            </div>

            {/* Slice Notation Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F2EFE9]/15">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2EFE9]/55 mr-2">
                Manual Turns:
              </span>
              {SLICE_MOVES.map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={busy}
                  onClick={() => handleMove(m)}
                  className="min-h-[36px] min-w-[40px] px-2.5 bg-[#0F0F0F] hover:bg-[#D4FF3F] hover:text-[#111111] disabled:opacity-40 text-[#F2EFE9] border border-[#F2EFE9]/35 font-mono text-xs font-bold transition-colors cursor-pointer"
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
