import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, Send, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { MagneticButton } from './MagneticButton';
import { PopText } from './PopText';
import { useSound } from '../context/SoundContext';

export const ContactSection: React.FC = () => {
  const { playClick, playSuccess } = useSound();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleCopy = () => {
    playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    playSuccess();
    setSubmittedEmail(formData.email);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 bg-[#0F0F0F] text-[#F2EFE9] border-b-[3px] border-[#F2EFE9]/20 overflow-hidden"
    >
      {/* Subtle architectural halftone texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(212, 255, 63, 0.25) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Monumental Headline */}
        <MotionReveal className="space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em]">
            <span className="px-2 py-0.5 bg-[#FF4D00] text-[#F2EFE9] border-2 border-[#F2EFE9]">
              08
            </span>
            <span className="text-[#D4FF3F]">Contact</span>
          </div>
          <h2 className="font-display text-[clamp(2.3rem,7.2vw,5.8rem)] leading-[0.9] tracking-[-0.04em] uppercase text-[#F2EFE9] max-w-4xl">
            <PopText text="Let's build something" sound charClassName="pop-letter-dark" />{' '}
            <span className="text-[#D4FF3F]">
              <PopText text="unreal" sound charClassName="pop-letter-dark" />
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#F2EFE9]/75 max-w-xl leading-relaxed">
            Open to collaborating on AI-assisted concept websites, creative media under MNAX Studios, and Software Engineering conversations.
          </p>
        </MotionReveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Big Email Button & MNAX Socials */}
          <MotionReveal delay={0.05} className="lg:col-span-6 space-y-6">
            <div className="bg-[#181818] text-[#F2EFE9] border-[3px] border-[#F2EFE9] riso-shadow-orange p-6 sm:p-8 space-y-5">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4FF3F]">
                Direct Email
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <MagneticButton
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="min-h-[54px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#D4FF3F] hover:bg-[#FF4D00] text-[#111111] hover:text-[#F2EFE9] font-display text-sm uppercase tracking-[0.05em] border-2 border-[#F2EFE9] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{PERSONAL_INFO.email}</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[54px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-transparent hover:bg-white/10 text-[#F2EFE9] border-2 border-[#F2EFE9]/60 font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? <Check className="w-4 h-4 text-[#D4FF3F]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="divide-y-2 divide-[#F2EFE9]/20 border-[3px] border-[#F2EFE9] bg-[#181818] text-[#F2EFE9]">
              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="min-h-[66px] px-5 sm:px-6 flex items-center justify-between hover:bg-[#FF4D00] hover:text-[#F2EFE9] transition-colors group"
              >
                <div>
                  <div className="font-display text-base sm:text-lg uppercase">YouTube · MNAX Studios</div>
                  <div className="font-mono text-xs text-[#F2EFE9]/70 group-hover:text-[#F2EFE9]">
                    {PERSONAL_INFO.youtubeHandle}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.zunkTownUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="min-h-[66px] px-5 sm:px-6 flex items-center justify-between hover:bg-[#D4FF3F] hover:text-[#111111] transition-colors group"
              >
                <div>
                  <div className="font-display text-base sm:text-lg uppercase">YouTube · ZunkTown</div>
                  <div className="font-mono text-xs text-[#F2EFE9]/70 group-hover:text-[#111111]">
                    {PERSONAL_INFO.zunkTownHandle}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="min-h-[66px] px-5 sm:px-6 flex items-center justify-between hover:bg-[#D4FF3F] hover:text-[#111111] transition-colors group"
              >
                <div>
                  <div className="font-display text-base sm:text-lg uppercase">Instagram · MNAX Studios</div>
                  <div className="font-mono text-xs text-[#F2EFE9]/70 group-hover:text-[#111111]">
                    @{PERSONAL_INFO.instagramHandle}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="min-h-[66px] px-5 sm:px-6 flex items-center justify-between hover:bg-[#FF4D00] hover:text-[#F2EFE9] transition-colors group"
              >
                <div>
                  <div className="font-display text-base sm:text-lg uppercase">LinkedIn</div>
                  <div className="font-mono text-xs text-[#F2EFE9]/70 group-hover:text-[#F2EFE9]">
                    Mueez Ahmed
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </MotionReveal>

          {/* Right: Crisp Paper Inquiry Form */}
          <MotionReveal delay={0.1} className="lg:col-span-6">
            <div className="bg-[#F2EFE9] text-[#111111] border-[3px] border-[#F2EFE9] riso-shadow-lime p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="h-12 w-12 mx-auto flex items-center justify-center bg-[#D4FF3F] border-[3px] border-[#111111]">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl uppercase">Message Noted</h3>
                  <p className="text-sm text-[#111111]/80 max-w-md mx-auto">
                    Thank you for getting in touch from{' '}
                    <strong>{submittedEmail}</strong>. You can also email{' '}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="underline font-bold text-[#FF4D00]"
                    >
                      {PERSONAL_INFO.email}
                    </a>{' '}
                    directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      setSubmitted(false);
                    }}
                    className="min-h-[44px] px-5 py-2.5 bg-[#111111] hover:bg-[#FF4D00] text-[#F2EFE9] font-mono text-xs font-bold uppercase border-2 border-[#111111] cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b-2 border-[#111111]/15 pb-3">
                    <h3 className="font-display text-xl uppercase">Send a Quick Note</h3>
                    <p className="font-mono text-xs text-[#111111]/65 mt-0.5">
                      Collaborations, web ideas, or university connect.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="c-name" className="font-mono text-xs font-bold uppercase">
                        Your Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        placeholder="Ali Khan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border-2 border-[#111111] text-sm focus:outline-none focus:border-[#FF4D00]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="c-email" className="font-mono text-xs font-bold uppercase">
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border-2 border-[#111111] text-sm focus:outline-none focus:border-[#FF4D00]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="c-msg" className="font-mono text-xs font-bold uppercase">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      placeholder="Tell me what we should build next..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border-2 border-[#111111] text-sm focus:outline-none focus:border-[#FF4D00] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#FF4D00] hover:bg-[#111111] text-[#F2EFE9] font-display text-xs uppercase tracking-[0.1em] border-[3px] border-[#111111] riso-shadow-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
