import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  FileCode, 
  Palette, 
  Terminal, 
  Zap, 
  Database, 
  Layers, 
  Sparkles, 
  Bot, 
  Workflow, 
  Settings, 
  GitBranch,
  Cpu
} from 'lucide-react';
import { TECH_GRID } from '../data/portfolioData';

export function TechStackGrid({ isDark }: { isDark: boolean }) {
  const [filter, setFilter] = useState('All');

  const iconMap: Record<string, any> = {
    Code: Code,
    FileCode: FileCode,
    Palette: Palette,
    Terminal: Terminal,
    Zap: Zap,
    Database: Database,
    Layers: Layers,
    Sparkles: Sparkles,
    Bot: Bot,
    Workflow: Workflow,
    Settings: Settings,
    GitBranch: GitBranch,
  };

  // Derived from the data so a filter can never render an empty grid. The
  // hardcoded list previously offered "Automation", which matched zero items.
  const categories = ['All', ...Array.from(new Set(TECH_GRID.map((item) => item.category)))];

  const filteredItems = filter === 'All'
    ? TECH_GRID
    : TECH_GRID.filter((item) => item.category === filter);

  return (
    <section id="tech-stack" className={`py-24 relative ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30 uppercase tracking-widest mb-3">
            <Cpu className="w-3.5 h-3.5" /> Technical Arsenal
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Interactive Tech Stack
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            The core technologies I work with, and the competency each one supports.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 scale-105'
                  : isDark
                  ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                  : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((tech, idx) => {
            const IconComp = iconMap[tech.icon] || Code;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04, duration: 0.3 }}
                className={`p-6 rounded-3xl border flex flex-col justify-between transition-all hover:-translate-y-1 group relative overflow-hidden ${
                  isDark
                    ? 'bg-slate-900/80 border-slate-800 hover:border-amber-500/50 hover:bg-slate-900'
                    : 'bg-slate-50 border-slate-200 shadow-sm hover:border-amber-500/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-2xl bg-amber-500/15 text-amber-400 group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                      {tech.category}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold font-heading mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {tech.name}
                  </h3>
                </div>

                {/* Core Competency this technology maps to, quoted from the CV. */}
                <div className="pt-3 border-t border-slate-800/80">
                  <span className="text-[11px] text-slate-400 leading-snug">{tech.useCase}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
