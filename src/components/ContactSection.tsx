import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { MotionReveal } from './MotionReveal';
import { TiltCard } from './TiltCard';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setSubmittedEmail(formData.email);
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 bg-[#f6f5f1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details & Links */}
          <MotionReveal className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-blue-700">Contact</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1015] tracking-tight">
                Get in Touch
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Open to connecting, collaborating on web development using AI, or discussing software engineering projects.
              </p>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-2 shadow-sm shadow-zinc-900/5">
              <div className="text-xs text-zinc-500">Direct Email</div>
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono text-sm font-semibold text-[#0e1015] hover:text-blue-700 truncate min-w-0"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0e1015] hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl divide-y divide-zinc-100 shadow-sm shadow-zinc-900/5">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[58px] flex items-center justify-between p-4 hover:bg-[#f6f5f1] transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-[#0e1015]">LinkedIn</div>
                  <div className="text-xs text-zinc-500">Mueez Ahmed</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>

              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[58px] flex items-center justify-between p-4 hover:bg-[#f6f5f1] transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-[#0e1015]">YouTube · {PERSONAL_INFO.youtubeName}</div>
                  <div className="text-xs text-zinc-500 font-mono">{PERSONAL_INFO.youtubeHandle}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>

              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[58px] flex items-center justify-between p-4 hover:bg-[#f6f5f1] transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-[#0e1015]">Instagram · {PERSONAL_INFO.instagramName}</div>
                  <div className="text-xs text-zinc-500 font-mono">@{PERSONAL_INFO.instagramHandle}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>
            </div>
          </MotionReveal>

          {/* Right Column: Clean Inquiry Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <TiltCard maxTilt={3} glareColor="rgba(29, 78, 216, 0.05)" className="rounded-xl">
              <div className="bg-white border border-zinc-200 rounded-xl p-5 sm:p-8 shadow-sm shadow-zinc-900/5">
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-11 h-11 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center mx-auto text-blue-700">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0e1015]">
                      Inquiry Recorded
                    </h3>
                    <p className="text-sm text-zinc-600 max-w-md mx-auto">
                      Thank you for reaching out. Your note from{' '}
                      <span className="font-semibold text-[#0e1015]">{submittedEmail}</span> has been noted, or you can email{' '}
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="underline text-blue-700">
                        {PERSONAL_INFO.email}
                      </a>{' '}
                      directly.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="min-h-[42px] px-4 py-2 bg-[#0e1015] hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="border-b border-zinc-100 pb-4">
                      <h3 className="font-display text-lg font-bold text-[#0e1015]">
                        Send a Message
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Share project details or questions below.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-700">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Ali Khan"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#f6f5f1] border border-zinc-200 rounded-lg text-sm text-[#0e1015] placeholder:text-zinc-400 focus:outline-none focus:border-blue-700 transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-700">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#f6f5f1] border border-zinc-200 rounded-lg text-sm text-[#0e1015] placeholder:text-zinc-400 focus:outline-none focus:border-blue-700 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-zinc-700">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        placeholder="Tell me about your website idea or inquiry..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#f6f5f1] border border-zinc-200 rounded-lg text-sm text-[#0e1015] placeholder:text-zinc-400 focus:outline-none focus:border-blue-700 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#0e1015] hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </TiltCard>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
