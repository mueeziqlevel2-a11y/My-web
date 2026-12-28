import React, { useState } from 'react';
import { Award, ShieldCheck, Cpu, Code2, Maximize2, Image as ImageIcon, FileText } from 'lucide-react';
import { RecreatedCertificate } from '../types';

interface CertificateCardProps {
  cert: RecreatedCertificate;
  expanded?: boolean;
  onSelect?: (cert: RecreatedCertificate) => void;
}

const CrestIcon: React.FC<{ kind: RecreatedCertificate['kind'] }> = ({ kind }) => {
  if (kind === 'ieee-cert') return <Code2 className="w-4 h-4 text-[#C6FF3E]" />;
  if (kind === 'arduino-cert') return <Cpu className="w-4 h-4 text-[#C6FF3E]" />;
  if (kind === 'school-cert') return <Award className="w-4 h-4 text-[#C6FF3E]" />;
  return <ShieldCheck className="w-4 h-4 text-[#C6FF3E]" />;
};

export const CertificateCard: React.FC<CertificateCardProps> = ({
  cert,
  expanded = false,
  onSelect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [modalView, setModalView] = useState<'photo' | 'summary'>(
    cert.imageSrc ? 'photo' : 'summary',
  );

  const isCertificate =
    cert.kind === 'ieee-cert' || cert.kind === 'arduino-cert' || cert.kind === 'school-cert';
  const hasPhoto = Boolean(cert.imageSrc) && !imgFailed;

  const summaryContent = (
    <div
      className={`relative w-full h-full bg-white text-[#0A0A0A] ${
        expanded ? 'p-6 sm:p-10' : 'p-5 sm:p-6'
      } flex flex-col justify-between overflow-hidden`}
    >
      <div className="space-y-3">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A]/60">
          {cert.issuer}
        </div>
        <div className="border-y border-[#0A0A0A]/12 py-5 text-center space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0A0A0A]/55">
            {cert.heading}
          </div>
          <div className="font-display text-2xl sm:text-3xl uppercase text-[#0A0A0A]">
            {cert.awardLabel}
          </div>
          <div className="text-xs text-[#0A0A0A]/55 pt-1">Presented to</div>
          <div className="font-display text-xl text-[#0A0A0A]">{cert.recipient}</div>
        </div>
        <p className="text-sm text-[#0A0A0A]/80 leading-relaxed text-center max-w-xl mx-auto">
          {cert.details}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#0A0A0A]/12 space-y-3">
        {cert.signatories && cert.signatories.length > 0 && expanded ? (
          <div
            className={`grid gap-4 ${
              cert.signatories.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1 max-w-xs mx-auto'
            }`}
          >
            {cert.signatories.map((sig) => (
              <div key={sig.name} className="text-center">
                <div className="mx-auto w-32 border-b border-[#0A0A0A]/40 mb-1" />
                <div className="text-xs font-bold">{sig.name}</div>
                <div className="text-[11px] text-[#0A0A0A]/60">{sig.role}</div>
              </div>
            ))}
          </div>
        ) : null}

        {cert.accreditations && cert.accreditations.length > 0 ? (
          <div className="text-center font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#0A0A0A]/55">
            {cert.accreditations.join(' · ')}
          </div>
        ) : null}

        <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-[#0A0A0A]/70">
          <span>{isCertificate ? 'Certificate Summary' : 'Shield Summary'}</span>
          <span className="tabular-nums text-[#0A0A0A]">{cert.sessionOrDate}</span>
        </div>
      </div>
    </div>
  );

  if (expanded) {
    return (
      <div className="w-full bg-[#111111] border border-[#F2F2ED]/20 overflow-hidden">
        {hasPhoto ? (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#0E0E0E] border-b border-[#F2F2ED]/12">
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6FF3E]">
                {cert.issuer}
              </div>
              <div className="font-display text-sm sm:text-base uppercase truncate text-[#F2F2ED]">
                {cert.awardLabel} — {cert.sessionOrDate}
              </div>
            </div>

            <div className="inline-flex rounded-full border border-[#F2F2ED]/20 bg-[#0A0A0A] p-0.5">
              <button
                type="button"
                onClick={() => setModalView('photo')}
                className={`px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-[0.1em] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  modalView === 'photo'
                    ? 'bg-[#C6FF3E] text-[#0A0A0A]'
                    : 'text-[#F2F2ED]/70 hover:text-[#F2F2ED]'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Photo
              </button>
              <button
                type="button"
                onClick={() => setModalView('summary')}
                className={`px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-[0.1em] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  modalView === 'summary'
                    ? 'bg-[#C6FF3E] text-[#0A0A0A]'
                    : 'text-[#F2F2ED]/70 hover:text-[#F2F2ED]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Summary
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
              <div className="relative w-full max-w-2xl aspect-[4/3] flex items-center justify-center overflow-hidden bg-white">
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
                className="w-full max-h-[70vh] object-contain"
              />
            )}
          </div>
        ) : (
          summaryContent
        )}
      </div>
    );
  }

  const cardInner = hasPhoto ? (
    <div className="relative w-full h-full bg-[#111111] border border-[#F2F2ED]/12 group-hover:border-[#C6FF3E] transition-colors flex flex-col overflow-hidden">
      <div
        className={`relative w-full h-60 sm:h-68 flex items-center justify-center overflow-hidden ${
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

        <span className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full flex items-center justify-center bg-[#0A0A0A]/85 text-[#F2F2ED] group-hover:bg-[#C6FF3E] group-hover:text-[#0A0A0A] transition-colors">
          <Maximize2 className="w-3.5 h-3.5" />
        </span>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C6FF3E]">
            <CrestIcon kind={cert.kind} />
            <span className="truncate">{cert.issuer}</span>
          </div>
          <h4 className="font-display text-lg uppercase leading-tight text-[#F2F2ED]">
            {cert.awardLabel}
          </h4>
          <p className="text-xs text-[#F2F2ED]/60 line-clamp-2">{cert.heading}</p>
        </div>

        <div className="pt-2.5 border-t border-[#F2F2ED]/10 flex items-center justify-between gap-2 font-mono text-[10px] uppercase text-[#F2F2ED]/50">
          <span className="truncate">{cert.recipient}</span>
          <span className="tabular-nums text-[#F2F2ED]/85 shrink-0">{cert.sessionOrDate}</span>
        </div>
      </div>
    </div>
  ) : (
    summaryContent
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(cert)}
        className="group w-full h-full text-left cursor-pointer block"
        aria-label={`Open full view of ${cert.heading} — ${cert.awardLabel}`}
      >
        {cardInner}
      </button>
    );
  }

  return cardInner;
};
