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
    <section id="experience" className="py-24 sm:py-32 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-blue-600 shadow-sm mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            Professional Experience
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-950 mb-3">
            Career Timeline
          </h2>
          <p className="text-base text-slate-600">
            4 Years 3 Months of hands-on mobile, frontend, and full-stack product delivery.
          </p>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12 space-y-8">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-slate-200"
          />
          {/* Scroll-animated gradient line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduceMotion ? 1 : scaleY, transformOrigin: 'top' }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-600 via-violet-600 to-cyan-500"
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
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[25px] sm:-left-[37px] top-7 w-3.5 h-3.5 rounded-full border-2 border-white ${
                  item.current
                    ? 'bg-blue-600 ring-4 ring-blue-100 shadow-[0_0_12px_rgba(37,99,235,0.5)]'
                    : 'bg-violet-600 ring-4 ring-slate-100'
                }`}
              />

              <SpotlightCard tilt={false} className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-blue-600 mt-0.5">{item.company}</p>
                  </div>
                  <span
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold border ${
                      item.current
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {item.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-700"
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
