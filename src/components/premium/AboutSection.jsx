import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Smartphone, Code2, Palette } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const FLOATING_CARDS = [
  { label: 'Flutter & Dart', sub: '3.5+ Yrs Mobile UI', icon: Smartphone, color: 'text-[#6875F5] bg-[#6875F5]/10' },
  { label: 'React.js & MERN', sub: 'Full-Stack Web Apps', icon: Code2, color: 'text-[#A78BFA] bg-[#A78BFA]/15' },
  { label: 'UI/UX & Creatives', sub: 'Posters & Brand Visuals', icon: Palette, color: 'text-[#FF9B9B] bg-[#FF9B9B]/15' },
];

export default function AboutSection({ owner }) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-white border-y border-indigo-100/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Animated Profile Visual + Floating Skill Cards */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex flex-col items-center"
          >
            <SpotlightCard className="w-full max-w-[380px] p-4">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FAFAFF]">
                <img
                  src={owner.photo}
                  alt={owner.name}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#20243A]/85 via-[#20243A]/40 to-transparent text-white">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider mb-1">
                    <Sparkles className="w-3 h-3 text-[#55DDE0]" />
                    {owner.experience} Exp
                  </div>
                  <p className="font-display text-lg font-bold leading-tight">{owner.name}</p>
                  <p className="text-xs text-slate-200">{owner.location}</p>
                </div>
              </div>
            </SpotlightCard>

            {/* Floating Skill Cards */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3 w-full max-w-[460px]">
              {FLOATING_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.label}
                    animate={reduceMotion ? undefined : { y: idx % 2 === 0 ? [-3, 3, -3] : [3, -3, 3] }}
                    transition={{ duration: 4.5 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-2xl bg-[#FAFAFF] border border-[#A78BFA]/25 p-3 shadow-sm flex items-center gap-2.5"
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${card.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#20243A] truncate">{card.label}</p>
                      <p className="text-[10px] text-[#525870] truncate">{card.sub}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Editorial About Content */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAFAFF] border border-[#A78BFA]/35 text-xs font-semibold text-[#6875F5] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#6875F5] to-[#55DDE0]" />
              About Me
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#20243A] leading-[1.08]">
              A Little <span className="aurora-text">About Me</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#525870] leading-relaxed">
              {owner.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {[
                { label: 'Total Experience', value: '4 Yrs 3 Mos' },
                { label: 'Flutter Focus', value: '3.5 Years' },
                { label: 'Web & Stack', value: 'React · MERN' },
                { label: 'Location', value: owner.location },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#FAFAFF] border border-[#A78BFA]/25 p-4 shadow-sm"
                >
                  <div className="font-display text-lg font-extrabold text-[#20243A]">{stat.value}</div>
                  <div className="text-xs text-[#525870] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
