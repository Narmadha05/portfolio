'use client';

import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/config/portfolio';

// Dynamic helper to choose category icons
const getCategoryIcon = (title: string) => {
  switch (title.toLowerCase()) {
    case 'languages':
      return <Code2 className="w-6 h-6 text-violet-400" />;
    case 'frameworks & libraries':
      return <Cpu className="w-6 h-6 text-violet-400" />;
    case 'databases & orms':
    case 'databases':
      return <Database className="w-6 h-6 text-violet-400" />;
    default:
      return <Terminal className="w-6 h-6 text-violet-400" />;
  }
};

export default function Skills() {
  const categories = PORTFOLIO_DATA.skills;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#090616]/20">
      {/* Background Accent */}
      <div className="glow-spot top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 bg-violet-900/10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-2">
            Technical <span className="text-violet-400">Skills</span>
          </h2>
          <div className="w-12 h-1 bg-violet-500 rounded-full" />
        </div>

        {/* Skills Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="glow-card p-6 rounded-2xl border border-violet-950/30 flex flex-col h-full bg-[#0f0b1c]/60 backdrop-blur-md"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-violet-950/40">
                <div className="p-2.5 bg-violet-950/40 rounded-xl border border-violet-900/20">
                  {getCategoryIcon(category.title)}
                </div>
                <h3 className="font-bold text-white text-base font-display">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2.5 mt-auto">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 rounded-lg bg-violet-950/20 hover:bg-violet-900/30 border border-violet-900/15 hover:border-violet-600/40 text-slate-300 hover:text-white text-sm font-medium transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
