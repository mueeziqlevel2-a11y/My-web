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
  const { playClick, playHover } = useSound();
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
      className="py-20 sm:py-28 bg-[#0A0A0A] text-[#F2F2ED] border-b border-[#F2F2ED]/10 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-16 sm:space-y-20">
        {/* Header */}
        <MotionReveal className="space-y-3 max-w-2xl">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF3E]">
            • Education &amp; Credentials
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-[-0.03em] uppercase text-[#F2F2ED]">
            <PopText text="Timeline & Honours" variant="subtle" sound />
          </h2>
          <p className="text-sm sm:text-base text-[#F2F2ED]/65">
            Academic journey from Matriculation to FAST-NUCES Islamabad, paired with core honours, original shields, and IEEE certificates.
          </p>
        </MotionReveal>

        {/* Minimal Vertical Timeline */}
        <div className="relative space-y-5">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[19px] top-3 bottom-3 w-px bg-[#F2F2ED]/15"
          />

          {EDUCATION_DATA.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.05}>
              <div className="relative md:pl-14">
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-0 top-7 h-10 w-10 rounded-full items-center justify-center bg-[#C6FF3E] text-[#0A0A0A] font-mono text-xs font-bold"
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>

                <div className="bg-[#111111] border border-[#F2F2ED]/12 hover:border-[#C6FF3E]/50 transition-colors p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-3 space-y-1.5">
                    <div className="font-mono text-xs font-semibold uppercase text-[#C6FF3E] tabular-nums">
                      {item.duration}
                    </div>
                    <div className="font-display text-2xl sm:text-3xl text-[#F2F2ED] tabular-nums">
                      {item.score}
                    </div>
                    <div className="font-mono text-[11px] text-[#F2F2ED]/50">
                      {item.percentage ? `${item.percentage} · ${item.boardOrCampus}` : item.boardOrCampus}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl uppercase text-[#F2F2ED]">
                      {item.degree}
                    </h3>
                    <div className="text-sm font-medium text-[#F2F2ED]/80">
                      {item.institution}
                    </div>
                    <p className="text-sm text-[#F2F2ED]/65 leading-relaxed pt-1">
                      {item.description}
                    </p>
                  </div>

                  <ul className="lg:col-span-4 space-y-2 text-xs sm:text-sm text-[#F2F2ED]/72">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#C6FF3E] leading-5">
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
            <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#F2F2ED]">
              Key Achievements
            </h3>
          </MotionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CORE_ACHIEVEMENTS.map((ach, idx) => (
              <MotionReveal key={ach.id} delay={idx * 0.04} className="h-full">
                <div
                  className={`h-full p-6 border space-y-3 ${
                    idx === 0
                      ? 'bg-[#C6FF3E] text-[#0A0A0A] border-[#C6FF3E]'
                      : 'bg-[#111111] text-[#F2F2ED] border-[#F2F2ED]/12'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                    <span className={idx === 0 ? 'text-[#0A0A0A]' : 'text-[#C6FF3E]'}>
                      {ach.position}
                    </span>
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="font-display text-xl uppercase leading-tight">{ach.title}</h4>
                  <p className="text-sm opacity-80 leading-relaxed">{ach.description}</p>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-60 pt-1">
                    {ach.issuer}
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* Authentic Shields & Certificates Vault */}
        <div className="space-y-8 pt-6 border-t border-[#F2F2ED]/10">
          <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6FF3E]">
                • Verified Archive · 09 Shields &amp; Certificates
              </div>
              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#F2F2ED]">
                Shields &amp; Certificates
              </h3>
              <p className="text-sm text-[#F2F2ED]/65">
                Six original acrylic shields cleaned onto soft studio backdrops alongside three crisp scanned certificates. Click any award to zoom in.
              </p>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6FF3E] whitespace-nowrap">
              {RECREATED_CERTIFICATES.length} Items
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RECREATED_CERTIFICATES.map((cert, idx) => (
              <MotionReveal key={cert.id} delay={Math.min(0.24, idx * 0.03)} className="h-full">
                <div onMouseEnter={playHover} className="h-full">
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

      {/* Clean Full-Screen Certificate Viewer Modal */}
      {selectedCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.heading}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/88 backdrop-blur-sm overflow-y-auto"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl my-auto">
            <button
              type="button"
              onClick={() => {
                playClick();
                setSelectedCert(null);
              }}
              aria-label="Close certificate viewer"
              className="absolute -top-4 -right-2 sm:-right-4 z-20 h-10 w-10 rounded-full flex items-center justify-center bg-[#C6FF3E] hover:bg-[#F2F2ED] text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <CertificateCard key={selectedCert.id} cert={selectedCert} expanded />
          </div>
        </div>
      ) : null}
    </section>
  );
};
