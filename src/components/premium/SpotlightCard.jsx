import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * 21st.dev-inspired White Glassmorphic Spotlight Card with subtle cursor spotlight & 3D tilt.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(37, 99, 235, 0.09)',
  tilt = true,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 50, active: false, rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (!ref.current || e.pointerType === 'touch') return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = (x - 50) / 50;
    const ny = (y - 50) / 50;
    setPos({
      x,
      y,
      active: true,
      rx: tilt && !reduceMotion ? -ny * 4 : 0,
      ry: tilt && !reduceMotion ? nx * 4 : 0,
    });
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false, rx: 0, ry: 0 }))}
      animate={{ rotateX: pos.rx, rotateY: pos.ry }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{ transformStyle: 'preserve-3d' }}
      className={`gradient-border-card relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_18px_45px_-22px_rgba(15,23,42,0.12)] transition-shadow duration-300 hover:shadow-[0_28px_65px_-20px_rgba(37,99,235,0.16)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
