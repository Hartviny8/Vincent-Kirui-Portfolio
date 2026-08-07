import { motion } from 'motion/react';
import { Quote, Star, UserCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export function Testimonials({ isDark }: { isDark: boolean }) {
  // Hide the entire section until at least one GENUINE testimonial exists.
  // An empty section header is worse than no section; a fabricated one is worse still.
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section id="testimonials" className={`py-24 relative ${isDark ? 'bg-slate-950/70' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase tracking-widest mb-3">
            <UserCheck className="w-3.5 h-3.5" /> Endorsements & Feedback
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            What Clients & Mentors Say
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Direct feedback on Vincent Kirui's professionalism, code craftsmanship, and problem-solving mindset.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`p-8 rounded-3xl border flex flex-col justify-between transition-all hover:border-amber-500/40 ${
                isDark
                  ? 'bg-slate-900/90 border-slate-800 shadow-xl'
                  : 'bg-white border-slate-200 shadow-xl'
              }`}
            >
              <div>
                {/* Quote Icon & Stars */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-2xl bg-amber-500/15 text-amber-400">
                    <Quote className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed italic mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  "{test.content}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80">
                <img
                  src={test.avatar}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/40"
                />
                <div>
                  <h4 className={`text-sm font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {test.name}
                  </h4>
                  <p className="text-xs text-amber-400 font-medium">{test.role}</p>
                  <p className="text-[11px] text-slate-400">{test.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
