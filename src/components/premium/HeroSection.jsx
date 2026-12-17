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
      className="relative min-h-[100svh] flex items-center bg-[#FAFAFF] bg-pearl-grid pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Animated Aurora Gradients in Hero Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-45 animate-aurora"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.36), transparent 68%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 w-[560px] h-[560px] rounded-full blur-3xl opacity-40 animate-aurora"
        style={{ background: 'radial-gradient(circle, rgba(85,221,224,0.34), transparent 68%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/3 w-[480px] h-[480px] rounded-full blur-3xl opacity-35"
        style={{ background: 'radial-gradient(circle, rgba(255,155,155,0.32), transparent 68%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#A78BFA]/35 text-xs font-semibold text-[#20243A] shadow-sm backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#6875F5] to-[#55DDE0] animate-pulse" />
              <span>Available for Opportunities · {owner.location}</span>
            </motion.div>

            <div className="space-y-3">
              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#20243A] leading-[1.05] tracking-[-0.035em]"
              >
                {owner.headline}
                <span className="block mt-2 aurora-text">
                  {owner.subHeadline}
                </span>
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                className="text-sm sm:text-base font-semibold text-[#525870]"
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
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/85 border border-[#A78BFA]/25 text-xs sm:text-sm font-medium text-[#20243A] shadow-sm backdrop-blur-md"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#6875F5] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>

            {/* Magnetic Aurora Buttons */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="btn-aurora inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={owner.resumeUrl}
                  download={owner.resumeFileName}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#20243A] bg-white/90 border border-[#A78BFA]/35 hover:border-[#6875F5] hover:text-[#6875F5] transition-colors shadow-sm backdrop-blur-md"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-[#20243A] bg-gradient-to-r from-[#FF9B9B]/20 via-[#A78BFA]/20 to-[#55DDE0]/20 border border-[#FF9B9B]/40 hover:border-[#A78BFA] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#6875F5]" />
                  <span>Let&apos;s Connect</span>
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right 3D Iridescent Digital Workspace */}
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
