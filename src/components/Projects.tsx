import { useState } from 'react';
import type React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  Layers,
  CheckCircle2,
  X,
  Maximize2,
  Wrench,
  Info,
  ImageOff
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectStatus } from '../types';

/**
 * Renders a project screenshot.
 *
 * If the file is missing, it degrades to a neutral typographic placeholder
 * rather than substituting stock or generated artwork — a project without a
 * screenshot should look like a project without a screenshot, not like one
 * illustrated with an image that isn't of it.
 */
function ProjectImage({
  src,
  alt,
  className = '',
  lazy = true,
}: {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-slate-900 text-slate-500 px-4 text-center">
        <ImageOff className="w-7 h-7" />
        <span className="text-[11px] font-medium leading-snug">{alt}</span>
        <span className="text-[10px] opacity-70">Screenshot not yet available</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : undefined}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/** Live vs In Development, so nothing implies a project ships that doesn't. */
function StatusBadge({ status, className = '' }: { status: ProjectStatus; className?: string }) {
  const isLive = status === 'Live';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md ${
        isLive
          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
          : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
      } ${className}`}
    >
      {isLive ? (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
        </span>
      ) : (
        <Wrench className="w-3 h-3" />
      )}
      {status}
    </span>
  );
}

export function Projects({ isDark }: { isDark: boolean }) {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Derived from the data, so a filter can never render an empty grid.
  const tabs = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

  const filteredProjects =
    activeTab === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className={`py-24 relative ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase tracking-widest mb-3">
            <FolderGit2 className="w-3.5 h-3.5" /> Portfolio
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Featured Projects
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            TuHire is deployed and publicly available. The remaining projects are actively in development and are labelled accordingly.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-emerald-500 text-slate-900 font-bold shadow-[0_0_12px_rgba(16,185,129,0.25)] scale-105'
                  : isDark
                  ? 'bg-slate-900/40 border border-white/5 text-slate-400 hover:text-white hover:border-emerald-500/30'
                  : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 group ${
                  isDark
                    ? 'bg-slate-900/40 border-white/5 hover:border-emerald-500/30 shadow-xl shadow-black/40'
                    : 'bg-white border-slate-200 shadow-xl hover:border-emerald-500/40'
                }`}
              >
                <div>
                  {/* Cover */}
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-950">
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                      <StatusBadge status={project.status} />
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-950/90 backdrop-blur-md text-slate-300 border border-white/10">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="p-2 rounded-xl bg-slate-950/80 backdrop-blur-md text-white hover:text-emerald-400 border border-white/10"
                        title="Expand details"
                        aria-label={`Expand details for ${project.title}`}
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold font-heading text-white drop-shadow-md">
                        {project.title}
                      </h3>
                      <p className="text-xs text-emerald-300 font-medium line-clamp-1">{project.tagline}</p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {project.description}
                    </p>

                    {project.features && project.features.length > 0 && (
                      <div className="space-y-1.5 mb-6">
                        {project.features.slice(0, 3).map((feat) => (
                          <div key={feat} className="flex items-start gap-2 text-xs">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {project.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-code font-medium border ${
                              isDark
                                ? 'bg-slate-950 border-white/5 text-emerald-400'
                                : 'bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer actions — only real links render */}
                <div className="p-6 pt-0 flex items-center gap-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-[0_0_12px_rgba(16,185,129,0.2)] transition-all cursor-pointer"
                  >
                    <span>View Project Details</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-2.5 rounded-xl border transition-all ${
                        isDark
                          ? 'bg-slate-950 border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                      }`}
                      title="Open live demo"
                      aria-label={`Open live demo of ${project.title}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-2.5 rounded-xl border transition-all ${
                        isDark
                          ? 'bg-slate-950 border-white/5 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                      }`}
                      title="View GitHub repository"
                      aria-label={`View GitHub repository for ${project.title}`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`w-full max-w-3xl rounded-3xl border p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] ${
                isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <StatusBadge status={selectedProject.status} />
                    {selectedProject.role && (
                      <span className="text-xs font-mono-code font-bold text-amber-400 uppercase tracking-widest">
                        {selectedProject.role}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold font-heading">{selectedProject.title}</h3>
                  <p className="text-sm text-emerald-400">{selectedProject.tagline}</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 min-h-[180px] max-h-80">
                  <ProjectImage
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    lazy={false}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {/* Prevents a screenshot's placeholder client data being read as a real deployment. */}
                {selectedProject.imageNote && (
                  <p className="mt-2 text-[11px] text-slate-500 italic flex items-start gap-1.5">
                    <Info className="w-3.5 h-3.5 shrink-0 mt-px" />
                    <span>{selectedProject.imageNote}</span>
                  </p>
                )}

                {/* Additional screens */}
                {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      More Screens
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedProject.gallery.map((shot) => (
                        <figure key={shot.src} className="space-y-1.5">
                          <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video">
                            <ProjectImage
                              src={shot.src}
                              alt={shot.caption}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <figcaption className="text-[11px] text-slate-400 leading-snug">
                            {shot.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold font-heading text-amber-400 mb-2">Overview</h4>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {selectedProject.description}
                  </p>
                </div>

                {(selectedProject.features?.length || selectedProject.highlights?.length) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {selectedProject.features && selectedProject.features.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">Key Contributions</h4>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {selectedProject.features.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">Highlights</h4>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {selectedProject.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <Layers className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {selectedProject.techStack.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((t) => (
                        <span key={t} className="px-3 py-1 rounded-xl text-xs font-mono-code bg-slate-800 text-amber-300 border border-slate-700">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProject.status === 'In Development' && (
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                    This project is currently in development. There is no public demo or repository available yet.
                  </div>
                )}

                {(selectedProject.demoUrl || selectedProject.githubUrl) && (
                  <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-4">
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 min-w-[200px] py-3 rounded-xl font-bold text-xs bg-amber-500 text-slate-950 flex items-center justify-center gap-2 hover:bg-amber-400"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Visit Live Application</span>
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-xl font-bold text-xs bg-slate-800 text-white flex items-center justify-center gap-2 hover:bg-slate-700"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Repository</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
