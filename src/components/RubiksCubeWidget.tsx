import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Check, Play, RotateCcw } from 'lucide-react';

const FACE_COLORS: Record<string, string> = {
  U: 'bg-white border-zinc-300',
  D: 'bg-amber-300 border-amber-400',
  F: 'bg-emerald-500 border-emerald-600',
  B: 'bg-blue-600 border-blue-700',
  L: 'bg-orange-500 border-orange-600',
  R: 'bg-red-600 border-red-700',
};

type CubeState = {
  U: string[];
  D: string[];
  F: string[];
  B: string[];
  L: string[];
  R: string[];
};

const SOLVED_CUBE: CubeState = {
  U: Array(9).fill('U'),
  D: Array(9).fill('D'),
  F: Array(9).fill('F'),
  B: Array(9).fill('B'),
  L: Array(9).fill('L'),
  R: Array(9).fill('R'),
};

export const RubiksCubeWidget: React.FC = () => {
  const [cube, setCube] = useState<CubeState>(JSON.parse(JSON.stringify(SOLVED_CUBE)));
  const [scrambleSequence, setScrambleSequence] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'visual' | 'timer'>('visual');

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

  const generateScramble = () => {
    const moves = ["R", "R'", "L", "L'", "U", "U'", "D", "D'", "F", "F'", "B", "B'", "R2", "U2", "F2"];
    const scramble: string[] = [];
    for (let i = 0; i < 16; i++) {
      scramble.push(moves[Math.floor(Math.random() * moves.length)]);
    }
    setScrambleSequence(scramble.join(' '));

    const faces: (keyof CubeState)[] = ['U', 'D', 'F', 'B', 'L', 'R'];
    const newCube: CubeState = { U: [], D: [], F: [], B: [], L: [], R: [] };
    const colorPool = ['U', 'D', 'F', 'B', 'L', 'R'];

    faces.forEach((f) => {
      for (let i = 0; i < 9; i++) {
        if (i === 4) {
          newCube[f].push(f);
        } else {
          newCube[f].push(colorPool[Math.floor(Math.random() * colorPool.length)]);
        }
      }
    });
    setCube(newCube);
  };

  const solveCube = () => {
    setCube(JSON.parse(JSON.stringify(SOLVED_CUBE)));
    setScrambleSequence('');
  };

  const formatTime = (ms: number) => {
    const totalSeconds = ms / 1000;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = (totalSeconds % 60).toFixed(2);
    return minutes > 0 ? `${minutes}:${seconds.padStart(5, '0')}` : `${seconds}s`;
  };

  const renderFaceGrid = (faceKey: keyof CubeState, label: string) => (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[11px] font-mono text-zinc-500">{label}</span>
      <div className="grid grid-cols-3 gap-1 p-1.5 bg-zinc-100 rounded-lg border border-zinc-200">
        {cube[faceKey].map((colorKey, idx) => (
          <div
            key={idx}
            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-[3px] border ${FACE_COLORS[colorKey] || 'bg-zinc-200'}`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <section id="cube" className="py-16 md:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium text-zinc-500">Interactive · CFOP Method</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
              Rubik’s Cube Simulator & Timer
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Speedcubing trains pattern recognition and calm execution under a ticking clock. Generate a 3x3 scramble or test your solve time.
            </p>
          </div>

          {/* Right Interactive Card */}
          <div className="lg:col-span-7 bg-[#FAFAFA] border border-zinc-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
              <div className="inline-flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg">
                <button
                  onClick={() => setActiveTab('visual')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'visual'
                      ? 'bg-white text-zinc-900 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  Cube Scramble
                </button>
                <button
                  onClick={() => setActiveTab('timer')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'timer'
                      ? 'bg-white text-zinc-900 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  Stopwatch
                </button>
              </div>
              <span className="text-xs font-mono text-zinc-500">Personal Best &lt; 60s</span>
            </div>

            {activeTab === 'visual' ? (
              <div className="space-y-6">
                <div className="p-3 bg-white border border-zinc-200 rounded-lg text-center font-mono text-xs sm:text-sm text-zinc-800 tracking-wide">
                  {scrambleSequence || "R U R' U' L D2 F2 L2 B2 R' D2 F U2 R B2"}
                </div>

                <div className="flex flex-col items-center justify-center gap-2.5 py-2">
                  <div>{renderFaceGrid('U', 'U')}</div>
                  <div className="flex flex-wrap justify-center gap-2.5">
                    {renderFaceGrid('L', 'L')}
                    {renderFaceGrid('F', 'F')}
                    {renderFaceGrid('R', 'R')}
                    {renderFaceGrid('B', 'B')}
                  </div>
                  <div>{renderFaceGrid('D', 'D')}</div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={generateScramble}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>New Scramble</span>
                  </button>
                  <button
                    onClick={solveCube}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-800 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Reset Solved</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-5 text-center py-2">
                <div
                  onClick={toggleTimer}
                  className="p-8 bg-white border border-zinc-200 hover:border-zinc-300 rounded-xl cursor-pointer select-none transition-colors"
                >
                  <div className="font-mono text-4xl sm:text-5xl font-bold text-zinc-900 tabular-nums">
                    {formatTime(timeMs)}
                  </div>
                  <div className="text-xs text-zinc-500 mt-2">
                    {timerRunning ? 'Click to stop' : 'Click to start timer'}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={toggleTimer}
                    className={`inline-flex items-center gap-1.5 px-5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      timerRunning
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-blue-950 hover:bg-blue-900 text-white'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{timerRunning ? 'Stop' : 'Start'}</span>
                  </button>
                  <button
                    onClick={resetTimer}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-700 text-xs font-medium rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-zinc-200 text-xs text-zinc-500 font-mono tabular-nums">
                  Recent solves: {solvesHistory.map((s) => `${s.toFixed(2)}s`).join(' · ')}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
