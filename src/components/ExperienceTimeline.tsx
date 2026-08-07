import { motion } from 'motion/react';
import { 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Zap,
  ArrowUpRight
} from 'lucide-react';
import { EXPERIENCES, PERSONAL_INFO } from '../data/portfolioData';

export function ExperienceTimeline({ isDark }: { isDark: boolean }) {
  // Keys match Experience['type'].
  const iconMap: Record<string, any> = {
    education: GraduationCap,
    freelance: Briefcase,
    remote: Sparkles,
    volunteer: Award,
  };

  return (
    <section id="experience" className={`py-24 relative ${isDark ? 'bg-slate-950/90' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase tracking-widest mb-3">
            <Briefcase className="w-3.5 h-3.5" /> Experience & Education
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Professional Experience
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Freelance software development, remote AI data quality work, digital content management, study at KCA University, and volunteer service.
          </p>
        </div>

        {/* Availability Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-emerald-500/15 to-sky-500/15 border-2 border-amber-500/30 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-amber-500 text-slate-950 font-bold shadow-lg shrink-0">
              <Zap className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  Currently Available
                </span>
                <span className="text-xs text-emerald-400 font-mono-code font-bold">Graduating Nov 2026</span>
              </div>
              <h3 className={`text-xl font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Open to Joining a Development Team
              </h3>
              <p className={`text-xs sm:text-sm mt-1 max-w-2xl ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {PERSONAL_INFO.goals}
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="w-full md:w-auto px-6 py-3.5 rounded-2xl font-bold text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 shrink-0 flex items-center justify-center gap-2 transition-transform hover:scale-105"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Central Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500 via-emerald-500 to-slate-800 transform -translate-x-1/2" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const IconComp = iconMap[exp.type] || Briefcase;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Node Point */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 z-10 p-2 rounded-xl bg-slate-950 border-2 border-amber-500 text-amber-400 shadow-lg shadow-amber-500/20">
                    <IconComp className="w-5 h-5" />
                  </div>

                  {/* Content Card */}
                  <div className={`ml-12 sm:ml-0 sm:w-1/2 ${isEven ? 'sm:pr-12' : 'sm:pl-12'} w-full`}>
                    <div className={`p-6 sm:p-8 rounded-3xl border transition-all hover:border-amber-500/40 ${
                      isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-lg'
                    }`}>
                      {/* Top Header */}
                      {/* Period and location render only when the CV states them. */}
                      {(exp.period || exp.location) && (
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          {exp.period && (
                            <span className="text-xs font-mono-code font-bold text-amber-400 flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{exp.period}</span>
                            </span>
                          )}
                          {exp.location && (
                            <span className="text-[11px] text-slate-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-500" />
                              <span>{exp.location}</span>
                            </span>
                          )}
                        </div>
                      )}

                      <h3 className={`text-lg font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {exp.role}
                      </h3>

                      <p className="text-xs font-semibold text-emerald-400 mb-4">{exp.companyOrOrg}</p>

                      <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {exp.description}
                      </p>

                      {/* Achievements List */}
                      <div className="space-y-1.5 mb-4 border-t border-slate-800/80 pt-3">
                        {exp.achievements.map((ach) => (
                          <div key={ach} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{ach}</span>
                          </div>
                        ))}
                      </div>

                      {/* Skills Badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.skills.map((s) => (
                          <span key={s} className="px-2.5 py-0.5 rounded-md text-[10px] font-mono-code bg-slate-800 text-amber-300 border border-slate-700">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
