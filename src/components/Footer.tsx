import { useState, useEffect } from 'react';
import { 
  ArrowUp, 
  Sparkles, 
  Heart, 
  Clock, 
  MapPin, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  FileText
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer({ isDark, onOpenResume }: { isDark: boolean; onOpenResume: () => void }) {
  const [nairobiTime, setNairobiTime] = useState('');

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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t relative z-10 ${
      isDark ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-400'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-900 font-extrabold font-heading text-lg shadow-[0_0_12px_rgba(16,185,129,0.25)]">
                VK
              </div>
              <span className="font-heading font-extrabold text-xl text-white">
                Vincent Kirui
              </span>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-400 max-w-sm">
              {PERSONAL_INFO.tagline} based in {PERSONAL_INFO.location}. Currently completing a Diploma in Information Technology at KCA University, building web applications and AI-assisted digital solutions.
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-emerald-300 font-medium max-w-sm p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
              {PERSONAL_INFO.attachment}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code bg-slate-900/60 border border-white/5 text-emerald-400">
                <Clock className="w-3.5 h-3.5" /> {nairobiTime || 'Nairobi Time'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-900/60 border border-white/5 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Nairobi, Kenya
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-white">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Story</a></li>
              <li><a href="#skills" className="hover:text-emerald-400 transition-colors">Skills & Capabilities</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Services Offered</a></li>
              <li><a href="#projects" className="hover:text-emerald-400 transition-colors">Featured Projects</a></li>
              <li><a href="#experience" className="hover:text-emerald-400 transition-colors">Experience & Education</a></li>
              <li><a href="#certifications" className="hover:text-emerald-400 transition-colors">Education & Certifications</a></li>
            </ul>
          </div>

          {/* Socials & Resume */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-white">Connect & Downloads</h4>
            
            <button
              onClick={onOpenResume}
              className="w-full py-3 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-[0_0_12px_rgba(16,185,129,0.2)] flex items-center justify-center gap-2 transition-transform hover:scale-105 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View & Download Curriculum Vitae (CV)</span>
            </button>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              {PERSONAL_INFO.linkedin && (
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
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
                  className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React 19, TypeScript & Tailwind CSS.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
