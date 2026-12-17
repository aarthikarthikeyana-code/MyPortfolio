import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, MessageSquare, CheckCircle2 } from 'lucide-react';
import MagneticButton from '../MagneticButton';
import Hero3DWorkspace from './Hero3DWorkspace';

const EASE = [0.22, 1, 0.36, 1];

export default function HeroSection({ owner }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center bg-white bg-white-grid pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Subtle Apple-inspired radial ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 78% 28%, rgba(37, 99, 235, 0.07), transparent 65%), radial-gradient(ellipse 50% 45% at 18% 82%, rgba(124, 58, 237, 0.06), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span>Available for Opportunities · {owner.location}</span>
            </motion.div>

            <div className="space-y-3">
              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-950 leading-[1.05] tracking-[-0.035em]"
              >
                {owner.headline}
                <span className="block mt-2 bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  {owner.subHeadline}
                </span>
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                className="text-sm sm:text-base font-semibold text-slate-700"
              >
                {owner.title}
              </motion.p>
            </div>

            {/* 4 Highlight Pills */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl"
            >
              {owner.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>

            {/* Magnetic CTA Buttons */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-slate-950 hover:bg-blue-600 transition-colors shadow-[0_14px_30px_-10px_rgba(37,99,235,0.45)]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={owner.resumeUrl}
                  download={owner.resumeFileName}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-900 bg-white border border-slate-200 hover:border-blue-500 hover:text-blue-600 transition-colors shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-violet-700 bg-violet-50 border border-violet-200/80 hover:bg-violet-100 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Let&apos;s Connect</span>
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right 3D Interactive Digital Workspace */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="lg:col-span-6"
          >
            <Hero3DWorkspace />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
