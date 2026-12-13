import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { CURRICULUM_MODULES, ModuleSpec } from '../data/cognitiveData';
import { ScrollReveal } from './ScrollReveal';

type FilterCategory = 'all' | 'neuro' | 'pedagogy' | 'neurodiversity';

const FILTERS: { key: FilterCategory; label: string }[] = [
  { key: 'all', label: 'All Modules (04)' },
  { key: 'neuro', label: 'Neural Mechanisms' },
  { key: 'pedagogy', label: 'Instructional Design' },
  { key: 'neurodiversity', label: 'Neurodiversity' },
];

const ACCENT_STYLES: Record<ModuleSpec['accentColor'], string> = {
  cobalt: 'text-[#2563EB] dark:text-sky-400',
  tangerine: 'text-[#FF5A1F]',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  violet: 'text-violet-700 dark:text-violet-400',
};

export function ModulesMatrix() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedModule, setSelectedModule] = useState<ModuleSpec | null>(null);

  const visibleModules =
    filter === 'all'
      ? CURRICULUM_MODULES
      : CURRICULUM_MODULES.filter((mod) => mod.category === filter);

  useEffect(() => {
    if (!selectedModule) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedModule(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedModule]);

  return (
    <ScrollReveal>
      <section id="modules" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-zinc-950 dark:border-zinc-800 pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
            04. Curriculum Matrix (Modules 1–4)
          </h2>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Filterable Evidence Archive · Click any card to inspect
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                data-cursor="FILTER"
                className={`rounded-lg border-2 px-3.5 py-2 font-mono text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-zinc-950 bg-[#B8FF00] text-zinc-950 shadow-[2px_2px_0px_#18181b]'
                    : 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-950 dark:hover:border-zinc-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Module Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleModules.map((mod) => (
            <motion.article
              key={mod.id}
              layout
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedModule(mod)}
              data-cursor="OPEN"
              className="group cursor-pointer flex flex-col justify-between rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-[4px_4px_0px_#18181b] dark:shadow-[4px_4px_0px_#27272a] hover:shadow-[6px_6px_0px_#FF5A1F] transition-shadow"
            >
              <div>
                {/* Unboxed clean metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`font-bold ${ACCENT_STYLES[mod.accentColor]}`}>
                      {mod.number}
                    </span>
                    <span className="text-zinc-400" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">{mod.categoryLabel}</span>
                  </div>
                  <span className="text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {mod.verificationScore}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white group-hover:text-[#FF5A1F] transition-colors">
                    {mod.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-[#B8FF00] transition-colors" />
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {mod.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-4 font-mono text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5">
                <p>
                  <span className="font-bold text-zinc-900 dark:text-zinc-200">Metaphor:</span>{' '}
                  {mod.keyMetaphor}
                </p>
                <p>
                  <span className="font-bold text-zinc-900 dark:text-zinc-200">Core Rule:</span>{' '}
                  {mod.coreRule}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Full Case Study Detail Modal */}
        <AnimatePresence>
          {selectedModule && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedModule(null)}
              className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="module-modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-2xl rounded-2xl border-2 border-zinc-950 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-[8px_8px_0px_#B8FF00]"
              >
                <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                  <div>
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {selectedModule.deepDive.sourceRef}
                    </p>
                    <h3
                      id="module-modal-title"
                      className="mt-1 font-display text-2xl font-extrabold text-zinc-950 dark:text-white"
                    >
                      {selectedModule.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedModule(null)}
                    aria-label="Close module details"
                    data-cursor="CLOSE"
                    className="rounded-lg border-2 border-zinc-950 dark:border-zinc-700 p-2 text-zinc-700 dark:text-zinc-200 hover:bg-[#B8FF00] hover:text-zinc-950 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#FF5A1F]">
                      Core Mechanism · {selectedModule.deepDive.principle}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {selectedModule.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-200">
                      Key Research Findings
                    </p>
                    <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                      {selectedModule.deepDive.takeaways.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-bold text-[#2563EB] dark:text-[#B8FF00] mt-0.5 tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-neutral-50 dark:bg-zinc-800/60 p-4">
                    <p className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-200">
                      Actionable Design Move
                    </p>
                    <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                      {selectedModule.deepDive.classroomMove}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </ScrollReveal>
  );
}
