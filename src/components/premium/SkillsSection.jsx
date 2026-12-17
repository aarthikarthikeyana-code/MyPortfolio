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

const ACCENT_MAP = {
  blue: {
    badge: 'bg-blue-50 text-blue-700 border-blue-200/80',
    icon: 'bg-blue-50 text-blue-600 border-blue-200/70',
    spotlight: 'rgba(37, 99, 235, 0.10)',
  },
  violet: {
    badge: 'bg-violet-50 text-violet-700 border-violet-200/80',
    icon: 'bg-violet-50 text-violet-600 border-violet-200/70',
    spotlight: 'rgba(124, 58, 237, 0.10)',
  },
  cyan: {
    badge: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
    icon: 'bg-cyan-50 text-cyan-600 border-cyan-200/70',
    spotlight: 'rgba(6, 182, 212, 0.10)',
  },
};

export default function SkillsSection({ skillGroups }) {
  const reduceMotion = useReducedMotion();
  const allSkills = skillGroups.flatMap((g) => g.items);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-violet-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
            Skills &amp; Technologies
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-950 mb-3">
            Engineering &amp; Design Stack
          </h2>
          <p className="text-base text-slate-600">
            Interactive overview of the mobile, frontend, backend, database, and creative tools I use in production.
          </p>
        </div>

        {/* Infinite Technology Marquee */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] py-4 mb-12">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />
          <div className="animate-marquee flex items-center gap-3 px-4">
            {[...allSkills, ...allSkills].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="px-4 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-sm whitespace-nowrap"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* 6 Interactive 3D-Tilt Spotlight Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => {
            const Icon = ICON_MAP[group.id] || Code2;
            const theme = ACCENT_MAP[group.accent] || ACCENT_MAP.blue;

            return (
              <motion.div
                key={group.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <SpotlightCard spotlightColor={theme.spotlight} className="p-7 h-full">
                  <div className="flex flex-col justify-between h-full gap-5">
                    <div>
                      <div className="flex items-center gap-3.5 mb-3">
                        <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${theme.icon}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-lg font-bold text-slate-950">{group.title}</h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{group.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-transform duration-200 hover:-translate-y-0.5 ${theme.badge}`}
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
