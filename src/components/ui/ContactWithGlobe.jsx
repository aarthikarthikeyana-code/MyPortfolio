import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Globe, Copy, Check, Send, Linkedin } from 'lucide-react';
import MagneticButton from '../MagneticButton';

const QUICK_MESSAGES = [
  { label: 'Flutter Role', text: 'Hi Aarthi, we have a Flutter Mobile Developer opportunity that matches your profile. Would love to connect!' },
  { label: 'React.js Role', text: 'Hi Aarthi, we are hiring a Frontend React.js Developer and were impressed by your portfolio. Are you available for a quick call?' },
  { label: 'Project Inquiry', text: 'Hi Aarthi, I would like to discuss a mobile/web app project with you. Please share your availability.' },
  { label: 'Say Hi', text: 'Hi Aarthi, loved your portfolio! Let us stay connected.' },
];

/**
 * Lightweight, zero-dependency rotating 3D wireframe Canvas globe.
 * Inspired by @scrollxui/components/contact-with-globe.
 */
function WireframeGlobe({ light }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let angle = 0.6;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h * 0.88;
      const r = Math.min(w * 0.44, h * 1.15);

      const strokeBase = light ? 'rgba(77, 107, 60,' : 'rgba(234, 237, 221,';
      const accentDot = light ? '#4d6b3c' : '#a3c28d';

      // Soft outer halo
      const halo = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r * 1.18);
      halo.addColorStop(0, light ? 'rgba(77, 107, 60, 0.08)' : 'rgba(163, 194, 141, 0.12)');
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Outer silhouette circle
      ctx.strokeStyle = `${strokeBase} 0.34)`;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Latitude rings
      for (let lat = -60; lat <= 60; lat += 20) {
        const phi = (lat * Math.PI) / 180;
        const ry = Math.sin(phi) * r;
        const rr = Math.cos(phi) * r;
        ctx.strokeStyle = `${strokeBase} 0.13)`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(cx, cy - ry, rr, rr * 0.24, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rotating longitude meridians
      const meridians = 12;
      for (let i = 0; i < meridians; i++) {
        const theta = angle + (i / meridians) * Math.PI;
        const rx = Math.cos(theta) * r;
        const front = Math.sin(theta) > 0;
        ctx.strokeStyle = `${strokeBase} ${front ? 0.22 : 0.08})`;
        ctx.lineWidth = front ? 1 : 0.7;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.abs(rx), r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Orbiting pulsing location pin (Salem, India approx)
      const pinTheta = angle * 1.15;
      const px = cx + Math.sin(pinTheta) * r * 0.42;
      const py = cy - r * 0.32;
      const pulse = (Math.sin(angle * 4) + 1) * 0.5;

      ctx.beginPath();
      ctx.arc(px, py, 6 + pulse * 8, 0, Math.PI * 2);
      ctx.fillStyle = light ? 'rgba(77, 107, 60, 0.18)' : 'rgba(163, 194, 141, 0.22)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = accentDot;
      ctx.fill();

      if (!reduceMotion) {
        angle += 0.0045;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [light, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-[210px] sm:h-[240px] pointer-events-none select-none block"
    />
  );
}

/**
 * 21st.dev-inspired "Contact With Globe" (@scrollxui) + live character counter
 * and paper-plane/check submit feedback (@vovalopuh13).
 * Preserves all exact contact details & existing mailto: submission.
 */
export default function ContactWithGlobe({ owner, light }) {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio Inquiry — ${form.name}${form.company ? ` (${form.company})` : ''}`;
    const body = `From: ${form.name}${form.company ? ` | ${form.company}` : ''} (${form.email})\n\n${form.message}`;
    window.location.href = `mailto:${owner.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm({ name: '', company: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4500);
  };

  const maxChars = 500;
  const msgCount = form.message.length;

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 px-5"
      style={{ background: 'var(--bg)' }}
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Centered Header Block (ScrollX UI style) */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full font-mono text-[11px] uppercase tracking-[0.2em] mb-4"
            style={{
              background: 'rgba(122, 154, 101, 0.14)',
              border: '1px solid rgba(122, 154, 101, 0.3)',
              color: 'var(--violet2)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--em)' }} />
            Contact
          </span>
          <h2
            className="font-display text-4xl sm:text-5xl font-black tracking-tight mb-3"
            style={{ color: 'var(--ink)', letterSpacing: '-0.035em' }}
          >
            Let&apos;s Work Together
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Open to Frontend React.js, Flutter Mobile, and UI/UX opportunities. Reach out directly or send a quick note below.
          </p>
        </motion.div>

        {/* Split-Screen 2-Column Layout */}
        <div
          className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            boxShadow: light
              ? '0 24px 60px -30px rgba(21,22,15,0.14)'
              : '0 30px 70px -28px rgba(0,0,0,0.6)',
          }}
        >
          {/* Left Column: Contact Info + Wireframe Globe */}
          <div
            className="lg:col-span-5 flex flex-col justify-between relative overflow-hidden pt-8 sm:pt-10 px-7 sm:px-9"
            style={{
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div className="space-y-6 relative z-10">
              <div>
                <h3 className="font-display text-2xl font-bold mb-2" style={{ color: 'var(--ink)' }}>
                  Get in touch
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {owner.name} · {owner.experience} experience. Typically replies within one business day.
                </p>
              </div>

              {/* Stacked Interactive Contact Rows */}
              <div className="space-y-3">
                {/* Email row with Copy */}
                <div
                  className="group flex items-center gap-3 p-3 rounded-2xl transition-colors"
                  style={{
                    background: 'var(--surface2)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <a
                    href={`mailto:${owner.email}`}
                    className="flex items-center gap-3 flex-1 min-w-0"
                  >
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        color: 'var(--violet2)',
                      }}
                    >
                      <Mail className="w-4 h-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                        Email
                      </span>
                      <span className="block text-sm font-semibold truncate" style={{ color: 'var(--ink)' }}>
                        {owner.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address"
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                    style={{
                      background: copied ? 'rgba(122,154,101,0.2)' : 'var(--surface)',
                      border: '1px solid var(--border)',
                      color: copied ? 'var(--em)' : 'var(--muted)',
                    }}
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Phone row */}
                <a
                  href={`tel:${owner.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3 rounded-2xl transition-transform hover:-translate-y-0.5"
                  style={{
                    background: 'var(--surface2)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      color: 'var(--amber)',
                    }}
                  >
                    <Phone className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                      Phone
                    </span>
                    <span className="block text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                      {owner.phone}
                    </span>
                  </span>
                </a>

                {/* Location row */}
                <div
                  className="flex items-center gap-3 p-3 rounded-2xl"
                  style={{
                    background: 'var(--surface2)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      color: 'var(--violet2)',
                    }}
                  >
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                      Location
                    </span>
                    <span className="block text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                      {owner.location}
                    </span>
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={owner.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors"
                  style={{
                    background: 'var(--surface2)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink2)',
                  }}
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
                {owner.linkedin && (
                  <a
                    href={owner.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors"
                    style={{
                      background: 'var(--surface2)',
                      border: '1px solid var(--border)',
                      color: 'var(--ink2)',
                    }}
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                )}
                <a
                  href={owner.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors"
                  style={{
                    background: 'var(--surface2)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink2)',
                  }}
                >
                  <Globe className="w-3.5 h-3.5" />
                  Portfolio
                </a>
              </div>
            </div>

            {/* Rotating Wireframe Globe peeking from bottom */}
            <div className="mt-4 -mx-7 sm:-mx-9">
              <WireframeGlobe light={light} />
            </div>
          </div>

          {/* Right Column: Elevated Form Card */}
          <div
            className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center"
            style={{
              borderLeft: '1px solid var(--border)',
              background: light ? '#fbfbf6' : 'rgba(24, 29, 26, 0.35)',
            }}
          >
            <div className="mb-6">
              <h3 className="font-display text-2xl font-bold mb-1" style={{ color: 'var(--ink)' }}>
                Send a message
              </h3>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Pick a quick template or write your message below.
              </p>
            </div>

            {/* Dotted Separator (ScrollX UI signature detail) */}
            <div
              className="w-full mb-6"
              style={{ borderTop: '1px dotted var(--border)' }}
            />

            {/* Quick-Fill Recruiter Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {QUICK_MESSAGES.map((tpl) => {
                const active = form.message === tpl.text;
                return (
                  <motion.button
                    key={tpl.label}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setForm((f) => ({ ...f, message: tpl.text }))}
                    className="text-[11px] font-semibold px-3 py-1.5 rounded-full transition-colors"
                    style={{
                      background: active ? '#eaeddd' : 'var(--surface2)',
                      color: active ? '#15160f' : 'var(--ink2)',
                      border: `1px solid ${active ? '#eaeddd' : 'var(--border)'}`,
                    }}
                  >
                    {tpl.label}
                  </motion.button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* 2-Column Top Row: FULL NAME | COMPANY */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] mb-2"
                    style={{ color: 'var(--muted)' }}
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="inp w-full"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] mb-2"
                    style={{ color: 'var(--muted)' }}
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder="Company or team (optional)"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="inp w-full"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] mb-2"
                  style={{ color: 'var(--muted)' }}
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="inp w-full"
                />
              </div>

              {/* Message with Live Character Counter */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: 'var(--muted)' }}
                  >
                    Message
                  </label>
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: msgCount > 450 ? 'var(--amber)' : 'var(--muted2)' }}
                  >
                    {msgCount}/{maxChars}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  maxLength={maxChars}
                  placeholder="Role details, project scope, or just say hello..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="inp w-full resize-none"
                />
              </div>

              {/* Animated Submit Button (Paper Plane -> Checkmark) */}
              <MagneticButton className="w-full" strength={8}>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn btn-v w-full justify-center rounded-xl py-3.5 text-sm overflow-hidden relative"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {sent ? (
                      <motion.span
                        key="sent"
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -16, opacity: 0 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        Opening your mail client
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ y: -16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 16, opacity: 0 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        Submit Inquiry
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </MagneticButton>

              <p className="font-mono text-[10px] text-center" style={{ color: 'var(--muted2)' }}>
                Opens your default email client · no data stored on server
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
