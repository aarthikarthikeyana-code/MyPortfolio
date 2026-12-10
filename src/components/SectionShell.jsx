import React, { useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Shared premium section wrapper:
 * - Consistent compact vertical rhythm (py-14 lg:py-16)
 * - Wide balanced container (~94% width, 1400px cap)
 * - Numbered section indicator with decorative rail
 * - Animated heading (eyebrow + title + subtitle)
 * - Corner glow accents that fill the edges instead of leaving them empty
 */
export default function SectionShell({
  id,
  index,
  eyebrow,
  title,
  subtitle,
  icon: Icon,
  children,
  className = '',
  headingClassName = '',
  accentSide = 'left',
}) {
  const shellRef = useRef(null);

  return (
    <section
      id={id}
      ref={shellRef}
      className={`relative py-14 lg:py-16 overflow-hidden ${className}`}
    >
      {/* Edge glow accents — fill side space */}
      {accentSide === 'left' && (
        <div className="aura-orb -left-48 top-1/4 w-[26rem] h-[26rem] bg-primary/10 pointer-events-none" />
      )}
      {accentSide === 'right' && (
        <div className="aura-orb -right-48 top-1/4 w-[26rem] h-[26rem] bg-neon/10 pointer-events-none" />
      )}

      <div className="relative w-[94%] max-w-[1400px] mx-auto">
        {/* Decorative rail + section number */}
        <div className="hidden xl:flex absolute -left-10 top-0 items-start gap-3 select-none">
          <span className="font-display text-5xl font-extrabold text-white/[0.06] leading-none">
            {String(index).padStart(2, '0')}
          </span>
        </div>
        <div className="hidden xl:block absolute -left-4 top-2 bottom-10 w-px bg-gradient-to-b from-primary/50 via-neon/20 to-transparent pointer-events-none" />

        {/* Animated heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8 lg:mb-10 ${headingClassName}`}
        >
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-neon tracking-[0.25em]">
                {String(index).padStart(2, '0')}
              </span>
              <span className="h-px w-10 bg-gradient-to-r from-neon to-transparent" />
              {Icon && <Icon className="w-4 h-4 text-primary" />}
              <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {title}
            </h2>
            {subtitle && <p className="text-muted text-sm">{subtitle}</p>}
          </div>
        </motion.div>

        {children}
      </div>
    </section>
  );
}
