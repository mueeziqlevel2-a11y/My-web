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
  const { playClick, playHover, playCubeTurn, playSuccess } = useSound();

  const [autoRotate, setAutoRotate] = useState(true);
  const [busy, setBusy] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [moveCount, setMoveCount] = useState(0);
  const [statusLabel, setStatusLabel] = useState('Solved · Ready');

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
      if (timerRunning) setTimerRunning(false);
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
      className="py-20 sm:py-28 bg-[#0E0E0E] text-[#F2F2ED] border-b border-[#F2F2ED]/10 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <MotionReveal className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF3E]">
              • 3D Rubik&apos;s Cube Lab
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-[-0.03em] uppercase">
              <PopText text="Drag, Scramble & Solve" variant="subtle" sound />
            </h2>
            <p className="text-sm sm:text-base text-[#F2F2ED]/65">
              I solve 3×3 speedcubes in under 60 seconds using CFOP. Drag to rotate the live Three.js cube, scramble it, time yourself, or watch it reverse-solve.
            </p>
          </MotionReveal>

          {/* Minimal Timer Readout */}
          <div className="flex flex-wrap items-center gap-3 p-4 bg-[#111111] border border-[#F2F2ED]/15">
            <div className="pr-3 border-r border-[#F2F2ED]/15">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF3E]">
                CFOP Timer
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#F2F2ED]">
                {formatTimer(elapsedMs)}
              </div>
            </div>

            <button
              type="button"
              onClick={toggleTimer}
              onMouseEnter={playHover}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap ${
                timerRunning
                  ? 'bg-[#F2F2ED] text-[#0A0A0A]'
                  : 'bg-[#C6FF3E] text-[#0A0A0A] hover:bg-[#F2F2ED]'
              }`}
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Timer className="w-3.5 h-3.5" />}
              <span>{timerRunning ? 'Stop' : 'Start'}</span>
            </button>

            <button
              type="button"
              onClick={resetTimer}
              aria-label="Reset timer"
              className="min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center border border-[#F2F2ED]/20 hover:border-[#C6FF3E] hover:text-[#C6FF3E] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cube Viewport + Control Dock */}
        <MotionReveal delay={0.06} className="border border-[#F2F2ED]/15 overflow-hidden bg-[#111111]">
          <RubiksCube3D ref={cubeRef} autoRotate={autoRotate} onBusyChange={handleBusyChange} />

          <div className="border-t border-[#F2F2ED]/12 bg-[#0A0A0A] p-4 sm:p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleScramble}
                  onMouseEnter={playHover}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-4 rounded-full bg-[#C6FF3E] hover:bg-[#F2F2ED] disabled:opacity-50 text-[#0A0A0A] font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Scramble</span>
                </button>

                <button
                  type="button"
                  disabled={busy || history.length === 0}
                  onClick={handleSolve}
                  onMouseEnter={playHover}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-4 rounded-full border border-[#C6FF3E] text-[#C6FF3E] hover:bg-[#C6FF3E] hover:text-[#0A0A0A] disabled:opacity-40 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Solve</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-4 rounded-full border border-[#F2F2ED]/20 hover:border-[#F2F2ED] text-[#F2F2ED]/80 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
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
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 rounded-full border font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                    autoRotate
                      ? 'bg-[#F2F2ED] text-[#0A0A0A] border-[#F2F2ED]'
                      : 'bg-transparent text-[#F2F2ED]/75 border-[#F2F2ED]/20'
                  }`}
                >
                  {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>Orbit</span>
                </button>
              </div>

              <div className="font-mono text-xs text-[#F2F2ED]/65 flex items-center gap-4 tabular-nums">
                <span>
                  Status: <strong className="text-[#C6FF3E]">{statusLabel}</strong>
                </span>
                <span>
                  Moves: <strong className="text-[#F2F2ED]">{moveCount}</strong>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#F2F2ED]/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2F2ED]/45 mr-2">
                Turns:
              </span>
              {SLICE_MOVES.map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={busy}
                  onClick={() => handleMove(m)}
                  className="min-h-[34px] min-w-[38px] px-2 bg-[#111111] hover:bg-[#C6FF3E] hover:text-[#0A0A0A] disabled:opacity-40 text-[#F2F2ED] border border-[#F2F2ED]/18 font-mono text-xs font-bold transition-colors cursor-pointer"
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
