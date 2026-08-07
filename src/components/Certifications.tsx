import { motion } from 'motion/react';
import { 
  Award, 
  Sparkles, 
  ExternalLink, 
  Calendar, 
  CheckCircle2, 
  PlusCircle, 
  ShieldCheck
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export function Certifications({ isDark }: { isDark: boolean }) {
  return (
    <section id="certifications" className={`py-24 relative ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" /> Academic & Professional Record
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Education & Certifications
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Formal study at KCA University, alongside certificates and project work earned along the way.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className={`p-6 sm:p-8 rounded-3xl border flex flex-col justify-between transition-all hover:border-amber-500/40 ${
                isDark
                  ? 'bg-slate-900/80 border-slate-800 hover:bg-slate-900'
                  : 'bg-slate-50 border-slate-200 shadow-md hover:border-amber-500/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 rounded-2xl bg-amber-500/15 text-amber-400">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono-code font-bold text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    <span>{cert.date}</span>
                  </span>
                </div>

                <h3 className={`text-xl font-bold font-heading mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {cert.title}
                </h3>

                <p className="text-xs font-semibold text-emerald-400 mb-4">{cert.issuer}</p>

                {/* Only shown when a real, verifiable credential ID exists. */}
                {cert.credentialId && (
                  <p className="text-[11px] font-mono-code text-slate-400 mb-4">
                    Credential ID: <span className="text-slate-200">{cert.credentialId}</span>
                  </p>
                )}

                {/* Tested Skills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-code font-medium border ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-slate-300'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Renders only when a genuine, checkable URL exists. */}
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 transition-colors"
                >
                  <span>View Project</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </motion.div>
          ))}

          {/* Placeholder Card for Future Certifications */}
          <div className={`p-6 sm:p-8 rounded-3xl border border-dashed flex flex-col items-center justify-center text-center p-8 ${
            isDark ? 'border-slate-800 bg-slate-900/30 text-slate-400' : 'border-slate-300 bg-slate-50 text-slate-500'
          }`}>
            <PlusCircle className="w-10 h-10 text-amber-500 mb-3" />
            <h4 className="text-base font-bold font-heading mb-1">Continuous Learning</h4>
            <p className="text-xs max-w-xs mb-4">
              Actively building skills in cloud deployment, backend architecture, and AI integration alongside my diploma.
            </p>
            <span className="text-[10px] uppercase font-bold text-amber-400 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
              Ongoing
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
