import React from 'react';
import { motion } from 'framer-motion';

/**
 * Premium SVG female developer illustration matching the reference.
 * Young woman sitting cross-legged, purple hoodie, laptop, long dark hair.
 * Surrounded by: orbital rings, floating tech cards, particles, neon platform.
 */
export default function DeveloperIllustration({ isMobile }) {
  const size = isMobile ? 320 : 440;

  const techCards = [
    { label: 'Flutter',  icon: '📱', color: '#7028F5', x: isMobile ? -20 : -30, y: isMobile ? 60 : 80,   delay: 0 },
    { label: 'React.js', icon: '⚛️',  color: '#176BFF', x: isMobile ? 180 : 260, y: isMobile ? 50 : 60,   delay: 0.4 },
    { label: 'Python',   icon: '🐍', color: '#00D9E8', x: isMobile ? -15 : -25, y: isMobile ? 220 : 300,  delay: 0.8 },
    { label: 'Android',  icon: '🤖', color: '#F45BDA', x: isMobile ? 190 : 268, y: isMobile ? 220 : 300,  delay: 1.2 },
  ];

  const holoPanels = [
    { text: '< Flutter />', color: '#7028F5', x: isMobile ? 10 : 20,  y: isMobile ? 10 : 10,  delay: 0.3 },
    { text: 'API ✓',        color: '#00D9E8', x: isMobile ? 190 : 270, y: isMobile ? 150 : 190, delay: 0.9 },
    { text: 'React.js',     color: '#176BFF', x: isMobile ? 10 : 15,  y: isMobile ? 290 : 400, delay: 0.6 },
  ];

  return (
    <div className="relative flex items-center justify-center select-none"
      style={{ width: size + 80, height: size + 100, margin: '0 auto' }}>

      {/* ── Soft glow blobs ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width: size * 0.9, height: size * 0.9, background: 'radial-gradient(circle, rgba(112,40,245,0.22) 0%, rgba(244,91,218,0.12) 50%, transparent 70%)', filter: 'blur(40px)' }} />
        <div className="absolute rounded-full"
          style={{ width: size * 0.5, height: size * 0.5, top: '5%', right: '5%', background: 'radial-gradient(circle, rgba(0,217,232,0.18) 0%, transparent 70%)', filter: 'blur(30px)' }} />
        <div className="absolute rounded-full"
          style={{ width: size * 0.4, height: size * 0.4, bottom: '10%', left: '5%', background: 'radial-gradient(circle, rgba(23,107,255,0.15) 0%, transparent 70%)', filter: 'blur(30px)' }} />
      </div>

      {/* ── Orbital rings ── */}
      <div className="absolute top-1/2 left-1/2 pointer-events-none"
        style={{ transform: 'translate(-50%, -52%)' }}>
        {/* Ring 1 – outer */}
        <motion.div className="absolute rounded-full"
          style={{ width: size * 1.1, height: size * 1.1, top: -(size * 1.1) / 2, left: -(size * 1.1) / 2, border: '2px solid', borderColor: 'rgba(112,40,245,0.28)', boxShadow: '0 0 30px rgba(112,40,245,0.08)' }}
          animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }} />
        {/* Ring 2 – tilted */}
        <motion.div className="absolute rounded-full"
          style={{ width: size * 0.95, height: size * 0.95, top: -(size * 0.95) / 2, left: -(size * 0.95) / 2, border: '1.5px dashed', borderColor: 'rgba(244,91,218,0.35)', transform: 'rotateX(60deg)' }}
          animate={{ rotate: -360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }} />
        {/* Ring 3 – inner glow */}
        <motion.div className="absolute rounded-full"
          style={{ width: size * 0.78, height: size * 0.78, top: -(size * 0.78) / 2, left: -(size * 0.78) / 2, border: '1px solid', borderColor: 'rgba(0,217,232,0.3)', boxShadow: '0 0 20px rgba(0,217,232,0.08)' }}
          animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} />

        {/* Orbital glowing dots */}
        {[
          { color: '#7028F5', r: size * 0.55, duration: 22, offset: 0 },
          { color: '#F45BDA', r: size * 0.55, duration: 22, offset: -7.3 },
          { color: '#00D9E8', r: size * 0.47, duration: 16, offset: 0 },
          { color: '#176BFF', r: size * 0.47, duration: 16, offset: -5.3 },
        ].map(({ color, r, duration, offset }, i) => (
          <motion.div key={i} className="absolute rounded-full"
            style={{ width: 10, height: 10, top: -5, left: -5, background: color, boxShadow: `0 0 14px 4px ${color}60` }}
            animate={{ rotate: 360 }}
            transition={{ duration, repeat: Infinity, ease: 'linear', delay: offset }}
            transformTemplate={({ rotate }) => `rotate(${rotate}) translateX(${r}px) rotate(-${rotate})`} />
        ))}
      </div>

      {/* ── SVG Developer character ── */}
      <motion.div className="relative z-10"
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}>
          <svg viewBox="0 0 400 480" width={size} height={size * 1.1} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="bgGlow" cx="50%" cy="60%" r="50%">
                <stop offset="0%" stopColor="#7028F5" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#F45BDA" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hoodie" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7028F5" />
                <stop offset="100%" stopColor="#5B21B6" />
              </linearGradient>
              <linearGradient id="hoodieShade" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6D28D9" />
                <stop offset="100%" stopColor="#4C1D95" />
              </linearGradient>
              <linearGradient id="jeans" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id="laptop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C4B5FD" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
              <linearGradient id="screen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0F0C29" />
                <stop offset="50%" stopColor="#302B63" />
                <stop offset="100%" stopColor="#24243E" />
              </linearGradient>
              <linearGradient id="platform" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7028F5" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#00D9E8" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#F45BDA" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="skin" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF8A" />
                <stop offset="100%" stopColor="#F59E6B" />
              </linearGradient>
              <linearGradient id="hair" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1F1A26" />
                <stop offset="100%" stopColor="#3B2C4A" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="softShadow">
                <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#7028F5" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Background soft glow */}
            <ellipse cx="200" cy="300" rx="180" ry="140" fill="url(#bgGlow)" />

            {/* ── Neon platform ── */}
            <ellipse cx="200" cy="420" rx="130" ry="22" fill="url(#platform)" filter="url(#glow)" opacity="0.9" />
            <ellipse cx="200" cy="420" rx="100" ry="14" fill="rgba(0,217,232,0.3)" filter="url(#glow)" />
            <ellipse cx="200" cy="420" rx="60" ry="8" fill="rgba(255,255,255,0.5)" />

            {/* ── Platform glow lines ── */}
            <line x1="80" y1="420" x2="130" y2="420" stroke="#7028F5" strokeWidth="1.5" opacity="0.6" filter="url(#glow)" />
            <line x1="270" y1="420" x2="320" y2="420" stroke="#00D9E8" strokeWidth="1.5" opacity="0.6" filter="url(#glow)" />

            {/* ── Body: sitting cross-legged ── */}
            <g filter="url(#softShadow)">
              {/* Left leg */}
              <path d="M 130 340 Q 110 380 100 400 Q 95 410 115 415 Q 135 418 150 400 Q 165 380 160 350 Z" fill="url(#jeans)" />
              {/* Right leg */}
              <path d="M 270 340 Q 290 380 300 400 Q 305 410 285 415 Q 265 418 250 400 Q 235 380 240 350 Z" fill="url(#jeans)" />
              {/* Jeans overlap/cross */}
              <path d="M 155 360 Q 165 370 200 372 Q 235 370 245 360 Q 240 390 230 405 Q 215 415 200 416 Q 185 415 170 405 Q 160 390 155 360 Z" fill="url(#jeans)" />

              {/* Shoes */}
              <ellipse cx="108" cy="416" rx="26" ry="12" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
              <ellipse cx="292" cy="416" rx="26" ry="12" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
              {/* Shoe accent */}
              <path d="M 90 413 Q 100 408 115 410" stroke="#CBD5E1" strokeWidth="1.5" fill="none" />
              <path d="M 310 413 Q 300 408 285 410" stroke="#CBD5E1" strokeWidth="1.5" fill="none" />

              {/* Hoodie body */}
              <path d="M 120 230 Q 100 260 95 310 Q 92 345 110 355 Q 150 365 200 365 Q 250 365 290 355 Q 308 345 305 310 Q 300 260 280 230 Q 260 215 200 212 Q 140 215 120 230 Z" fill="url(#hoodie)" />
              {/* Hoodie shade */}
              <path d="M 120 230 Q 110 250 108 280 Q 125 265 145 258 Q 160 255 170 258 L 165 212 Q 140 215 120 230 Z" fill="url(#hoodieShade)" opacity="0.5" />
              <path d="M 280 230 Q 290 250 292 280 Q 275 265 255 258 Q 240 255 230 258 L 235 212 Q 260 215 280 230 Z" fill="url(#hoodieShade)" opacity="0.5" />

              {/* Hoodie kangaroo pocket */}
              <path d="M 165 295 Q 165 320 200 322 Q 235 320 235 295 Q 220 290 200 290 Q 180 290 165 295 Z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

              {/* Hoodie code symbol &#60;/&#62; */}
              <text x="186" y="314" fontFamily="monospace" fontSize="13" fill="rgba(255,255,255,0.65)" fontWeight="bold">{'</>'}</text>

              {/* Arms */}
              {/* Left arm */}
              <path d="M 120 240 Q 90 265 85 300 Q 82 320 100 325 Q 115 328 125 310 Q 135 290 140 265 Z" fill="url(#hoodie)" />
              {/* Right arm */}
              <path d="M 280 240 Q 310 265 315 300 Q 318 320 300 325 Q 285 328 275 310 Q 265 290 260 265 Z" fill="url(#hoodie)" />

              {/* Hands */}
              <ellipse cx="90" cy="328" rx="16" ry="12" fill="url(#skin)" />
              <ellipse cx="310" cy="328" rx="16" ry="12" fill="url(#skin)" />
            </g>

            {/* ── Laptop ── */}
            <g>
              {/* Laptop base */}
              <path d="M 140 340 Q 140 335 200 332 Q 260 335 260 340 L 258 360 Q 258 368 200 370 Q 142 368 142 360 Z" fill="#D1D5DB" />
              {/* Laptop keyboard */}
              <path d="M 148 342 Q 148 338 200 336 Q 252 338 252 342 L 250 358 Q 250 362 200 363 Q 150 362 150 358 Z" fill="#9CA3AF" />

              {/* Laptop screen / lid */}
              <path d="M 148 265 L 148 335 Q 148 338 200 338 Q 252 338 252 335 L 252 265 Q 252 258 200 256 Q 148 258 148 265 Z" fill="url(#laptop)" />
              {/* Screen display */}
              <path d="M 155 268 L 155 332 Q 155 334 200 334 Q 245 334 245 332 L 245 268 Q 245 263 200 262 Q 155 263 155 268 Z" fill="url(#screen)" />

              {/* Code on screen */}
              <text x="162" y="282" fontFamily="monospace" fontSize="8" fill="#7C3AED">{'import Flutter'}</text>
              <text x="162" y="295" fontFamily="monospace" fontSize="8" fill="#06B6D4">{'void main() {'}</text>
              <text x="168" y="307" fontFamily="monospace" fontSize="8" fill="#34D399">{'  runApp(App);'}</text>
              <text x="162" y="319" fontFamily="monospace" fontSize="8" fill="#06B6D4">{'}'}</text>

              {/* Screen glow */}
              <path d="M 155 268 L 155 332 Q 155 334 200 334 Q 245 334 245 332 L 245 268 Q 245 263 200 262 Q 155 263 155 268 Z" fill="rgba(124,58,237,0.08)" />
            </g>

            {/* ── Neck ── */}
            <rect x="186" y="175" width="28" height="40" rx="10" fill="url(#skin)" />

            {/* ── Head ── */}
            <g>
              {/* Hair back */}
              <ellipse cx="200" cy="130" rx="62" ry="68" fill="url(#hair)" />
              {/* Long hair sides */}
              <path d="M 140 120 Q 128 160 132 200 Q 134 220 142 225 Q 148 215 148 195 Q 148 170 148 148 Z" fill="url(#hair)" />
              <path d="M 260 120 Q 272 160 268 200 Q 266 220 258 225 Q 252 215 252 195 Q 252 170 252 148 Z" fill="url(#hair)" />
              {/* Hair flowing down */}
              <path d="M 138 190 Q 130 230 134 260 Q 136 275 145 272 Q 150 268 148 250 Q 146 230 148 210 Z" fill="url(#hair)" />
              <path d="M 262 190 Q 270 230 266 260 Q 264 275 255 272 Q 250 268 252 250 Q 254 230 252 210 Z" fill="url(#hair)" />

              {/* Face */}
              <ellipse cx="200" cy="140" rx="50" ry="56" fill="url(#skin)" />

              {/* Hair top / fringe */}
              <path d="M 150 108 Q 160 85 200 82 Q 240 85 250 108 Q 240 100 200 98 Q 160 100 150 108 Z" fill="url(#hair)" />
              <path d="M 148 118 Q 155 90 185 86 Q 175 100 170 115 Z" fill="url(#hair)" />
              <path d="M 252 118 Q 245 90 215 86 Q 225 100 230 115 Z" fill="url(#hair)" />

              {/* Eyes */}
              <ellipse cx="182" cy="138" rx="9" ry="10" fill="white" />
              <ellipse cx="218" cy="138" rx="9" ry="10" fill="white" />
              <ellipse cx="184" cy="139" rx="6" ry="7" fill="#2D1B69" />
              <ellipse cx="220" cy="139" rx="6" ry="7" fill="#2D1B69" />
              <ellipse cx="186" cy="137" rx="2.5" ry="2.5" fill="white" />
              <ellipse cx="222" cy="137" rx="2.5" ry="2.5" fill="white" />
              {/* Eyelashes */}
              <path d="M 173 131 Q 182 128 191 131" stroke="#1F1A26" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M 209 131 Q 218 128 227 131" stroke="#1F1A26" strokeWidth="2" fill="none" strokeLinecap="round" />

              {/* Eyebrows */}
              <path d="M 173 125 Q 182 120 191 123" stroke="#2D1B69" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 209 123 Q 218 120 227 125" stroke="#2D1B69" strokeWidth="2.5" fill="none" strokeLinecap="round" />

              {/* Nose */}
              <path d="M 200 148 Q 203 158 208 162 Q 203 166 200 164 Q 197 166 192 162 Q 197 158 200 148 Z" fill="rgba(245,158,107,0.6)" />

              {/* Smile */}
              <path d="M 186 173 Q 200 183 214 173" stroke="#D97706" strokeWidth="2.5" fill="none" strokeLinecap="round" />

              {/* Cheek blush */}
              <ellipse cx="174" cy="162" rx="12" ry="8" fill="rgba(248,113,113,0.2)" />
              <ellipse cx="226" cy="162" rx="12" ry="8" fill="rgba(248,113,113,0.2)" />

              {/* Hoodie hood */}
              <path d="M 148 180 Q 140 215 142 230 Q 160 215 165 210 Q 162 192 158 178 Z" fill="url(#hoodie)" opacity="0.9" />
              <path d="M 252 180 Q 260 215 258 230 Q 240 215 235 210 Q 238 192 242 178 Z" fill="url(#hoodie)" opacity="0.9" />
            </g>

            {/* ── Earring ── */}
            <circle cx="150" cy="155" r="4" fill="#F45BDA" opacity="0.9" filter="url(#glow)" />
            <circle cx="250" cy="155" r="4" fill="#F45BDA" opacity="0.9" filter="url(#glow)" />

            {/* ── Floating code snippets around character ── */}
            <g opacity="0.7">
              <rect x="38" y="195" width="90" height="30" rx="8" fill="rgba(112,40,245,0.12)" stroke="rgba(112,40,245,0.3)" strokeWidth="1" />
              <text x="45" y="208" fontFamily="monospace" fontSize="8" fill="#7028F5">{'setState({'}</text>
              <text x="45" y="219" fontFamily="monospace" fontSize="8" fill="#7028F5">{'  build: true'}</text>
            </g>
            <g opacity="0.6">
              <rect x="272" y="175" width="90" height="30" rx="8" fill="rgba(0,217,232,0.12)" stroke="rgba(0,217,232,0.3)" strokeWidth="1" />
              <text x="279" y="188" fontFamily="monospace" fontSize="8" fill="#00D9E8">{'@override'}</text>
              <text x="279" y="199" fontFamily="monospace" fontSize="8" fill="#00D9E8">{'Widget build'}</text>
            </g>

            {/* ── Sparkle decorations ── */}
            {[
              { cx: 60,  cy: 100, r: 5, color: '#7028F5' },
              { cx: 340, cy: 85,  r: 4, color: '#F45BDA' },
              { cx: 320, cy: 240, r: 3, color: '#00D9E8' },
              { cx: 55,  cy: 290, r: 4, color: '#176BFF' },
              { cx: 350, cy: 350, r: 3, color: '#7028F5' },
              { cx: 40,  cy: 390, r: 3, color: '#F45BDA' },
            ].map(({ cx, cy, r, color }, i) => (
              <g key={i} filter="url(#glow)">
                <circle cx={cx} cy={cy} r={r} fill={color} opacity="0.8" />
                <line x1={cx - r * 2.5} y1={cy} x2={cx + r * 2.5} y2={cy} stroke={color} strokeWidth="1.2" opacity="0.5" />
                <line x1={cx} y1={cy - r * 2.5} x2={cx} y2={cy + r * 2.5} stroke={color} strokeWidth="1.2" opacity="0.5" />
              </g>
            ))}
          </svg>
        </motion.div>
      </motion.div>

      {/* ── Floating tech cards ── */}
      {techCards.map(({ label, icon, color, x, y, delay }, i) => (
        <motion.div key={label}
          className="absolute z-20 flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{
            left: x + 40,
            top:  y + 20,
            background: 'rgba(255,255,255,0.88)',
            backdropFilter: 'blur(14px)',
            border: `1.5px solid ${color}35`,
            boxShadow: `0 4px 24px ${color}22, 0 0 0 1px ${color}10`,
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { delay: delay + 0.6, duration: 0.5 },
            scale:   { delay: delay + 0.6, duration: 0.5 },
            y: { delay, duration: 3.5 + i * 0.3, repeat: Infinity, ease: 'easeInOut' },
          }}>
          <span className="text-base">{icon}</span>
          <span className="text-xs font-bold" style={{ color }}>{label}</span>
        </motion.div>
      ))}

      {/* ── Holographic code panels ── */}
      {holoPanels.map(({ text, color, x, y, delay }) => (
        <motion.div key={text}
          className="absolute z-20 px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold hidden sm:block"
          style={{
            left: x + 40, top: y + 20,
            background: `${color}18`,
            border: `1px solid ${color}40`,
            color,
            backdropFilter: 'blur(8px)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { delay: delay + 1, duration: 0.6 },
            y: { delay, duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}>
          {text}
        </motion.div>
      ))}

      {/* ── Animated particles ── */}
      {[...Array(10)].map((_, i) => {
        const cols = ['#7028F5','#F45BDA','#176BFF','#00D9E8'];
        return (
          <motion.div key={i} className="absolute rounded-full pointer-events-none hidden sm:block"
            style={{
              width: `${4 + (i % 4) * 2}px`, height: `${4 + (i % 4) * 2}px`,
              background: cols[i % 4],
              opacity: 0.55,
              top:  `${5 + (i * 9.3) % 85}%`,
              left: `${3 + (i * 13.7) % 92}%`,
            }}
            animate={{ y: [0, -(12 + i * 3), 0], opacity: [0.4, 0.85, 0.4] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.28 }} />
        );
      })}
    </div>
  );
}
