'use client';

import { useState } from 'react';
import { Mail, Send, Copy, Check } from 'lucide-react';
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

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function Contact() {
  const { email, github, linkedin } = PORTFOLIO_DATA.contact;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    // Simulate API request to serverless endpoint
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormState('idle'), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#090616]/40">
      {/* Background Accent */}
      <div className="glow-spot bottom-10 right-10 bg-indigo-900/10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white mb-2">
            Get in <span className="text-violet-400">Touch</span>
          </h2>
          <div className="w-12 h-1 bg-violet-500 rounded-full" />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Info Card - Left */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            <h3 className="text-xl font-bold text-white font-display">
              Let&apos;s build something secure &amp; scalable.
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed font-sans">
              I am open to internship opportunities, software engineering roles, and collaborative projects. Feel free to reach out via email or connect with me on social platforms!
            </p>

            <div className="flex flex-col gap-4 mt-4">
              {/* Email Copier */}
              <div className="glow-card p-4 rounded-xl border border-violet-950/20 bg-[#0f0b1c]/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-violet-950/50 rounded-lg text-violet-400 border border-violet-900/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-semibold font-display block">Email Address</span>
                    <a href={`mailto:${email}`} className="text-xs sm:text-sm font-semibold text-white hover:text-violet-300 transition-colors">
                      {email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2 hover:bg-violet-950/40 rounded-lg text-slate-400 hover:text-white border border-transparent hover:border-violet-900/30 transition-all cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Social Channels */}
              <div className="flex gap-4">
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 glow-card py-4 px-5 rounded-xl border border-violet-950/20 bg-[#0f0b1c]/30 flex items-center gap-3 hover:border-violet-750/30 group transition-all"
                >
                  <div className="p-2 bg-violet-950/50 rounded-lg text-violet-400 group-hover:text-violet-300 border border-violet-900/30 transition-colors">
                    <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">LinkedIn</span>
                </a>

                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 glow-card py-4 px-5 rounded-xl border border-violet-950/20 bg-[#0f0b1c]/30 flex items-center gap-3 hover:border-violet-750/30 group transition-all"
                >
                  <div className="p-2 bg-violet-950/50 rounded-lg text-violet-400 group-hover:text-violet-300 border border-violet-900/30 transition-colors">
                    <GithubIcon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form - Right */}
          <div className="lg:col-span-7 glow-card p-6 md:p-8 rounded-2xl border border-violet-950/30 bg-[#0f0b1c]/30 backdrop-blur-sm w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-violet-950/15 border border-violet-900/40 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-sans text-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-violet-950/15 border border-violet-900/40 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-sans text-sm"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-violet-950/15 border border-violet-900/40 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-sans text-sm"
                  placeholder="Internship opportunity / Collaboration"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-display">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-violet-950/15 border border-violet-900/40 text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-sans text-sm resize-none"
                  placeholder="Hey Narmadha, I loved your projects..."
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'submitting'}
                className={`w-full py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 font-display text-sm cursor-pointer ${
                  formState === 'success'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/20'
                    : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-900/20 hover:shadow-violet-900/35 hover:-translate-y-0.5'
                }`}
              >
                {formState === 'submitting' ? (
                  'Sending...'
                ) : formState === 'success' ? (
                  'Message Sent Successfully!'
                ) : (
                  <>
                    Send Message
                    <Send className="w-4.5 h-4.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
