'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp, FolderCode } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/config/portfolio';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const allProjects = PORTFOLIO_DATA.projects;
  
  // Split into featured (core) and non-featured (optional)
  const featuredProjects = allProjects.filter((p) => p.featured);
  const otherProjects = allProjects.filter((p) => !p.featured);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#090616]/40">
      {/* Background Accent */}
      <div className="glow-spot bottom-1/4 left-10 bg-indigo-900/10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-2">
            My <span className="text-violet-400">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mt-2">
            A showcase of systems, applications, and tools I have built, focusing on security, scalability, and AI.
          </p>
          <div className="w-12 h-1 bg-violet-500 rounded-full mt-4" />
        </div>

        {/* Featured Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {featuredProjects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="glow-card p-6 md:p-8 rounded-2xl border border-violet-950/30 flex flex-col justify-between h-full bg-[#0f0b1c]/40 backdrop-blur-sm group"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-violet-950/50 rounded-xl border border-violet-900/30 text-violet-400">
                      <FolderCode className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider block mb-0.5">
                        {project.type}
                      </span>
                      <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors font-display">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Links */}
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-violet-950/40 border border-violet-900/30 hover:border-violet-600/50 hover:bg-violet-900/30 rounded-xl text-slate-300 hover:text-white transition-all"
                      title="View GitHub Repository"
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-violet-950/40 border border-violet-900/30 hover:border-violet-600/50 hover:bg-violet-900/30 rounded-xl text-slate-300 hover:text-white transition-all"
                        title="View Live Demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                  {project.description}
                </p>

                {/* Highlights Bullet Points */}
                <ul className="space-y-2.5 mb-8">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-400 leading-normal">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-1.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Footer */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-violet-950/40">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-violet-950/40 border border-violet-900/30 text-violet-300 text-xs font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Optional Secondary Projects Trigger */}
        {otherProjects.length > 0 && (
          <div className="flex flex-col items-center justify-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-violet-850/40 bg-violet-950/10 hover:bg-violet-900/20 text-violet-300 hover:text-white font-medium transition-all duration-300 font-display text-sm backdrop-blur-sm cursor-pointer shadow-lg shadow-black/10"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  View More Projects ({otherProjects.length}) <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Collapsible Area */}
            <AnimatePresence>
              {showAll && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="w-full mt-8 overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {otherProjects.map((project) => (
                      <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="glow-card p-6 rounded-2xl border border-violet-950/20 bg-[#0f0b1c]/30 flex flex-col justify-between h-full hover:border-violet-750/30"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div>
                              <span className="text-[10px] font-semibold text-violet-400 uppercase tracking-widest block mb-0.5">
                                {project.type}
                              </span>
                              <h4 className="text-lg font-bold text-white font-display">
                                {project.title}
                              </h4>
                            </div>
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 bg-violet-950/40 border border-violet-900/30 hover:border-violet-600/50 hover:bg-violet-900/30 rounded-lg text-slate-300 hover:text-white transition-all"
                            >
                              <GithubIcon className="w-4.5 h-4.5" />
                            </a>
                          </div>
                          <p className="text-slate-300 text-xs leading-relaxed mb-4">
                            {project.description}
                          </p>
                          <ul className="space-y-1.5 mb-5">
                            {project.highlights.map((highlight, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-400">
                                <span className="w-1 h-1 rounded-full bg-violet-500 mt-1.5 flex-shrink-0" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-violet-950/20">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded bg-violet-950/20 border border-violet-900/20 text-violet-300 text-[10px] font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
