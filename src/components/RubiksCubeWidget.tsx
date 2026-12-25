import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Check, Play, RotateCcw, Pause } from 'lucide-react';
import { RubiksCube3D, RubiksCube3DHandle } from './RubiksCube3D';
import { MotionReveal } from './MotionReveal';

const QUICK_MOVES = ['R', "R'", 'U', "U'", 'F', "F'", 'L', "L'"];
const SCRAMBLE_POOL = ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'", 'B', "B'", 'R2', 'U2', 'F2'];

export const RubiksCubeWidget: React.FC = () => {
  const cubeRef = useRef<RubiksCube3DHandle | null>(null);
  const [scrambleSequence, setScrambleSequence] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'cube' | 'timer'>('cube');
  const [autoRotate, setAutoRotate] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const [timerRunning, setTimerRunning] = useState(false);
  const [timeMs, setTimeMs] = useState(0);
  const [solvesHistory, setSolvesHistory] = useState<number[]>([18.42, 16.85, 15.2, 14.9]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timerRunning) {
      const startTime = Date.now() - timeMs;
      timerRef.current = setInterval(() => {
        setTimeMs(Date.now() - startTime);
      }, 10);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning]);

  const toggleTimer = () => {
    if (timerRunning) {
      setTimerRunning(false);
      if (timeMs > 0) {
        setSolvesHistory((prev) => [timeMs / 1000, ...prev].slice(0, 8));
      }
    } else {
      setTimeMs(0);
      setTimerRunning(true);
    }
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setTimeMs(0);
  };

  const handleScramble = () => {
    const seq: string[] = [];
    let lastFace = '';
    for (let i = 0; i < 14; i++) {
      const candidates = SCRAMBLE_POOL.filter((m) => m[0] !== lastFace);
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      seq.push(picked);
      lastFace = picked[0];
    }
    setScrambleSequence(seq.join(' '));
    cubeRef.current?.scramble(seq);
  };

  const handleReset = () => {
    setScrambleSequence('');
    cubeRef.current?.resetSolved();
  };

  const handleMove = (move: string) => {
    cubeRef.current?.executeMove(move);
    setScrambleSequence((prev) => (prev ? `${prev} ${move}` : move).split(' ').slice(-18).join(' '));
  };

  const formatTime = (ms: number) => {
    const totalSeconds = ms / 1000;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = (totalSeconds % 60).toFixed(2);
    return minutes > 0 ? `${minutes}:${seconds.padStart(5, '0')}` : `${seconds}s`;
  };

  return (
    <section id="cube" className="py-16 sm:py-20 md:py-28 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Intro */}
          <MotionReveal className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold text-blue-700">Interactive 3D · CFOP Method</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1015] tracking-tight text-balance">
              3D Rubik’s Cube Lab &amp; Timer
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Speedcubing trains pattern recognition and calm execution under a ticking clock. Drag to orbit in 3D, trigger real animated turns, scramble, or time your solve.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
              <span>Drag to orbit 360°</span>
              <span aria-hidden="true">·</span>
              <span>Pinch/scroll to zoom</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-[#0e1015] tabular-nums">PB &lt; 60s</span>
            </div>
          </MotionReveal>

          {/* Right High-Contrast Gallery Viewport + Obsidian Bottom Control Dock */}
          <MotionReveal delay={0.08} className="lg:col-span-8">
            <div className="bg-[#eceae4] border border-[#0e1015]/20 rounded-2xl overflow-hidden shadow-lg shadow-zinc-900/5">
              {/* Top Mode Switch Strip */}
              <div className="px-4 sm:px-5 py-3 border-b border-zinc-300/80 flex flex-wrap items-center justify-between gap-3 bg-white">
                <div className="inline-flex items-center gap-1 p-1 bg-[#f6f5f1] rounded-lg border border-zinc-200">
                  <button
                    onClick={() => setActiveTab('cube')}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'cube'
                        ? 'bg-[#0e1015] text-white'
                        : 'text-zinc-600 hover:text-[#0e1015]'
                    }`}
                  >
                    3D Cube
                  </button>
                  <button
                    onClick={() => setActiveTab('timer')}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'timer'
                        ? 'bg-[#0e1015] text-white'
                        : 'text-zinc-600 hover:text-[#0e1015]'
                    }`}
                  >
                    Stopwatch
                  </button>
                </div>

                <span className="font-mono text-[11px] text-zinc-600 truncate max-w-[200px] sm:max-w-sm">
                  {scrambleSequence || 'Solved · Ready for turns'}
                </span>
              </div>

              {activeTab === 'cube' ? (
                <div>
                  {/* Unobstructed Bright Gallery 3D Canvas */}
                  <div className="h-[290px] sm:h-[380px] lg:h-[420px] w-full bg-[#eceae4]">
                    <RubiksCube3D
                      ref={cubeRef}
                      autoRotate={autoRotate}
                      onBusyChange={setIsAnimating}
                    />
                  </div>

                  {/* High-Contrast Obsidian Bottom Control Dock */}
                  <div className="px-4 sm:px-5 py-4 bg-[#0e1015] text-white space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={handleScramble}
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${isAnimating ? 'animate-spin' : ''}`} />
                          <span>Scramble</span>
                        </button>
                        <button
                          onClick={handleReset}
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-zinc-100 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Reset Solved</span>
                        </button>
                      </div>

                      <button
                        onClick={() => setAutoRotate((v) => !v)}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-zinc-200 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{autoRotate ? 'Pause Spin' : 'Auto Spin'}</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-white/10">
                      <span className="text-[11px] text-zinc-400 mr-1">Turns:</span>
                      {QUICK_MOVES.map((m) => (
                        <button
                          key={m}
                          onClick={() => handleMove(m)}
                          className="min-w-[40px] min-h-[40px] px-2 bg-white/5 hover:bg-blue-600 border border-white/15 text-zinc-100 font-mono text-xs font-medium rounded-md transition-colors cursor-pointer"
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 sm:p-8 space-y-6 text-center min-h-[340px] sm:min-h-[400px] flex flex-col justify-center bg-[#f6f5f1]">
                  <div
                    onClick={toggleTimer}
                    className="p-8 sm:p-10 bg-white border border-zinc-200 hover:border-[#0e1015]/40 rounded-xl cursor-pointer select-none transition-colors shadow-sm"
                  >
                    <div className="font-mono text-4xl sm:text-6xl font-bold text-[#0e1015] tabular-nums tracking-tight">
                      {formatTime(timeMs)}
                    </div>
                    <div className="text-xs text-zinc-500 mt-3">
                      {timerRunning ? 'Tap anywhere to stop timer' : 'Tap to start solve timer'}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={toggleTimer}
                      className={`min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        timerRunning
                          ? 'bg-red-600 hover:bg-red-500 text-white'
                          : 'bg-[#0e1015] hover:bg-blue-700 text-white'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{timerRunning ? 'Stop' : 'Start'}</span>
                    </button>
                    <button
                      onClick={resetTimer}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-zinc-100 border border-zinc-300 text-[#0e1015] text-xs font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  </div>

                  <div className="pt-4 border-t border-zinc-200 text-xs text-zinc-600 font-mono tabular-nums break-words">
                    Recent solves: {solvesHistory.map((s) => `${s.toFixed(2)}s`).join(' · ')}
                  </div>
                </div>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
