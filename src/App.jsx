import React, { useEffect, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { PORTFOLIO_DATA } from './data/portfolioData';
import FloatingDockNav from './components/premium/FloatingDockNav';
import HeroSection from './components/premium/HeroSection';
import AboutSection from './components/premium/AboutSection';
import SkillsSection from './components/premium/SkillsSection';
import ExperienceTimeline from './components/premium/ExperienceTimeline';
import ProjectsBentoGallery from './components/premium/ProjectsBentoGallery';
import CreativeDesignGallery from './components/premium/CreativeDesignGallery';
import EducationAndContact from './components/premium/EducationAndContact';

export default function App() {
  const { owner, navItems, skillGroups, experience, projects, creatives, education } =
    PORTFOLIO_DATA;
  const [activeId, setActiveId] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navItems]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFF] text-[#20243A] selection:bg-[#A78BFA]/20 selection:text-[#20243A]">
        {/* Top Aurora Prism Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: 'left' }}
          className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-gradient-to-r from-[#6875F5] via-[#A78BFA] via-[#55DDE0] to-[#FF9B9B]"
        />

        <FloatingDockNav owner={owner} navItems={navItems} activeId={activeId} />

        <main>
          <HeroSection owner={owner} />
          <AboutSection owner={owner} />
          <SkillsSection skillGroups={skillGroups} />
          <ExperienceTimeline experience={experience} />
          <ProjectsBentoGallery projects={projects} />
          <CreativeDesignGallery creatives={creatives} />
          <EducationAndContact owner={owner} education={education} />
        </main>

        <footer className="bg-white border-t border-slate-200/80 py-10 pb-24 md:pb-24 px-5 text-center">
          <p className="text-xs font-medium text-slate-500">
            © {new Date().getFullYear()} {owner.name} · Built with React, Framer Motion &amp; Three.js
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
