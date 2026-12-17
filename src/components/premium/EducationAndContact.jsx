import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Github,
  Send,
  Copy,
  Check,
  MessageCircle,
  Download,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import MagneticButton from '../MagneticButton';

export default function EducationAndContact({ owner, education }) {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio Inquiry — ${form.name}`;
    const body = `From: ${form.name} (${form.email})\n\n${form.message}`;
    window.location.href = `mailto:${owner.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <>
      {/* ═══ EDUCATION ═══════════════════════════════════════ */}
      <section id="education" className="py-20 sm:py-24 bg-[#FAFAFF]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard className="p-7 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6875F5]/15 via-[#A78BFA]/15 to-[#55DDE0]/20 border border-[#A78BFA]/35 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-7 h-7 text-[#6875F5]" />
                  </div>
                  <div>
                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6875F5] mb-1">
                      Education
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#20243A]">
                      {education.degree}
                    </h2>
                    <p className="text-sm sm:text-base text-[#525870] mt-1">{education.institution}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-center">
                  <span className="px-4 py-2 rounded-full bg-white border border-[#A78BFA]/30 text-xs sm:text-sm font-bold text-[#20243A]">
                    {education.year}
                  </span>
                  <span className="px-4 py-2 rounded-full bg-gradient-to-r from-[#6875F5]/12 to-[#55DDE0]/18 border border-[#6875F5]/30 text-xs sm:text-sm font-bold text-[#20243A]">
                    {education.score}
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>

      {/* ═══ CONTACT SECTION ═════════════════════════════════ */}
      <section id="contact" className="relative py-24 sm:py-32 bg-white border-t border-indigo-100/70 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-[440px] h-[440px] rounded-full blur-3xl opacity-35"
          style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.35), rgba(85,221,224,0.25), transparent 70%)' }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAFAFF] border border-[#A78BFA]/35 text-xs font-semibold text-[#6875F5] shadow-sm mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#6875F5] to-[#FF9B9B]" />
              Get In Touch
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#20243A] mb-4">
              Have an Idea? <span className="aurora-text">Let&apos;s Build Something Amazing.</span>
            </h2>
            <p className="text-base text-[#525870]">
              Open to Flutter Mobile Application Developer, React.js / MERN Stack Developer, and UI/UX Design opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Info Card */}
            <div className="lg:col-span-5">
              <SpotlightCard tilt={false} className="p-7 sm:p-8 h-full flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-slate-950">{owner.name}</h3>

                  {/* Email */}
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                    <a
                      href={`mailto:${owner.email}`}
                      className="flex items-center gap-3 flex-1 min-w-0"
                    >
                      <span className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/70 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-blue-600" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Email
                        </span>
                        <span className="block text-sm font-semibold text-slate-900 truncate">
                          {owner.email}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600 hover:bg-blue-50 shrink-0"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Phone */}
                  <a
                    href={`tel:${owner.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-blue-300 transition-colors"
                  >
                    <span className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-200/70 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-violet-600" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Phone
                      </span>
                      <span className="block text-sm font-semibold text-slate-900">{owner.phone}</span>
                    </span>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                    <span className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200/70 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-cyan-600" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Location
                      </span>
                      <span className="block text-sm font-semibold text-slate-900">{owner.location}</span>
                    </span>
                  </div>
                </div>

                {/* Quick Actions: WhatsApp, GitHub, Resume */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={owner.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                  <a
                    href={owner.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={owner.resumeUrl}
                    download={owner.resumeFileName}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 hover:border-blue-500 text-slate-800 text-xs font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Resume PDF
                  </a>
                </div>
              </SpotlightCard>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <SpotlightCard tilt={false} className="p-7 sm:p-9 h-full">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Jane Doe"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="jane@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 mb-1.5">
                      Project or Role Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell me about your mobile app, web project, or role..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <MagneticButton>
                      <button
                        type="submit"
                        className="btn-aurora inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </button>
                    </MagneticButton>
                    {sent && (
                      <span className="text-xs font-semibold text-[#6875F5]">
                        Opening your email client to send message...
                      </span>
                    )}
                  </div>
                </form>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
