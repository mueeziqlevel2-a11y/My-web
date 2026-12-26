import React, { useEffect, useState } from 'react';
import { X, Award } from 'lucide-react';
import {
  CORE_ACHIEVEMENTS,
  EDUCATION_DATA,
  RECREATED_CERTIFICATES,
} from '../data/portfolioData';
import { RecreatedCertificate } from '../types';
import { MotionReveal } from './MotionReveal';
import { PopText } from './PopText';
import { CertificateCard } from './CertificateCard';
import { useSound } from '../context/SoundContext';

export const AboutEducation: React.FC = () => {
  const { playClick, playPop } = useSound();
  const [selectedCert, setSelectedCert] = useState<RecreatedCertificate | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  return (
    <section
      id="education"
      className="py-16 sm:py-24 bg-[#F2EFE9] dark:bg-[#0F0F0F] border-b-[3px] border-[#111111] dark:border-[#F2EFE9] transition-colors"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Header */}
        <MotionReveal className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="px-2 py-0.5 bg-[#D4FF3F] text-[#111111] border-2 border-[#111111]">
              05
            </span>
            <span className="text-[#FF4D00]">Education &amp; Achievements</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-[-0.03em] uppercase text-[#111111] dark:text-[#F2EFE9]">
            <PopText text="Timeline & Honours" sound />
          </h2>
          <p className="text-sm sm:text-base text-[#111111]/75 dark:text-[#F2EFE9]/75">
            Academic path from Matriculation to FAST-NUCES Islamabad, paired with key sporting, debate, and IEEE honours.
          </p>
        </MotionReveal>

        {/* Brutalist Vertical Timeline */}
        <div className="relative space-y-6">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[21px] top-3 bottom-3 w-[3px] bg-[#111111] dark:bg-[#D4FF3F]"
          />

          {EDUCATION_DATA.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.06}>
              <div className="relative md:pl-16">
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-0 top-6 h-11 w-11 items-center justify-center bg-[#FF4D00] text-[#F2EFE9] font-display text-sm border-[3px] border-[#111111] dark:border-[#F2EFE9]"
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>

                <div className="bg-white dark:bg-[#161616] border-[3px] border-[#111111] dark:border-[#F2EFE9] riso-shadow p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-3 space-y-1.5">
                    <div className="font-mono text-xs font-bold uppercase text-[#FF4D00] tabular-nums">
                      {item.duration}
                    </div>
                    <div className="font-display text-2xl sm:text-3xl text-[#111111] dark:text-[#D4FF3F] tabular-nums">
                      {item.score}
                    </div>
                    {item.percentage ? (
                      <div className="font-mono text-xs font-bold text-[#111111]/65 dark:text-[#F2EFE9]/65">
                        {item.percentage} · {item.boardOrCampus}
                      </div>
                    ) : (
                      <div className="font-mono text-xs font-bold text-[#111111]/65 dark:text-[#F2EFE9]/65">
                        {item.boardOrCampus}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5 space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl uppercase text-[#111111] dark:text-[#F2EFE9]">
                      {item.degree}
                    </h3>
                    <div className="text-sm font-bold text-[#111111]/85 dark:text-[#F2EFE9]/85">
                      {item.institution}
                    </div>
                    <p className="text-sm text-[#111111]/75 dark:text-[#F2EFE9]/75 leading-relaxed pt-1">
                      {item.description}
                    </p>
                  </div>

                  <ul className="lg:col-span-4 space-y-2 text-xs sm:text-sm text-[#111111]/80 dark:text-[#F2EFE9]/80">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="font-display text-[#FF4D00] leading-5">
                          ▸
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>

        {/* Core Achievements Strip */}
        <div className="space-y-6">
          <MotionReveal>
            <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#111111] dark:text-[#F2EFE9]">
              Key Achievements
            </h3>
          </MotionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_ACHIEVEMENTS.map((ach, idx) => (
              <MotionReveal key={ach.id} delay={idx * 0.05} className="h-full">
                <div
                  className={`h-full p-6 border-[3px] border-[#111111] dark:border-[#F2EFE9] riso-shadow space-y-3 ${
                    idx === 0
                      ? 'bg-[#D4FF3F] text-[#111111]'
                      : idx === 1
                        ? 'bg-[#FF4D00] text-[#F2EFE9]'
                        : 'bg-[#111111] text-[#F2EFE9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                    <span>{ach.position}</span>
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="font-display text-xl uppercase leading-tight">{ach.title}</h4>
                  <p className="text-sm opacity-90 leading-relaxed">{ach.description}</p>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-75 pt-1">
                    {ach.issuer}
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* Recreated White Certificates & Shields Vault (All 9 uploaded awards) */}
        <div className="space-y-8 pt-4">
          <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t-[3px] border-[#111111] dark:border-[#F2EFE9] pt-10">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#FF4D00]">
                Authentic Archive · 09 Shields &amp; Certificates
              </div>
              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#111111] dark:text-[#F2EFE9]">
                Certificates &amp; Shields Vault
              </h3>
              <p className="text-sm text-[#111111]/75 dark:text-[#F2EFE9]/75">
                All six original acrylic shields placed on clean studio backdrops alongside the three crisp scanned certificates. Click any award to zoom in or switch to its typographic summary card.
              </p>
            </div>
            <div className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#111111] dark:text-[#D4FF3F] whitespace-nowrap">
              {RECREATED_CERTIFICATES.length} Items
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RECREATED_CERTIFICATES.map((cert, idx) => (
              <MotionReveal key={cert.id} delay={Math.min(0.28, idx * 0.04)} className="h-full">
                <div onMouseEnter={playPop} className="h-full">
                  <CertificateCard
                    cert={cert}
                    onSelect={(c) => {
                      playClick();
                      setSelectedCert(c);
                    }}
                  />
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Crisp White Full-Screen Certificate Viewer Modal */}
      {selectedCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.heading}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/80 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl my-auto"
          >
            <button
              type="button"
              onClick={() => {
                playClick();
                setSelectedCert(null);
              }}
              aria-label="Close certificate viewer"
              className="absolute -top-4 -right-4 z-20 h-10 w-10 flex items-center justify-center bg-[#D4FF3F] hover:bg-[#FF4D00] text-[#111111] hover:text-white border-[3px] border-[#111111] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="riso-shadow-orange">
              <CertificateCard cert={selectedCert} expanded />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
