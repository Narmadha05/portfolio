'use client';

import { motion } from 'framer-motion';
import { Code, Shield, Brain, FileText, Download, Check } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '@/config/portfolio';

const IconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Code: Code,
  Shield: Shield,
  Brain: Brain,
  FileText: FileText,
};

export default function ResumeSection() {
  const resumes = PORTFOLIO_DATA.resumes;
  const [downloadedIndex, setDownloadedIndex] = useState<number | null>(null);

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

  const handleDownload = (index: number) => {
    setDownloadedIndex(index);
    setTimeout(() => {
      setDownloadedIndex(null);
    }, 3000);
  };

  return (
    <section id="resumes" className="py-24 relative overflow-hidden bg-[#090616]/40">
      {/* Background Accent */}
      <div className="glow-spot top-1/2 right-10 bg-violet-950/15" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-2">
            Resume <span className="text-violet-400">Variants</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mt-2 leading-relaxed">
            I maintain role-specific resumes tailored for different opportunities across software engineering, cybersecurity, and AI/ML.
          </p>
          <div className="w-12 h-1 bg-violet-500 rounded-full mt-4" />
        </div>

        {/* 2x2 Grid of Resume Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {resumes.map((resume, idx) => {
            const SelectedIcon = IconMap[resume.icon] || FileText;
            const isDownloaded = downloadedIndex === idx;

            return (
              <motion.div
                key={resume.title}
                variants={cardVariants}
                className="glow-card p-6 rounded-2xl border border-violet-950/30 flex flex-col justify-between h-full bg-[#0f0b1c]/50 backdrop-blur-md relative overflow-hidden group"
              >
                {/* Visual Glow Accent inside Card */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/5 rounded-full filter blur-xl group-hover:bg-violet-400/10 transition-all duration-300 pointer-events-none" />

                <div className="flex gap-4 items-start mb-6">
                  {/* Card Icon */}
                  <div className="p-3.5 bg-violet-950/50 rounded-xl border border-violet-900/30 text-violet-400 group-hover:text-violet-300 group-hover:border-violet-600/30 transition-all duration-300">
                    <SelectedIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors font-display mb-1.5">
                      {resume.title}
                    </h3>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-sans">
                      {resume.description}
                    </p>
                  </div>
                </div>

                {/* Download Button */}
                <a
                  href={`/resumes/${resume.fileName}`}
                  download={resume.fileName}
                  onClick={() => handleDownload(idx)}
                  className={`w-full py-3.5 px-5 rounded-xl border font-semibold flex items-center justify-center gap-2.5 transition-all duration-350 font-display text-sm ${
                    isDownloaded
                      ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-950/10'
                      : 'bg-violet-950/25 border-violet-900/40 text-violet-300 hover:bg-gradient-to-r hover:from-violet-600 hover:to-indigo-600 hover:border-transparent hover:text-white hover:shadow-lg hover:shadow-violet-900/20'
                  }`}
                >
                  {isDownloaded ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 animate-scale-in" />
                      Downloaded!
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                      Download PDF
                    </>
                  )}
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
