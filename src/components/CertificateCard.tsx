import React, { useState } from 'react';
import { Award, ShieldCheck, Cpu, Code2, Maximize2, Image as ImageIcon, FileText } from 'lucide-react';
import { RecreatedCertificate } from '../types';

interface CertificateCardProps {
  cert: RecreatedCertificate;
  expanded?: boolean;
  onSelect?: (cert: RecreatedCertificate) => void;
}

const CrestIcon: React.FC<{ kind: RecreatedCertificate['kind']; color: string }> = ({
  kind,
  color,
}) => {
  if (kind === 'ieee-cert') return <Code2 className="w-4 h-4" style={{ color }} />;
  if (kind === 'arduino-cert') return <Cpu className="w-4 h-4" style={{ color }} />;
  if (kind === 'school-cert') return <Award className="w-4 h-4" style={{ color }} />;
  return <ShieldCheck className="w-4 h-4" style={{ color }} />;
};

export const CertificateCard: React.FC<CertificateCardProps> = ({
  cert,
  expanded = false,
  onSelect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [modalView, setModalView] = useState<'photo' | 'summary'>(
    cert.imageSrc ? 'photo' : 'summary'
  );

  const isCertificate =
    cert.kind === 'ieee-cert' || cert.kind === 'arduino-cert' || cert.kind === 'school-cert';
  const hasPhoto = Boolean(cert.imageSrc) && !imgFailed;

  const summaryContent = (
    <div
      className={`relative w-full h-full bg-white text-[#111111] ${
        expanded ? 'p-6 sm:p-10' : 'p-5 sm:p-6'
      } flex flex-col justify-between overflow-hidden`}
    >
      {isCertificate ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border"
            style={{ borderColor: cert.accentHex }}
          />
          {cert.kind === 'ieee-cert' ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-10 h-10"
                style={{ background: 'linear-gradient(135deg, #0B2545 50%, transparent 50%)' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-10 h-10"
                style={{ background: 'linear-gradient(315deg, #C81E1E 50%, transparent 50%)' }}
              />
            </>
          ) : null}
          {cert.kind === 'arduino-cert' ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 bottom-0 w-2.5"
              style={{ backgroundColor: cert.accentHex }}
            />
          ) : null}
          {cert.kind === 'school-cert' ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-dashed border-[#166534]/55"
            />
          ) : null}
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-2"
          style={{ backgroundColor: cert.accentHex }}
        />
      )}

      <div className="relative z-10 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <span className="h-9 w-9 shrink-0 flex items-center justify-center bg-[#F2EFE9] border-2 border-[#111111]">
              <CrestIcon kind={cert.kind} color={cert.accentHex} />
            </span>
            <div>
              <div
                className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                style={{ color: cert.accentHex }}
              >
                {cert.issuer}
              </div>
              {cert.subIssuer ? (
                <div className="text-[11px] text-[#111111]/65 leading-tight">{cert.subIssuer}</div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="pt-2 space-y-1.5 text-center border-y border-[#111111]/12 py-4">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#111111]/60">
            {cert.heading}
          </div>
          <div
            className={`font-display uppercase leading-tight ${
              expanded ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
            }`}
            style={{ color: cert.accentHex }}
          >
            {cert.awardLabel}
          </div>
          <div className="text-xs text-[#111111]/60 pt-1">Presented to</div>
          <div
            className={`font-display tracking-tight text-[#111111] ${
              expanded ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            }`}
          >
            {cert.recipient}
          </div>
        </div>

        <p
          className={`text-[#111111]/80 leading-relaxed text-center ${
            expanded ? 'text-sm sm:text-base max-w-xl mx-auto' : 'text-xs line-clamp-3'
          }`}
        >
          {cert.details}
        </p>
      </div>

      <div className="relative z-10 mt-5 pt-3 border-t border-[#111111]/15 space-y-3">
        {cert.signatories && cert.signatories.length > 0 && expanded ? (
          <div
            className={`grid gap-4 pt-2 ${
              cert.signatories.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1 max-w-xs mx-auto'
            }`}
          >
            {cert.signatories.map((sig) => (
              <div key={sig.name} className="text-center">
                <div className="mx-auto w-36 border-b border-[#111111]/50 mb-1.5" />
                <div className="text-xs font-bold text-[#111111]">{sig.name}</div>
                <div className="text-[11px] text-[#111111]/65">{sig.role}</div>
              </div>
            ))}
          </div>
        ) : null}

        {cert.accreditations && cert.accreditations.length > 0 ? (
          <div className="text-center font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#111111]/60">
            {cert.accreditations.join(' · ')}
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#111111]/70">
          <span>{isCertificate ? 'Certificate Summary' : 'Shield Summary'}</span>
          <span className="tabular-nums text-[#111111]">{cert.sessionOrDate}</span>
        </div>
      </div>
    </div>
  );

  // Full-screen modal viewer with Original Photo / Card Summary toggle
  if (expanded) {
    return (
      <div className="w-full bg-white text-[#111111] border-[3px] border-[#111111] overflow-hidden">
        {hasPhoto ? (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#F2EFE9] border-b-[3px] border-[#111111]">
            <div className="min-w-0">
              <div
                className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                style={{ color: cert.accentHex }}
              >
                {cert.issuer}
              </div>
              <div className="font-display text-sm sm:text-base uppercase truncate text-[#111111]">
                {cert.awardLabel} — {cert.sessionOrDate}
              </div>
            </div>

            <div className="inline-flex border-2 border-[#111111] bg-white">
              <button
                type="button"
                onClick={() => setModalView('photo')}
                className={`px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  modalView === 'photo'
                    ? 'bg-[#111111] text-[#D4FF3F]'
                    : 'text-[#111111] hover:bg-[#F2EFE9]'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Original Photo
              </button>
              <button
                type="button"
                onClick={() => setModalView('summary')}
                className={`px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] inline-flex items-center gap-1.5 border-l-2 border-[#111111] transition-colors cursor-pointer ${
                  modalView === 'summary'
                    ? 'bg-[#111111] text-[#D4FF3F]'
                    : 'text-[#111111] hover:bg-[#F2EFE9]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Card Summary
              </button>
            </div>
          </div>
        ) : null}

        {hasPhoto && modalView === 'photo' ? (
          <div
            className={`w-full p-4 sm:p-6 flex items-center justify-center ${
              cert.isShieldPhoto ? 'bg-[#F7F6F2]' : 'bg-white'
            }`}
          >
            {cert.rotateClass ? (
              <div className="relative w-full max-w-2xl aspect-[4/3] flex items-center justify-center overflow-hidden bg-white border border-[#111111]/10">
                <img
                  src={cert.imageSrc}
                  alt={cert.imageAlt || cert.heading}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className={`max-w-none w-[75%] h-[133.333%] object-contain ${cert.rotateClass}`}
                />
              </div>
            ) : (
              <img
                src={cert.imageSrc}
                alt={cert.imageAlt || cert.heading}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`w-full object-contain ${
                  cert.isShieldPhoto ? 'max-h-[70vh]' : 'max-h-[68vh]'
                }`}
              />
            )}
          </div>
        ) : (
          summaryContent
        )}
      </div>
    );
  }

  // Gallery Card (Real studio shield / certificate photo + sharp editorial footer)
  const cardInner = hasPhoto ? (
    <div className="relative w-full h-full bg-white text-[#111111] border-[3px] border-[#111111] flex flex-col overflow-hidden">
      {/* Top accent bar */}
      <div
        aria-hidden="true"
        className="w-full h-1.5 shrink-0"
        style={{ backgroundColor: cert.accentHex }}
      />

      {/* Image stage */}
      <div
        className={`relative w-full h-64 sm:h-72 flex items-center justify-center overflow-hidden border-b-2 border-[#111111]/15 ${
          cert.isShieldPhoto ? 'bg-[#F7F6F2] p-3' : 'bg-white p-3'
        }`}
      >
        {cert.rotateClass ? (
          <div className="relative w-full aspect-[4/3] max-h-full flex items-center justify-center overflow-hidden">
            <img
              src={cert.imageSrc}
              alt={cert.imageAlt || cert.heading}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className={`max-w-none w-[75%] h-[133.333%] object-contain transition-transform duration-300 group-hover:scale-[1.03] ${cert.rotateClass}`}
            />
          </div>
        ) : (
          <img
            src={cert.imageSrc}
            alt={cert.imageAlt || cert.heading}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}

        {/* Corner Zoom Trigger */}
        <span className="absolute top-2.5 right-2.5 h-8 w-8 flex items-center justify-center bg-[#F2EFE9]/95 border-2 border-[#111111] text-[#111111] group-hover:bg-[#D4FF3F] transition-colors">
          <Maximize2 className="w-3.5 h-3.5" />
        </span>

        {/* Subtle authentic label badge */}
        <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-[#111111]/88 text-[#F2EFE9] font-mono text-[9px] font-bold uppercase tracking-[0.14em]">
          {cert.isShieldPhoto ? 'Original Shield' : 'Original Certificate'}
        </span>
      </div>

      {/* Clean caption footer */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CrestIcon kind={cert.kind} color={cert.accentHex} />
            <span
              className="font-mono text-[10px] font-bold uppercase tracking-[0.13em] truncate"
              style={{ color: cert.accentHex }}
            >
              {cert.issuer}
            </span>
          </div>
          <h4 className="font-display text-lg uppercase leading-tight text-[#111111]">
            {cert.awardLabel}
          </h4>
          <p className="text-xs text-[#111111]/70 leading-snug line-clamp-2">{cert.heading}</p>
        </div>

        <div className="pt-2.5 border-t border-[#111111]/12 flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#111111]/70">
          <span className="truncate">{cert.recipient}</span>
          <span className="tabular-nums text-[#111111] shrink-0">{cert.sessionOrDate}</span>
        </div>
      </div>
    </div>
  ) : (
    <div className="relative w-full h-full border-[3px] border-[#111111] overflow-hidden">
      {summaryContent}
    </div>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(cert)}
        className="group w-full h-full text-left riso-shadow transition-transform duration-150 hover:-translate-y-1 cursor-pointer block"
        aria-label={`Open full view of ${cert.heading} — ${cert.awardLabel}`}
      >
        {cardInner}
      </button>
    );
  }

  return cardInner;
};
