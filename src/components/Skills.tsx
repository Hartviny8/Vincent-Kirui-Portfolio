import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code,
  Server,
  Sparkles,
  Database,
  Cloud,
  Wrench,
  Search,
  CheckCircle,
  Sliders
} from 'lucide-react';
import { SKILL_CATEGORIES, PERSONAL_INFO } from '../data/portfolioData';

export function Skills({ isDark }: { isDark: boolean }) {
  const [activeCategoryId, setActiveCategoryId] = useState(SKILL_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  // Keys match the `id` values in SKILL_CATEGORIES.
  const categoryIcons: Record<string, any> = {
    frontend: Code,
    backend: Server,
    databases: Database,
    deployment: Cloud,
    tools: Wrench,
    'ai-productivity': Sparkles,
  };

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeCategoryId) || SKILL_CATEGORIES[0];

  const query = searchQuery.trim().toLowerCase();
  const filteredSkills = query
    ? SKILL_CATEGORIES.flatMap((cat) =>
        cat.skills
          .filter((s) => s.name.toLowerCase().includes(query))
          .map((s) => ({ ...s, categoryName: cat.name }))
      )
    : null;

  return (
    <section id="skills" className={`py-24 relative ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest mb-3">
            <Sliders className="w-3.5 h-3.5" /> Technical Skills
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Tools & Technologies
          </h2>
          <p className={`mt-4 text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Frontend, backend, databases, deployment, development tooling, and the AI tools used across the software development lifecycle.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-10 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any skill (e.g. React, FastAPI, PostgreSQL)..."
            aria-label="Search skills"
            className={`w-full pl-11 pr-4 py-3 rounded-2xl text-xs sm:text-sm font-medium border outline-none transition-all ${
              isDark
                ? 'bg-slate-900/40 border-white/5 text-white focus:border-emerald-500/50'
                : 'bg-slate-100 border-slate-200 text-slate-900 focus:border-emerald-500'
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-emerald-400 font-bold px-2 py-1 rounded bg-slate-800"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Tabs */}
        {!searchQuery && (
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {SKILL_CATEGORIES.map((cat) => {
              const IconComp = categoryIcons[cat.id] || Code;
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-slate-900 font-bold shadow-[0_0_12px_rgba(16,185,129,0.25)] scale-105'
                      : isDark
                      ? 'bg-slate-900/40 border border-white/5 text-slate-400 hover:text-white hover:border-emerald-500/30'
                      : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <IconComp className="w-4 h-4" />
                  <span>{cat.name}</span>
                  <span className="text-[10px] font-mono-code opacity-70">{cat.skills.length}</span>
                </button>
              );
            })}
          </div>
        )}

        <AnimatePresence mode="wait">
          {searchQuery ? (
            <motion.div
              key="search-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredSkills && filteredSkills.length > 0 ? (
                filteredSkills.map((skill, idx) => (
                  <div
                    key={skill.name + idx}
                    className={`p-5 rounded-2xl border flex items-center justify-between gap-3 ${
                      isDark ? 'bg-slate-900/40 border-white/5' : 'bg-slate-50 border-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className={`text-sm font-semibold font-heading truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 shrink-0">
                      {skill.categoryName}
                    </span>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-slate-400">
                  No skills matched "{searchQuery}". Try React, Python, PostgreSQL, or Vercel.
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {activeCategory.description && (
                <p className={`text-center text-sm max-w-3xl mx-auto mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {activeCategory.description}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeCategory.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`p-5 rounded-2xl border flex items-center gap-3 transition-all hover:border-emerald-500/30 ${
                      isDark ? 'bg-slate-900/40 border-white/5' : 'bg-slate-50 border-slate-200 shadow-sm'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className={`text-sm font-semibold font-heading ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI applications — CV: "Apply AI to" */}
        {!searchQuery && activeCategory.id === 'ai-productivity' && (
          <div className="mt-10 max-w-4xl mx-auto text-center">
            <h3 className={`text-sm font-bold uppercase tracking-wider mb-4 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Applied To
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {PERSONAL_INFO.aiApplications.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono-code bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
