import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRight, Play, Pause } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { MotionReveal } from './MotionReveal';

export const HobbiesInterests: React.FC = () => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [cricketRuns, setCricketRuns] = useState(184);
  const [cricketWickets, setCricketWickets] = useState(4);
  const [cricketOvers, setCricketOvers] = useState(18.2);

  const simulateCricketBall = () => {
    const outcomes = [0, 1, 2, 4, 6, 'W'] as const;
    const result = outcomes[Math.floor(Math.random() * outcomes.length)];
    if (result === 'W') {
      setCricketWickets((prev) => Math.min(10, prev + 1));
    } else {
      setCricketRuns((prev) => prev + result);
    }
    setCricketOvers((prev) => Number((prev + 0.1).toFixed(1)));
  };

  return (
    <section id="hobbies" className="py-16 sm:py-20 md:py-28 bg-[#f6f5f1] border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-xl space-y-2 mb-10 sm:mb-12">
          <p className="text-xs font-semibold text-blue-700">Beyond Code</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1015] tracking-tight">
            Interests &amp; Creative Work
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Outside my Software Engineering studies and building web projects, I spend time on cricket, speedcubing, badminton, reading, music, and creating for MNAX Studios.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. MNAX Studios */}
          <MotionReveal delay={0} className="h-full">
            <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
              <div className="h-full bg-white border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5 transition-colors shadow-sm shadow-zinc-900/5">
                <div className="space-y-3">
                  <div className="text-xs text-zinc-500">Media &amp; Content · MNAX Studios</div>
                  <h3 className="font-display text-lg font-bold text-[#0e1015]">
                    YouTube &amp; Instagram (@mnaxstudios)
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Creating and editing tech videos, visual reels, and digital media under MNAX Studios across YouTube and Instagram.
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex flex-wrap items-center gap-4 text-xs font-semibold">
                  <a
                    href={PERSONAL_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 hover:text-[#0e1015] transition-colors"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <a
                    href={PERSONAL_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 hover:text-[#0e1015] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </TiltCard>
          </MotionReveal>

          {/* 2. Cricket */}
          <MotionReveal delay={0.05} className="h-full">
            <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
              <div className="h-full bg-white border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5 transition-colors shadow-sm shadow-zinc-900/5">
                <div className="space-y-3">
                  <div className="text-xs text-zinc-500">Sports · Top Scorer Award</div>
                  <h3 className="font-display text-lg font-bold text-[#0e1015]">
                    Cricket (Left-Hand Batsman)
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Left-handed batsman and pace bowler. Awarded Top Scorer in the inter-school cricket tournament.
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#0e1015] tabular-nums">
                    {cricketRuns}/{cricketWickets} ({cricketOvers} ov)
                  </span>
                  <button
                    onClick={simulateCricketBall}
                    className="min-h-[38px] px-3.5 py-1.5 bg-[#0e1015] hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Bowl Ball
                  </button>
                </div>
              </div>
            </TiltCard>
          </MotionReveal>

          {/* 3. Rubik's Cube */}
          <MotionReveal delay={0.1} className="h-full">
            <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
              <div className="h-full bg-white border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5 transition-colors shadow-sm shadow-zinc-900/5">
                <div className="space-y-3">
                  <div className="text-xs text-zinc-500">Logic · Under 60 Seconds</div>
                  <h3 className="font-display text-lg font-bold text-[#0e1015]">
                    Rubik’s Cube Speedcubing
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Consistently solving 3x3 Rubik’s cubes in under a minute using CFOP algorithms, pattern recognition, and spatial recall.
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100">
                  <a
                    href="#cube"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-[#0e1015] transition-colors"
                  >
                    <span>Open 3D Cube Lab</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </TiltCard>
          </MotionReveal>

          {/* 4. Music */}
          <MotionReveal delay={0.05} className="h-full">
            <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
              <div className="h-full bg-white border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5 transition-colors shadow-sm shadow-zinc-900/5">
                <div className="space-y-3">
                  <div className="text-xs text-zinc-500">Soundtrack · Favorite: Karan Aujla</div>
                  <h3 className="font-display text-lg font-bold text-[#0e1015]">
                    Listening to Music
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Music keeps momentum steady during study and late-night project builds, with Karan Aujla as a go-to favorite artist.
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-zinc-500 truncate">
                    {isPlayingMusic ? 'Playing: Focus Mix' : 'Karan Aujla · Focus Flow'}
                  </span>
                  <button
                    onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0e1015] hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isPlayingMusic ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlayingMusic ? 'Pause' : 'Play'}</span>
                  </button>
                </div>
              </div>
            </TiltCard>
          </MotionReveal>

          {/* 5. Badminton */}
          <MotionReveal delay={0.1} className="h-full">
            <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
              <div className="h-full bg-white border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5 transition-colors shadow-sm shadow-zinc-900/5">
                <div className="space-y-3">
                  <div className="text-xs text-zinc-500">Fitness · Reflexes &amp; Agility</div>
                  <h3 className="font-display text-lg font-bold text-[#0e1015]">
                    Badminton
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Regular singles and doubles badminton sessions to stay sharp, active, and balanced outside screen time.
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 text-xs text-zinc-500">
                  Campus &amp; Evening Matches
                </div>
              </div>
            </TiltCard>
          </MotionReveal>

          {/* 6. Reading Novels */}
          <MotionReveal delay={0.15} className="h-full">
            <TiltCard maxTilt={5} glareColor="rgba(29, 78, 216, 0.06)" className="h-full rounded-xl">
              <div className="h-full bg-white border border-zinc-200 hover:border-[#0e1015]/35 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5 transition-colors shadow-sm shadow-zinc-900/5">
                <div className="space-y-3">
                  <div className="text-xs text-zinc-500">Literature · Fiction &amp; Thrillers</div>
                  <h3 className="font-display text-lg font-bold text-[#0e1015]">
                    Reading Novels
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Reading sci-fi, mystery thrillers, and reflective non-fiction to broaden perspective and narrative thinking.
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 text-xs text-zinc-500">
                  Sci-Fi · Mystery · Non-Fiction
                </div>
              </div>
            </TiltCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
