'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/config/portfolio';

export default function Experience() {
  const experiences = PORTFOLIO_DATA.experience;
  const educations = PORTFOLIO_DATA.education;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#090616]/20">
      {/* Background Glow */}
      <div className="glow-spot top-1/3 left-1/3 -translate-x-1/2 bg-violet-950/10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-2">
            Experience &amp; <span className="text-violet-400">Education</span>
          </h2>
          <div className="w-12 h-1 bg-violet-500 rounded-full" />
        </div>

        {/* Experience & Education Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-violet-950/50 rounded-xl border border-violet-900/30 text-violet-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-display">Professional Experience</h3>
            </div>

            <div className="relative pl-6 border-l-2 border-violet-950/80 space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#090616] border-2 border-violet-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-ping" />
                  </span>

                  {/* Card Content */}
                  <div className="glow-card p-6 rounded-2xl border border-violet-950/30 bg-[#0f0b1c]/30 backdrop-blur-sm hover:border-violet-750/35 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-lg font-bold text-white font-display leading-snug">
                          {exp.role}
                        </h4>
                        <p className="text-violet-300 text-sm font-semibold mt-0.5">
                          {exp.company}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950/45 border border-violet-900/40 text-violet-300 text-xs font-semibold self-start sm:self-center font-display whitespace-nowrap">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed mb-4 font-sans">
                      {exp.description}
                    </p>

                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-400">
                          <ChevronRight className="w-4 h-4 text-violet-500 mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-violet-950/50 rounded-xl border border-violet-900/30 text-violet-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-display">Academic Background</h3>
            </div>

            <div className="relative pl-6 border-l-2 border-violet-950/80 space-y-8">
              {educations.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#090616] border-2 border-violet-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                  </span>

                  {/* Card Content */}
                  <div className="glow-card p-6 rounded-2xl border border-violet-950/30 bg-[#0f0b1c]/30 backdrop-blur-sm hover:border-violet-750/35 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div>
                        <h4 className="text-lg font-bold text-white font-display leading-snug">
                          {edu.degree}
                        </h4>
                        <p className="text-violet-300 text-sm font-semibold mt-0.5">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950/45 border border-violet-900/40 text-violet-300 text-xs font-semibold self-start sm:self-center font-display whitespace-nowrap">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed mb-4 font-sans">
                      {edu.details}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs font-semibold uppercase text-violet-400 tracking-wider">Academic Grade:</span>
                      <span className="text-sm font-bold text-white px-2.5 py-0.5 rounded bg-violet-950/40 border border-violet-900/35 font-display">{edu.grade}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
