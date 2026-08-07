import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Printer,
  FileText,
  Mail,
  MapPin,
  Globe,
  Phone,
  CheckCircle2,
  Award,
  Briefcase,
  GraduationCap,
  Code,
  Languages,
  FolderGit2,
  Sparkles
} from 'lucide-react';
import {
  PERSONAL_INFO,
  EXPERIENCES,
  CERTIFICATIONS,
  SKILL_CATEGORIES,
  PROJECTS,
  SERVICES,
  CV_DATA
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

function SectionHeading({ icon: Icon, children }: { icon: any; children: ReactNode }) {
  return (
    <h4 className="text-sm font-bold font-heading uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
      <Icon className="w-4 h-4" /> {children}
    </h4>
  );
}

export function ResumeModal({ isOpen, onClose, isDark }: ResumeModalProps) {
  if (!isOpen) return null;

  const workExperience = EXPERIENCES.filter((e) => e.type === 'freelance' || e.type === 'remote');
  const volunteerExperience = EXPERIENCES.filter((e) => e.type === 'volunteer');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className={`w-full max-w-4xl rounded-3xl border shadow-2xl flex flex-col max-h-[90vh] overflow-hidden ${
            isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Header Bar */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-slate-950/80 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading">Curriculum Vitae</h3>
                <p className="text-xs text-emerald-400 font-mono-code">{PERSONAL_INFO.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-[0_0_12px_rgba(16,185,129,0.2)] transition-transform hover:scale-105 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* CV Content */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8">

            {/* Identity */}
            <div className="border-b border-white/5 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold font-heading text-emerald-400 mb-1">{PERSONAL_INFO.name}</h1>
                <p className="text-xs sm:text-sm font-semibold text-slate-300 max-w-xl">{PERSONAL_INFO.title}</p>
              </div>

              <div className="text-xs space-y-1 text-slate-400 font-mono-code shrink-0">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{PERSONAL_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-emerald-400" />
                  <span>github.com/Hartviny8</span>
                </div>
              </div>
            </div>

            {/* Industrial Attachment availability */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
              <h4 className="text-xs font-bold font-heading uppercase tracking-wider text-emerald-400 mb-1.5 flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5" /> Industrial Attachment
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed text-emerald-100">
                {PERSONAL_INFO.attachment}
              </p>
            </div>

            {/* Professional Summary */}
            <div>
              <SectionHeading icon={CheckCircle2}>Professional Summary</SectionHeading>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{CV_DATA.summary}</p>
            </div>

            {/* Core Competencies */}
            <div>
              <SectionHeading icon={Sparkles}>Core Competencies</SectionHeading>
              <div className="flex flex-wrap gap-1.5">
                {CV_DATA.coreCompetencies.map((c) => (
                  <span key={c} className="px-2.5 py-1 rounded-lg text-[11px] bg-slate-950/60 border border-white/5 text-slate-300">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <SectionHeading icon={Code}>Technical Skills</SectionHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5">
                    <h5 className="text-xs font-bold text-white mb-2">{cat.name}</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((s) => (
                        <span key={s.name} className="px-2 py-0.5 rounded text-[10px] font-mono-code bg-slate-900 border border-white/5 text-emerald-400">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Experience */}
            <div>
              <SectionHeading icon={Briefcase}>Professional Experience</SectionHeading>
              <div className="space-y-4">
                {workExperience.map((exp) => (
                  <div key={exp.id} className="p-4 rounded-2xl bg-slate-950/60 border border-white/5">
                    <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-white mb-1">
                      <span>{exp.role}</span>
                      {exp.period && <span className="text-emerald-400">{exp.period}</span>}
                    </div>
                    <p className="text-xs text-emerald-400 font-medium mb-2">
                      {exp.companyOrOrg}{exp.location ? ` — ${exp.location}` : ''}
                    </p>
                    <p className="text-xs text-slate-300 mb-2">{exp.description}</p>
                    <ul className="text-xs space-y-1 text-slate-400 pl-4 list-disc">
                      {exp.achievements.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <SectionHeading icon={FolderGit2}>Featured Projects</SectionHeading>
              <div className="space-y-3">
                {PROJECTS.map((p) => (
                  <div key={p.id} className="p-4 rounded-2xl bg-slate-950/60 border border-white/5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-white">{p.title} — {p.tagline}</span>
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                        p.status === 'Live'
                          ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10'
                          : 'text-amber-300 border-amber-500/40 bg-amber-500/10'
                      }`}>
                        {p.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mb-2">{p.description}</p>
                    {p.techStack.length > 0 && (
                      <p className="text-[11px] font-mono-code text-emerald-400 mb-1">{p.techStack.join(' • ')}</p>
                    )}
                    {(p.demoUrl || p.githubUrl) && (
                      <p className="text-[11px] font-mono-code text-slate-400">
                        {p.demoUrl && <span>Live: {p.demoUrl}</span>}
                        {p.demoUrl && p.githubUrl && <span> | </span>}
                        {p.githubUrl && <span>GitHub: {p.githubUrl}</span>}
                      </p>
                    )}
                    {p.features && p.features.length > 0 && (
                      <ul className="text-xs space-y-1 text-slate-400 pl-4 list-disc mt-2">
                        {p.features.map((f, i) => <li key={i}>{f}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <SectionHeading icon={GraduationCap}>Education</SectionHeading>
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/5">
                <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-white mb-1">
                  <span>{CV_DATA.education.degree}</span>
                  <span className="text-emerald-400">{CV_DATA.education.period}</span>
                </div>
                <p className="text-xs text-emerald-400 font-medium mb-2">
                  {CV_DATA.education.institution} — {CV_DATA.education.department}
                </p>
                <p className="text-xs text-slate-300 mb-2">
                  <strong className="text-white">Relevant Coursework:</strong> {CV_DATA.education.coursework.join(', ')}.
                </p>
                <p className="text-xs text-slate-400">
                  <strong className="text-emerald-400">Capstone Project:</strong> {CV_DATA.education.capstone}
                </p>
              </div>
            </div>

            {/* Volunteer Experience */}
            {volunteerExperience.length > 0 && (
              <div>
                <SectionHeading icon={Award}>Volunteer Experience</SectionHeading>
                <div className="space-y-3">
                  {volunteerExperience.map((exp) => (
                    <div key={exp.id} className="p-4 rounded-2xl bg-slate-950/60 border border-white/5">
                      <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-white mb-1">
                        <span>{exp.role}</span>
                        {exp.period && <span className="text-emerald-400">{exp.period}</span>}
                      </div>
                      <p className="text-xs text-emerald-400 font-medium mb-2">{exp.companyOrOrg}</p>
                      <p className="text-xs text-slate-300 mb-2">{exp.description}</p>
                      <ul className="text-xs space-y-1 text-slate-400 pl-4 list-disc">
                        {exp.achievements.map((a, i) => <li key={i}>{a}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            <div>
              <SectionHeading icon={Award}>Education & Certifications</SectionHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {CERTIFICATIONS.map((c) => (
                  <div key={c.id} className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                    <div className="font-bold text-white">{c.title}</div>
                    <div className="text-emerald-400 font-medium text-[11px]">{c.issuer}</div>
                    <div className="text-slate-400 text-[11px]">{c.date}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Digital & Online Services */}
            <div>
              <SectionHeading icon={Briefcase}>Digital & Online Services</SectionHeading>
              <div className="flex flex-wrap gap-1.5">
                {SERVICES.flatMap((s) => s.features).map((f, i) => (
                  <span key={`${f}-${i}`} className="px-2.5 py-1 rounded-lg text-[11px] bg-slate-950/60 border border-white/5 text-slate-300">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Strengths */}
            <div>
              <SectionHeading icon={CheckCircle2}>Core Strengths</SectionHeading>
              <div className="flex flex-wrap gap-1.5">
                {CV_DATA.coreStrengths.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg text-[11px] bg-slate-950/60 border border-white/5 text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Professional Interests */}
            <div>
              <SectionHeading icon={Sparkles}>Professional Interests</SectionHeading>
              <div className="flex flex-wrap gap-1.5">
                {CV_DATA.interests.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg text-[11px] bg-slate-950/60 border border-white/5 text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <SectionHeading icon={Languages}>Languages</SectionHeading>
              <div className="flex flex-wrap gap-2">
                {CV_DATA.languages.map((l) => (
                  <span key={l} className="px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {l}
                  </span>
                ))}
              </div>
            </div>

            {/* References */}
            <div className="pt-4 border-t border-white/5">
              <SectionHeading icon={CheckCircle2}>References</SectionHeading>
              <p className="text-xs text-slate-400">{CV_DATA.references}</p>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
