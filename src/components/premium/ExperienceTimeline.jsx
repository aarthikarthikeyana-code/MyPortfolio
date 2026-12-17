import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function ExperienceTimeline({ experience }) {
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 70%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });

  return (
    <section id="experience" className="py-24 sm:py-32 bg-white border-y border-indigo-100/70">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAFAFF] border border-[#A78BFA]/35 text-xs font-semibold text-[#6875F5] shadow-sm mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            Professional Experience
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#20243A] mb-3">
            Career <span className="aurora-text">Timeline</span>
          </h2>
          <p className="text-base text-[#525870]">
            4 Years 3 Months of hands-on mobile, frontend, and full-stack product delivery.
          </p>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12 space-y-8">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-indigo-100"
          />
          {/* Scroll-animated Aurora Prism gradient line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduceMotion ? 1 : scaleY, transformOrigin: 'top' }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#6875F5] via-[#A78BFA] via-[#55DDE0] to-[#FF9B9B]"
          />

          {experience.map((item, idx) => (
            <motion.div
              key={`${item.company}-${item.period}`}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="relative"
            >
              {/* Gradient Timeline Indicator */}
              <span
                aria-hidden="true"
                className={`absolute -left-[25px] sm:-left-[37px] top-7 w-3.5 h-3.5 rounded-full border-2 border-white ${
                  item.current
                    ? 'bg-gradient-to-r from-[#6875F5] to-[#55DDE0] ring-4 ring-[#A78BFA]/25 shadow-[0_0_14px_rgba(104,117,245,0.5)]'
                    : 'bg-gradient-to-r from-[#A78BFA] to-[#FF9B9B] ring-4 ring-indigo-50'
                }`}
              />

              <SpotlightCard tilt={false} className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#20243A]">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-[#6875F5] mt-0.5">{item.company}</p>
                  </div>
                  <span
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold border ${
                      item.current
                        ? 'bg-gradient-to-r from-[#6875F5]/10 to-[#55DDE0]/15 text-[#20243A] border-[#6875F5]/30'
                        : 'bg-[#FAFAFF] text-[#525870] border-[#A78BFA]/25'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {item.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2.5 text-sm text-[#525870] leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#6875F5] shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-indigo-100/70 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-[#FAFAFF] border border-[#A78BFA]/25 text-[11px] font-semibold text-[#20243A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
