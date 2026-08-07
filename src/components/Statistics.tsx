import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FolderCheck, Cpu, Users, Clock, Sparkles } from 'lucide-react';
import { STATS } from '../data/portfolioData';

function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export function Statistics({ isDark }: { isDark: boolean }) {
  if (STATS.length === 0) return null;

  const iconMap: Record<string, any> = {
    FolderCheck: FolderCheck,
    Cpu: Cpu,
    Users: Users,
    Clock: Clock,
    Sparkles: Sparkles,
  };

  return (
    <section className={`py-20 relative overflow-hidden ${isDark ? 'bg-slate-950/90' : 'bg-slate-900 text-white'}`}>
      {/* Background glow line */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-sky-500/10 blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            const IconComp = iconMap[stat.icon] || FolderCheck;

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-md flex flex-col items-center text-center group hover:border-amber-500/40 transition-all"
              >
                <div className="p-4 rounded-2xl bg-amber-500/15 text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                  <IconComp className="w-7 h-7" />
                </div>

                <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight mb-2">
                  <AnimatedCounter end={stat.value} />
                  <span className="text-amber-400">{stat.suffix}</span>
                </div>

                <h3 className="text-sm font-bold font-heading text-slate-200 mb-1">{stat.label}</h3>
                <p className="text-xs text-slate-400">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
