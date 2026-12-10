import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Perspective tilt wrapper: card follows the cursor with a subtle 3D rotation
 * and lifts on hover. Disabled for touch / reduced-motion users.
 */
export default function TiltCard({ children, className = '', maxTilt = 8 }) {
  const ref = useRef(null);
  const [transform, setTransform] = useState({ rx: 0, ry: 0 });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMove = (e) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform({ rx: -py * maxTilt, ry: px * maxTilt });
  };

  const reset = () => setTransform({ rx: 0, ry: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
        rotateX: transform.rx,
        rotateY: transform.ry,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
