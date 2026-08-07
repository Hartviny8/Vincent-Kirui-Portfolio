import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Download, 
  ArrowRight, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  MessageSquare, 
  MapPin,
  Clock,
  CheckCircle2,
  Code,
  Bot,
  Briefcase
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  isDark: boolean;
  onOpenResume: () => void;
}

export function Hero({ isDark, onOpenResume }: HeroProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [nairobiTime, setNairobiTime] = useState('');

  // Animated Job Titles loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.animatedTitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Nairobi Time Clock update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: PERSONAL_INFO.locationTimezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setNairobiTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDownloadCV = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#10b981', '#0284c7']
    });
    onOpenResume();
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background Animated Gradient Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none animate-pulse duration-1000" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copywriting & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6 text-left"
          >
            {/* Location & Nairobi Time Badge */}
            <div className="inline-flex flex-wrap items-center gap-3">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${
                isDark ? 'bg-slate-900/60 border-white/5 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>Nairobi, Kenya</span>
              </span>

              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono-code ${
                isDark ? 'bg-slate-900/60 border-white/5 text-emerald-400' : 'bg-slate-100 border-slate-200 text-emerald-600'
              }`}>
                <Clock className="w-3.5 h-3.5" />
                <span>{nairobiTime ? `${nairobiTime} EAT` : 'Nairobi Time'}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></span>
                <span>{PERSONAL_INFO.attachmentShort}</span>
              </span>
            </div>

            {/* Main Greeting & Eyebrow */}
            <div>
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                <span className="w-6 h-[1px] bg-emerald-500"></span>
                {PERSONAL_INFO.tagline}
              </span>
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight leading-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Building Modern <span className="text-emerald-500">Web</span> <br />
                &amp; AI-Assisted Solutions.
              </h1>
            </div>

            {/* Dynamic Typewriter Role */}
            <div className="h-10 flex items-center">
              <span className={`text-lg sm:text-2xl font-semibold font-heading ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Specializing as a{' '}
              </span>
              <motion.span
                key={titleIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="ml-2 text-lg sm:text-2xl font-bold font-heading text-emerald-400 underline decoration-emerald-500/40 decoration-2 underline-offset-4"
              >
                {PERSONAL_INFO.animatedTitles[titleIndex]}
              </motion.span>
            </div>

            {/* High Impact Pitch Paragraph */}
            <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Software Developer with hands-on experience designing, building, and deploying modern web applications and AI-assisted digital solutions. Currently completing a Diploma in Information Technology at KCA University, with practical expertise in full-stack development, RESTful APIs, responsive web design, database systems, cloud deployment, and workflow automation.
            </p>

            {/* Key Value Pill Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-medium pt-1">
              {/* CV → Core Competencies */}
              {['Full-Stack Web Development', 'Backend API Development', 'AI-Assisted Software Development'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Industrial Attachment availability */}
            <div className={`flex items-start gap-3 p-4 rounded-2xl border ${
              isDark
                ? 'bg-emerald-500/5 border-emerald-500/25'
                : 'bg-emerald-50 border-emerald-200'
            }`}>
              <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 shrink-0">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                  Industrial Attachment
                </p>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {PERSONAL_INFO.attachment}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm border transition-all hover:scale-105 active:scale-95 ${
                  isDark
                    ? 'bg-slate-900/80 border-white/5 text-white hover:border-emerald-500/30 hover:bg-slate-800'
                    : 'bg-slate-100 border-slate-300 text-slate-900 hover:bg-slate-200'
                }`}
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>Contact Me</span>
              </a>

              <button
                onClick={handleDownloadCV}
                className={`flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm border transition-all hover:scale-105 ${
                  isDark
                    ? 'border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10'
                    : 'border-emerald-500/40 text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Connect:</span>
              
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              {/* Rendered only when a real URL exists — no broken links ship. */}
              {PERSONAL_INFO.linkedin && (
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {PERSONAL_INFO.twitter && (
                <a
                  href={PERSONAL_INFO.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all hover:scale-110"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${PERSONAL_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all hover:scale-110"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Hero Profile Image & Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Glowing Accent Ring */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-3xl bg-emerald-500/20 opacity-40 blur-2xl animate-pulse" />
              
              {/* Profile Card Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 p-2 bg-slate-900/40 shadow-2xl backdrop-blur-xl group hover:border-emerald-500/30 transition-colors">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlaid Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/90 border border-white/5 backdrop-blur-md flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white font-heading">{PERSONAL_INFO.name}</h3>
                    <p className="text-xs text-emerald-400">{PERSONAL_INFO.tagline}</p>
                  </div>
                  <div className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wide">
                    Nairobi
                  </div>
                </div>
              </div>

              {/* Floating Feature Chip 1 - AI Solutions */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-4 -left-6 hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-white/5 shadow-xl backdrop-blur-md text-xs font-semibold text-white"
              >
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-200">AI Integration</div>
                  <div className="text-[10px] text-emerald-400">Gemini API & Prompt Engineering</div>
                </div>
              </motion.div>

              {/* Floating Feature Chip 2 - Full Stack */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-white/5 shadow-xl backdrop-blur-md text-xs font-semibold text-white"
              >
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Code className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-200">React & TypeScript</div>
                  <div className="text-[10px] text-emerald-400">Modern Digital Solutions</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
