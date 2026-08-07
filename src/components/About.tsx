import { motion } from 'motion/react';
import {
  User,
  Target,
  Lightbulb,
  HeartHandshake,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Zap,
  Code2,
  Search,
  Clock,
  MessageSquare,
  Layers,
  Globe
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

/** CV → CORE STRENGTHS (all 9, in CV order). */
const STRENGTH_ICONS: Record<string, any> = {
  'Problem Solving': Target,
  'Analytical Thinking': Search,
  'Attention to Detail': ShieldCheck,
  'Team Collaboration': HeartHandshake,
  'Leadership': Sparkles,
  'Adaptability': Zap,
  'Time Management': Clock,
  'Continuous Learning': GraduationCap,
  'Professional Communication': MessageSquare,
};

export function About({ isDark }: { isDark: boolean }) {
  return (
    <section id="about" className={`py-24 relative ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest mb-3">
            <User className="w-3.5 h-3.5 text-emerald-400" /> About
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Professional Summary
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">

          {/* Left: Summary (CV verbatim) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 p-8 rounded-2xl border ${
              isDark ? 'bg-slate-900/40 border-white/5 hover:border-emerald-500/30' : 'bg-white border-slate-200 shadow-xl'
            } flex flex-col gap-6 transition-all`}
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className={`text-xl font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-xs text-emerald-400 font-semibold">{PERSONAL_INFO.education}</p>
              </div>
            </div>

            <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {PERSONAL_INFO.bio}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 text-center">
              <div>
                <div className={`text-2xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>Nairobi</div>
                <div className="text-[11px] text-slate-400">Kenya</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-emerald-400 font-heading">KCA</div>
                <div className="text-[11px] text-slate-400">Diploma in IT</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-amber-400 font-heading">2026</div>
                <div className="text-[11px] text-slate-400">Expected Graduation</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Competencies, Goal, Languages */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* CV → CORE COMPETENCIES */}
            <div className={`p-6 rounded-2xl border ${
              isDark ? 'bg-slate-900/40 border-white/5 hover:border-emerald-500/30' : 'bg-white border-slate-200 shadow-lg'
            } transition-all`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className={`text-lg font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Core Competencies
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PERSONAL_INFO.coreCompetencies.map((item) => (
                  <span
                    key={item}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                      isDark ? 'bg-slate-950 border-white/5 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* CV → summary closing line */}
            <div className={`p-6 rounded-2xl border ${
              isDark ? 'bg-slate-900/40 border-white/5 hover:border-emerald-500/30' : 'bg-white border-slate-200 shadow-lg'
            } transition-all`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className={`text-lg font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  What I'm Looking For
                </h4>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed mb-3 font-semibold ${isDark ? 'text-emerald-300' : 'text-emerald-700'}`}>
                {PERSONAL_INFO.attachment}
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {PERSONAL_INFO.goals}
              </p>
            </div>

            {/* CV → LANGUAGES */}
            <div className={`p-6 rounded-2xl border ${
              isDark ? 'bg-slate-900/40 border-white/5 hover:border-emerald-500/30' : 'bg-white border-slate-200 shadow-lg'
            } transition-all`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Globe className="w-5 h-5" />
                </div>
                <h4 className={`text-lg font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Languages
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_INFO.languages.map((lang) => (
                  <span key={lang} className="px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

        {/* CV → CORE STRENGTHS */}
        <div className="mt-12">
          <h3 className={`text-xl font-bold font-heading text-center mb-8 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
            Core Strengths
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PERSONAL_INFO.coreStrengths.map((strength, idx) => {
              const IconComp = STRENGTH_ICONS[strength] || Code2;
              return (
                <motion.div
                  key={strength}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className={`p-5 rounded-2xl border flex items-center gap-4 transition-all hover:-translate-y-1 ${
                    isDark
                      ? 'bg-slate-900/40 border-white/5 hover:border-emerald-500/30 hover:bg-slate-900/60'
                      : 'bg-white border-slate-200 shadow-md hover:border-emerald-500/40'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className={`text-sm font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {strength}
                  </h4>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CV → PROFESSIONAL INTERESTS */}
        <div className="mt-16">
          <h3 className={`text-xl font-bold font-heading text-center mb-6 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
            Professional Interests
          </h3>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {PERSONAL_INFO.interests.map((interest) => (
              <span
                key={interest}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border ${
                  isDark ? 'bg-slate-900/40 border-white/5 text-slate-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                {interest}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
