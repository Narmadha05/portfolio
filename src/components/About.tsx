'use client';

import { motion } from 'framer-motion';
import { BookOpen, Award, Target, Calendar } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/config/portfolio';

export default function About() {
  const { aboutHeadline, bio } = PORTFOLIO_DATA.personalInfo;
  const education = PORTFOLIO_DATA.education[0];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#090616]/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-2">
            About <span className="text-violet-400">Me</span>
          </h2>
          <div className="w-12 h-1 bg-violet-500 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="text-xl md:text-2xl font-bold font-display text-violet-200 leading-tight">
              {aboutHeadline}
            </h3>

            {bio.map((paragraph, idx) => (
              <p key={idx} className="text-slate-400 leading-relaxed text-base font-sans">
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Graphical/Detail Cards Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6 w-full"
          >
            {/* Education Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glow-card p-6 rounded-2xl border border-violet-950/30"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-violet-950/50 rounded-xl border border-violet-900/30 text-violet-400">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold tracking-wider text-violet-400 uppercase font-display mb-1">
                    Education
                  </h4>
                  <h5 className="text-base font-bold text-white leading-snug mb-1">
                    {education.degree}
                  </h5>
                  <p className="text-slate-300 text-sm font-semibold mb-2">
                    {education.institution}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-violet-500" />
                      {education.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-violet-500" />
                      {education.grade}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Facts Card */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glow-card p-6 rounded-2xl border border-violet-950/30"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-violet-950/50 rounded-xl border border-violet-900/30 text-violet-400">
                  <Target className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold tracking-wider text-violet-400 uppercase font-display mb-3">
                    Core Focus Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Backend APIs',
                      'Cybersecurity',
                      'Distributed Systems',
                      'Neural Networks',
                      'Applied AI/ML',
                      'Secure Code',
                    ].map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-violet-950/30 border border-violet-900/20 text-violet-300 text-xs font-semibold"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
