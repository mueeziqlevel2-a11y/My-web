import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, Send, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { PopText } from './PopText';
import { useSound } from '../context/SoundContext';

export const ContactSection: React.FC = () => {
  const { playClick, playHover, playSuccess } = useSound();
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
      className="relative py-20 sm:py-28 bg-[#0A0A0A] text-[#F2F2ED] border-b border-[#F2F2ED]/10 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-14">
        <MotionReveal className="space-y-4">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF3E]">
            • Contact
          </div>
          <h2 className="font-display text-[clamp(2.2rem,7vw,5.6rem)] leading-[0.9] tracking-[-0.04em] uppercase text-[#F2F2ED] max-w-4xl">
            <PopText text="Let's build something" variant="subtle" sound />{' '}
            <span className="text-[#C6FF3E]">
              <PopText text="unreal" variant="subtle" sound />
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#F2F2ED]/65 max-w-xl leading-relaxed">
            Open to collaborating on AI-assisted concept websites, creative media under MNAX Studios, and Software Engineering conversations.
          </p>
        </MotionReveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct email + real channels */}
          <MotionReveal delay={0.05} className="lg:col-span-6 space-y-6">
            <div className="bg-[#111111] border border-[#F2F2ED]/12 p-6 sm:p-8 space-y-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#C6FF3E]">
                Direct Email
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 rounded-full bg-[#C6FF3E] hover:bg-[#F2F2ED] text-[#0A0A0A] font-mono text-xs font-bold tracking-[0.04em] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[50px] inline-flex items-center justify-center gap-2 px-5 rounded-full border border-[#F2F2ED]/20 hover:border-[#C6FF3E] hover:text-[#C6FF3E] font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? <Check className="w-4 h-4 text-[#C6FF3E]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="divide-y divide-[#F2F2ED]/10 border border-[#F2F2ED]/12 bg-[#111111]">
              <a
                href={PERSONAL_INFO.zunkTownUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="min-h-[68px] px-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-[#C6FF3E] hover:text-[#0A0A0A] transition-colors group"
              >
                <div className="min-w-0">
                  <div className="font-display text-base sm:text-lg uppercase">ZunkTown on YouTube</div>
                  <div className="font-mono text-xs text-[#F2F2ED]/55 group-hover:text-[#0A0A0A]/75">
                    {PERSONAL_INFO.zunkTownHandle}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-current font-mono text-[10px] font-bold uppercase shrink-0">
                  WATCH <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="min-h-[68px] px-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-[#C6FF3E] hover:text-[#0A0A0A] transition-colors group"
              >
                <div>
                  <div className="font-display text-base sm:text-lg uppercase">YouTube · MNAX Studios</div>
                  <div className="font-mono text-xs text-[#F2F2ED]/55 group-hover:text-[#0A0A0A]/75">
                    {PERSONAL_INFO.youtubeHandle}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0" />
              </a>

              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="min-h-[68px] px-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-[#C6FF3E] hover:text-[#0A0A0A] transition-colors group"
              >
                <div>
                  <div className="font-display text-base sm:text-lg uppercase">Instagram · MNAX Studios</div>
                  <div className="font-mono text-xs text-[#F2F2ED]/55 group-hover:text-[#0A0A0A]/75">
                    @{PERSONAL_INFO.instagramHandle}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="min-h-[68px] px-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-[#C6FF3E] hover:text-[#0A0A0A] transition-colors group"
              >
                <div>
                  <div className="font-display text-base sm:text-lg uppercase">LinkedIn</div>
                  <div className="font-mono text-xs text-[#F2F2ED]/55 group-hover:text-[#0A0A0A]/75">
                    Mueez Ahmed
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0" />
              </a>
            </div>
          </MotionReveal>

          {/* Right: Clean Inquiry Form */}
          <MotionReveal delay={0.1} className="lg:col-span-6">
            <div className="bg-[#111111] border border-[#F2F2ED]/12 p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="h-12 w-12 rounded-full mx-auto flex items-center justify-center bg-[#C6FF3E] text-[#0A0A0A]">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl uppercase text-[#F2F2ED]">Message Noted</h3>
                  <p className="text-sm text-[#F2F2ED]/70 max-w-md mx-auto">
                    Thanks for reaching out from <strong>{submittedEmail}</strong>. You can also email{' '}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="underline font-bold text-[#C6FF3E]"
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
                    className="min-h-[42px] px-6 rounded-full bg-[#C6FF3E] hover:bg-[#F2F2ED] text-[#0A0A0A] font-mono text-xs font-bold uppercase cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-[#F2F2ED]/10 pb-3">
                    <h3 className="font-display text-xl uppercase text-[#F2F2ED]">Send a Quick Note</h3>
                    <p className="font-mono text-xs text-[#F2F2ED]/50 mt-0.5">
                      Collaborations, web ideas, or university connect.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="c-name" className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2F2ED]/65">
                        Your Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        placeholder="Ali Khan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#0A0A0A] border border-[#F2F2ED]/18 text-sm text-[#F2F2ED] placeholder:text-[#F2F2ED]/30 focus:outline-none focus:border-[#C6FF3E]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="c-email" className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2F2ED]/65">
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#0A0A0A] border border-[#F2F2ED]/18 text-sm text-[#F2F2ED] placeholder:text-[#F2F2ED]/30 focus:outline-none focus:border-[#C6FF3E]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="c-msg" className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2F2ED]/65">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      placeholder="Tell me what we should build next..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#0A0A0A] border border-[#F2F2ED]/18 text-sm text-[#F2F2ED] placeholder:text-[#F2F2ED]/30 focus:outline-none focus:border-[#C6FF3E] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    onMouseEnter={playHover}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-7 rounded-full bg-[#C6FF3E] hover:bg-[#F2F2ED] text-[#0A0A0A] font-mono text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer"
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
