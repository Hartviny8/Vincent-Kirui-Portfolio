import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Send, 
  MapPin, 
  Phone, 
  Linkedin, 
  Github, 
  MessageSquare, 
  Check, 
  Copy, 
  Sparkles,
  Calendar
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Contact({ isDark }: { isDark: boolean }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Job / Team Opportunity',
    message: '',
  });

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Derived from the services listed in the CV.
  const subjects = [
    'Job / Team Opportunity',
    'Website Development',
    'AI Workflow Automation',
    'Deployment & IT Support',
    'CV & Document Design',
    'General Inquiry'
  ];

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  /**
   * Opens the visitor's email client with a pre-filled message.
   *
   * This form previously showed "Message Sent Successfully" and then discarded
   * the message — no email, no API, no storage. A recruiter who submitted it
   * would never hear back. This hands the message to a real mail client instead,
   * so the promise on screen matches what actually happens.
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Topic: ${formData.subject}`,
      '',
      formData.message,
    ].join('\n');

    const mailto = `mailto:${PERSONAL_INFO.email}`
      + `?subject=${encodeURIComponent(`[Portfolio] ${formData.subject}`)}`
      + `&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#10b981', '#0284c7']
    });
  };

  return (
    <section id="contact" className={`py-24 relative ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest mb-3">
            <Mail className="w-3.5 h-3.5 text-emerald-400" /> Let's Connect
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Start a Conversation With Vincent
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether it's a role on your development team, a website project, or technical support — I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact Info & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div>
              <h3 className={`text-2xl font-bold font-heading mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Contact Information
              </h3>
              
              <div className="space-y-4">
                {/* Email Box */}
                <div className={`p-5 rounded-2xl border flex items-center justify-between ${
                  isDark ? 'bg-slate-900/40 border-white/5' : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Address</p>
                      <a href={`mailto:${PERSONAL_INFO.email}`} className={`text-sm font-semibold font-mono-code ${isDark ? 'text-white hover:text-emerald-400' : 'text-slate-900 hover:text-emerald-600'}`}>
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Box */}
                <div className={`p-5 rounded-2xl border flex items-center justify-between ${
                  isDark ? 'bg-slate-900/40 border-white/5' : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">WhatsApp & Call</p>
                      <a href={`tel:${PERSONAL_INFO.phone}`} className={`text-sm font-semibold font-mono-code ${isDark ? 'text-white hover:text-emerald-400' : 'text-slate-900 hover:text-emerald-600'}`}>
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                    title="Copy Phone"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Box */}
                <div className={`p-5 rounded-2xl border flex items-center justify-between ${
                  isDark ? 'bg-slate-900/40 border-white/5' : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Location</p>
                      <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {PERSONAL_INFO.location}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono-code font-bold text-emerald-400 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                    UTC+3 EAT
                  </span>
                </div>

                {/* WhatsApp Chat Quick Box */}
                <div className={`p-5 rounded-2xl border flex items-center justify-between ${
                  isDark ? 'bg-slate-900/40 border-white/5' : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Instant WhatsApp</p>
                      <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        Direct chat for rapid inquiries
                      </p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${PERSONAL_INFO.whatsapp}?text=Hi%20Vincent,%20I%20saw%20your%20portfolio!`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-900 flex items-center gap-1.5 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                  >
                    <span>Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Social Profile Links */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Professional Profiles</p>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 rounded-2xl bg-slate-900/40 border border-white/5 text-slate-300 hover:text-white hover:border-emerald-500/30 text-xs font-semibold transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                {PERSONAL_INFO.linkedin && (
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-3 rounded-2xl bg-slate-900/40 border border-white/5 text-slate-300 hover:text-white hover:border-emerald-500/30 text-xs font-semibold transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>

            {/* Availability Footer Card */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-emerald-500/20">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <h4 className="text-sm font-bold text-white font-heading">Industrial Attachment</h4>
              </div>
              <p className="text-xs text-emerald-300 font-semibold leading-relaxed mb-2">
                {PERSONAL_INFO.attachment}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {PERSONAL_INFO.status}. Email and WhatsApp are the fastest ways to reach me.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className={`p-8 rounded-2xl border shadow-2xl ${
              isDark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200'
            }`}>
              {submitted ? (
                <div className="py-16 text-center flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-white">Your email client should now be open</h3>
                  <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                    Your message about "{formData.subject}" has been pre-filled and addressed to{' '}
                    <strong className="text-emerald-400">{PERSONAL_INFO.email}</strong>. Press send in your mail app to deliver it.
                  </p>
                  <p className="text-xs text-slate-500 max-w-md">
                    Nothing opened? Use one of the direct options below.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="px-5 py-3 rounded-xl font-bold text-xs bg-emerald-500 text-slate-900 hover:bg-emerald-400 flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email directly</span>
                    </a>
                    <a
                      href={`https://wa.me/${PERSONAL_INFO.whatsapp}?text=${encodeURIComponent(`Hi Vincent, I saw your portfolio. Topic: ${formData.subject}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-xl font-bold text-xs bg-slate-800 text-white hover:bg-slate-700 flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', subject: subjects[0], message: '' });
                      }}
                      className="px-5 py-3 rounded-xl font-bold text-xs border border-white/10 text-slate-300 hover:text-white"
                    >
                      Write another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className={`text-xl font-bold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Send Direct Message
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Jane Doe / Hiring Manager"
                        className={`w-full px-4 py-3 rounded-xl text-xs sm:text-sm border outline-none transition-all ${
                          isDark
                            ? 'bg-slate-950 border-white/5 text-white focus:border-emerald-500/50'
                            : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-emerald-500'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Your Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. jane@company.com"
                        className={`w-full px-4 py-3 rounded-xl text-xs sm:text-sm border outline-none transition-all ${
                          isDark
                            ? 'bg-slate-950 border-white/5 text-white focus:border-emerald-500/50'
                            : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-emerald-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Subject Pills Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Primary Topic</label>
                    <div className="flex flex-wrap gap-2">
                      {subjects.map((sub) => (
                        <button
                          type="button"
                          key={sub}
                          onClick={() => setFormData({ ...formData, subject: sub })}
                          className={`px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                            formData.subject === sub
                              ? 'bg-emerald-500 text-slate-900 font-bold'
                              : isDark
                              ? 'bg-slate-950 border border-white/5 text-slate-400 hover:text-white'
                              : 'bg-slate-100 border border-slate-200 text-slate-700'
                          }`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Message Content</label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share project details, interview schedule, or questions..."
                      className={`w-full px-4 py-3 rounded-xl text-xs sm:text-sm border outline-none transition-all ${
                        isDark
                          ? 'bg-slate-950 border-white/5 text-white focus:border-emerald-500/50'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-emerald-500'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-extrabold text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-[0_0_15px_rgba(16,185,129,0.25)] flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-[1.01]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Compose Email to Vincent Kirui</span>
                  </button>

                  <p className="text-[11px] text-center text-slate-500">
                    This opens your email app with the message pre-filled. Prefer WhatsApp or plain email? Use the direct contact options on the left.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
