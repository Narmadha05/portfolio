'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Code, Shield, Brain } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/config/portfolio';

export default function Hero() {
  const { name, title, shortTagline } = PORTFOLIO_DATA.personalInfo;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="glow-spot top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" />
      <div className="glow-spot bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 bg-indigo-900/10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center"
        >
          {/* Accent Label */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-950/40 border border-violet-800/30 text-violet-300 text-xs font-semibold uppercase tracking-widest mb-6 font-display backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Open for Internships &amp; Roles
          </motion.div>

          {/* Full Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 font-display"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent bg-size-200 animate-gradient">
              {name}
            </span>
          </motion.h1>

          {/* Role / Titles */}
          <motion.h2
            variants={itemVariants}
            className="text-lg md:text-2xl text-violet-300 font-medium tracking-wide mb-6 font-display max-w-2xl"
          >
            {title}
          </motion.h2>

          {/* Short Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-base md:text-lg max-w-3xl leading-relaxed mb-10 font-sans"
          >
            {shortTagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold shadow-lg shadow-violet-900/30 hover:shadow-violet-800/40 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 font-display"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScrollTo('resumes')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-violet-950/20 border border-violet-850/40 text-violet-200 font-semibold hover:bg-violet-900/20 hover:border-violet-700/50 hover:text-white transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 backdrop-blur-sm font-display"
            >
              Get Resume
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="w-full sm:w-auto px-6 py-3 text-slate-400 hover:text-violet-300 font-medium transition-colors duration-200 flex items-center justify-center gap-1 font-display"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Small Feature Pill Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-3 md:gap-6 max-w-lg mt-20 w-full"
          >
            <div className="flex flex-col items-center p-4 rounded-xl bg-violet-950/10 border border-violet-950/30 backdrop-blur-sm">
              <Code className="w-6 h-6 text-violet-400 mb-2" />
              <span className="text-xs font-semibold text-slate-300">Backend</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-xl bg-violet-950/10 border border-violet-950/30 backdrop-blur-sm">
              <Shield className="w-6 h-6 text-violet-400 mb-2" />
              <span className="text-xs font-semibold text-slate-300">Security</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-xl bg-violet-950/10 border border-violet-950/30 backdrop-blur-sm">
              <Brain className="w-6 h-6 text-violet-400 mb-2" />
              <span className="text-xs font-semibold text-slate-300">AI / ML</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity" onClick={() => handleScrollTo('about')}>
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-display">Scroll Down</span>
        <div className="w-5 h-8 rounded-full border border-slate-700 p-1 flex justify-center">
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: 'loop',
            }}
            className="w-1 h-1.5 rounded-full bg-violet-400"
          />
        </div>
      </div>
    </section>
  );
}
