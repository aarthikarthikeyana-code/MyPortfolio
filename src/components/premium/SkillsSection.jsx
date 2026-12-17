import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Smartphone, Code2, Server, Database, Wrench, Palette } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const ICON_MAP = {
  mobile: Smartphone,
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
  design: Palette,
};

const PASTEL_STYLES = [
  {
    bg: 'bg-gradient-to-br from-white via-[#F5F3FF]/80 to-[#EEF2FF]/70',
    icon: 'bg-[#6875F5]/12 text-[#6875F5] border-[#6875F5]/25',
    badge: 'bg-white/90 text-[#20243A] border-[#6875F5]/25',
    spotlight: 'rgba(104, 117, 245, 0.14)',
  },
  {
    bg: 'bg-gradient-to-br from-white via-[#ECFEFF]/80 to-[#F5F3FF]/65',
    icon: 'bg-[#55DDE0]/18 text-[#0E7490] border-[#55DDE0]/40',
    badge: 'bg-white/90 text-[#20243A] border-[#55DDE0]/35',
    spotlight: 'rgba(85, 221, 224, 0.16)',
  },
  {
    bg: 'bg-gradient-to-br from-white via-[#FFF1F2]/75 to-[#F5F3FF]/65',
    icon: 'bg-[#FF9B9B]/18 text-[#BE123C] border-[#FF9B9B]/40',
    badge: 'bg-white/90 text-[#20243A] border-[#FF9B9B]/35',
    spotlight: 'rgba(255, 155, 155, 0.16)',
  },
  {
    bg: 'bg-gradient-to-br from-white via-[#F5F3FF]/80 to-[#ECFEFF]/65',
    icon: 'bg-[#A78BFA]/15 text-[#6D28D9] border-[#A78BFA]/30',
    badge: 'bg-white/90 text-[#20243A] border-[#A78BFA]/30',
    spotlight: 'rgba(167, 139, 250, 0.16)',
  },
  {
    bg: 'bg-gradient-to-br from-white via-[#EEF2FF]/75 to-[#FFF1F2]/60',
    icon: 'bg-[#6875F5]/12 text-[#6875F5] border-[#A78BFA]/30',
    badge: 'bg-white/90 text-[#20243A] border-[#A78BFA]/25',
    spotlight: 'rgba(104, 117, 245, 0.14)',
  },
  {
    bg: 'bg-gradient-to-br from-white via-[#FFF1F2]/70 to-[#ECFEFF]/70',
    icon: 'bg-[#FF9B9B]/18 text-[#BE123C] border-[#55DDE0]/35',
    badge: 'bg-white/90 text-[#20243A] border-[#55DDE0]/35',
    spotlight: 'rgba(85, 221, 224, 0.15)',
  },
];

export default function SkillsSection({ skillGroups }) {
  const reduceMotion = useReducedMotion();
  const allSkills = skillGroups.flatMap((g) => g.items);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-[#FAFAFF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#A78BFA]/35 text-xs font-semibold text-[#6875F5] mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#55DDE0]" />
            Skills &amp; Technologies
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#20243A] mb-3">
            Engineering &amp; <span className="aurora-text">Design Stack</span>
          </h2>
          <p className="text-base text-[#525870]">
            Interactive overview of the mobile, frontend, backend, database, and creative tools I use in production.
          </p>
        </div>

        {/* Infinite Technology Marquee */}
        <div className="relative overflow-hidden rounded-2xl border border-[#A78BFA]/25 bg-white/85 py-4 mb-12 shadow-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="animate-marquee flex items-center gap-3 px-4">
            {[...allSkills, ...allSkills].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="px-4 py-1.5 rounded-full bg-[#FAFAFF] border border-[#A78BFA]/25 text-xs font-semibold text-[#20243A] shadow-sm whitespace-nowrap"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* 6 Individual Pastel Gradient 3D Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => {
            const Icon = ICON_MAP[group.id] || Code2;
            const pastel = PASTEL_STYLES[idx % PASTEL_STYLES.length];

            return (
              <motion.div
                key={group.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <SpotlightCard spotlightColor={pastel.spotlight} className={`p-7 h-full ${pastel.bg}`}>
                  <div className="flex flex-col justify-between h-full gap-5">
                    <div>
                      <div className="flex items-center gap-3.5 mb-3">
                        <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${pastel.icon}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#20243A]">{group.title}</h3>
                      </div>
                      <p className="text-sm text-[#525870] leading-relaxed">{group.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-transform duration-200 hover:-translate-y-0.5 ${pastel.badge}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
