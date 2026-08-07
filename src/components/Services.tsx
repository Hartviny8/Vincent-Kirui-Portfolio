import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code, 
  Bot, 
  Workflow, 
  Briefcase, 
  Lightbulb, 
  Sparkles, 
  Check, 
  ArrowRight, 
  X,
  Send
} from 'lucide-react';
import { SERVICES, PERSONAL_INFO } from '../data/portfolioData';
import { Service } from '../types';

export function Services({ isDark }: { isDark: boolean }) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState(false);

  const iconMap: Record<string, any> = {
    Code: Code,
    Bot: Bot,
    Workflow: Workflow,
    Briefcase: Briefcase,
    Lightbulb: Lightbulb,
    Sparkles: Sparkles,
  };

  /**
   * Opens the visitor's mail client with the service inquiry pre-filled.
   * Previously this showed a success message and silently discarded the request.
   */
  const handleInquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedService) return;

    const data = new FormData(e.currentTarget);
    const senderName = String(data.get('senderName') ?? '');
    const senderEmail = String(data.get('senderEmail') ?? '');
    const details = String(data.get('details') ?? '');

    const body = [
      `Name / Organization: ${senderName}`,
      `Email: ${senderEmail}`,
      `Service requested: ${selectedService.title}`,
      '',
      details,
    ].join('\n');

    window.location.href = `mailto:${PERSONAL_INFO.email}`
      + `?subject=${encodeURIComponent(`[Service Request] ${selectedService.title}`)}`
      + `&body=${encodeURIComponent(body)}`;

    setInquirySuccess(true);
  };

  return (
    <section id="services" className={`py-24 relative ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> For Businesses & Individuals
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Digital & Online Services
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Freelance services offered alongside my studies — website development, AI workflow automation, deployment, technical support, and design.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => {
            const IconComp = iconMap[service.icon] || Code;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className={`p-8 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 group ${
                  isDark
                    ? 'bg-slate-900/40 border-white/5 hover:border-emerald-500/30 hover:bg-slate-900/60 shadow-lg'
                    : 'bg-white border-slate-200 shadow-xl hover:border-emerald-500/40'
                }`}
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-4 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                      <IconComp className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono-code font-bold text-slate-500">0{idx + 1}</span>
                  </div>

                  <h3 className={`text-xl font-bold font-heading mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {service.title}
                  </h3>

                  <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {service.shortDesc}
                  </p>

                  {/* Key Features Checkmarks */}
                  <div className="space-y-2 mb-6 border-t border-white/5 pt-4">
                    {service.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inquire Action Button */}
                <button
                  onClick={() => setSelectedService(service)}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isDark
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                      : 'bg-slate-100 hover:bg-emerald-500 hover:text-slate-900 text-slate-800'
                  }`}
                >
                  <span>Request This Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`w-full max-w-2xl rounded-3xl border p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] ${
                isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold font-heading">{selectedService.title}</h3>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {inquirySuccess ? (
                <div className="py-12 text-center flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold">Your email client should now be open</h4>
                  <p className="text-xs text-slate-400 max-w-md">
                    Your request for "{selectedService.title}" has been pre-filled and addressed to{' '}
                    <strong className="text-emerald-400">{PERSONAL_INFO.email}</strong>. Press send in your mail app to deliver it.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                    <a
                      href={`https://wa.me/${PERSONAL_INFO.whatsapp}?text=${encodeURIComponent(`Hi Vincent, I'd like to ask about: ${selectedService.title}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-900 hover:bg-emerald-400"
                    >
                      Ask on WhatsApp instead
                    </a>
                    <button
                      onClick={() => {
                        setInquirySuccess(false);
                        setSelectedService(null);
                      }}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/10 text-slate-300 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {selectedService.fullDesc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">What's Included</h4>
                      <ul className="text-xs space-y-1 text-slate-300">
                        {selectedService.features.map((f) => (
                          <li key={f} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {selectedService.techUsed && selectedService.techUsed.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Tools & Technologies</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedService.techUsed.map((t) => (
                            <span key={t} className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-slate-800 text-slate-300">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Inquiry Form */}
                  <form onSubmit={handleInquirySubmit} className="pt-4 border-t border-slate-800 space-y-4">
                    <h4 className="text-sm font-bold font-heading">Direct Inquiry Form</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="senderName"
                        required
                        placeholder="Your Name / Organization"
                        className="px-4 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-white outline-none focus:border-amber-500"
                      />
                      <input
                        type="email"
                        name="senderEmail"
                        required
                        placeholder="Your Email Address"
                        className="px-4 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-white outline-none focus:border-amber-500"
                      />
                    </div>
                    <textarea
                      rows={3}
                      name="details"
                      required
                      placeholder={`Tell Vincent about your project requirements for ${selectedService.title}...`}
                      className="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-white outline-none focus:border-amber-500"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl font-bold text-xs bg-amber-500 text-slate-950 hover:bg-amber-400 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Compose Email to Vincent</span>
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
