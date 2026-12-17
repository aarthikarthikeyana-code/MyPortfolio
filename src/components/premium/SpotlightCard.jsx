import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Aurora Prism Iridescent Glass Spotlight Card with soft lavender-cyan border & subtle 3D tilt.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(167, 139, 250, 0.14)',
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
      className={`gradient-border-card relative overflow-hidden rounded-3xl shadow-[0_20px_50px_-22px_rgba(104,117,245,0.14)] transition-shadow duration-300 hover:shadow-[0_28px_65px_-18px_rgba(167,139,250,0.22)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}% ${pos.y}%, ${spotlightColor}, rgba(85, 221, 224, 0.08) 45%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
