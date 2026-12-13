import { useState } from 'react';
import { motion } from 'motion/react';
import { Circle, Disc, PlusCircle, Repeat, Shuffle } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

type ProblemType = 'P' | 'A' | 'V';

const PROBLEM_META: Record<
  ProblemType,
  { name: string; formula: string; prompt: string; accent: string }
> = {
  P: {
    name: 'Perimeter',
    formula: 'C = 2πr',
    prompt: 'Calculate the outer circumference of a circular track.',
    accent: 'border-[#2563EB] bg-sky-50 dark:bg-sky-950/50 text-[#2563EB] dark:text-sky-300',
  },
  A: {
    name: 'Area',
    formula: 'A = πr²',
    prompt: 'Determine the surface coverage inside a round disk.',
    accent: 'border-[#FF5A1F] bg-orange-50 dark:bg-orange-950/50 text-[#FF5A1F] dark:text-orange-300',
  },
  V: {
    name: 'Volume',
    formula: 'V = 4/3πr³',
    prompt: 'Measure the 3D capacity inside a spherical tank.',
    accent:
      'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300',
  },
};

const BLOCKED_SEQUENCE: ProblemType[] = ['P', 'P', 'P', 'P', 'A', 'A', 'A', 'A', 'V', 'V', 'V', 'V'];
const INTERLEAVED_SEQUENCE: ProblemType[] = ['P', 'A', 'V', 'A', 'V', 'P', 'V', 'P', 'A', 'P', 'V', 'A'];

export function InterleavingLab() {
  const [mode, setMode] = useState<'interleaving' | 'blocking'>('interleaving');
  const [selectedSlot, setSelectedSlot] = useState<number>(1);

  const sequence = mode === 'blocking' ? BLOCKED_SEQUENCE : INTERLEAVED_SEQUENCE;
  const activeType = sequence[selectedSlot] ?? sequence[0];
  const prevType = selectedSlot > 0 ? sequence[selectedSlot - 1] : null;
  const switchedStrategy = prevType !== null && prevType !== activeType;
  const activeMeta = PROBLEM_META[activeType];

  const renderSymbol = (type: ProblemType) => {
    if (type === 'P') return <Circle className="h-4 w-4 mx-auto" />;
    if (type === 'A') return <Disc className="h-4 w-4 mx-auto" />;
    return <PlusCircle className="h-4 w-4 mx-auto" />;
  };

  return (
    <ScrollReveal>
      <section id="interleaving" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-zinc-950 dark:border-zinc-800 pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
            03. Interleaving vs. Blocking Practice
          </h2>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Module 4 · Pattern Discrimination Lab
          </p>
        </div>

        <div className="rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-[4px_4px_0px_#18181b] dark:shadow-[4px_4px_0px_#27272a] space-y-6">
          {/* Header & Mode Segmented Switch */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                Pattern Discrimination Trainer
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Toggle schedules and click any problem tile to see if your brain stays on autopilot or
                actively picks a strategy.
              </p>
            </div>

            <div className="inline-flex rounded-xl border-2 border-zinc-950 dark:border-zinc-700 bg-neutral-100 dark:bg-zinc-800 p-1 shrink-0">
              <button
                type="button"
                onClick={() => setMode('blocking')}
                data-cursor="BLOCKED"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-mono text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'blocking'
                    ? 'bg-amber-400 text-zinc-950 shadow-[1px_1px_0px_#18181b]'
                    : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                <Repeat className="h-3.5 w-3.5" />
                <span>Blocked (AAA-BBB)</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('interleaving')}
                data-cursor="MIXED"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-mono text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'interleaving'
                    ? 'bg-[#B8FF00] text-zinc-950 shadow-[1px_1px_0px_#18181b]'
                    : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Interleaved (ABC-BCA)</span>
              </button>
            </div>
          </div>

          {/* 12-Problem Interactive Sequence */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-neutral-50 dark:bg-zinc-800/40 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                Schedule: {mode === 'blocking' ? 'Blocked Repetition' : 'Interleaved Mixed Set'}
              </span>
              <span>Perimeter (2πr) · Area (πr²) · Volume (4/3πr³)</span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2.5">
              {sequence.map((type, idx) => {
                const isSelected = idx === selectedSlot;
                const meta = PROBLEM_META[type];
                return (
                  <motion.button
                    key={`${mode}-${idx}`}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.02, duration: 0.2 }}
                    onClick={() => setSelectedSlot(idx)}
                    data-cursor="INSPECT"
                    className={`rounded-xl border-2 p-2.5 text-center font-mono transition-all ${
                      meta.accent
                    } ${
                      isSelected
                        ? 'ring-2 ring-zinc-950 dark:ring-[#B8FF00] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 scale-[1.03]'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    {renderSymbol(type)}
                    <div className="mt-1 text-[11px] font-bold tabular-nums">#{idx + 1}</div>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Slot Inspection Readout */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-3.5">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="font-bold text-zinc-950 dark:text-white tabular-nums">
                    Problem #{selectedSlot + 1} · {activeMeta.name} ({activeMeta.formula})
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{activeMeta.prompt}</p>
              </div>
              <span
                className={`font-mono text-xs font-bold px-2.5 py-1 rounded border whitespace-nowrap shrink-0 ${
                  switchedStrategy
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                }`}
              >
                {selectedSlot === 0
                  ? 'Initial Selection'
                  : switchedStrategy
                  ? 'Strategy Switch Required'
                  : 'Same Formula Repeated'}
              </span>
            </div>
          </div>

          {/* Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className={`rounded-xl border-2 p-5 transition-opacity ${
                mode === 'blocking'
                  ? 'border-amber-500 bg-amber-50/60 dark:bg-amber-950/20 opacity-100'
                  : 'border-zinc-200 dark:border-zinc-800 opacity-60'
              }`}
            >
              <p className="font-mono text-xs font-bold text-amber-700 dark:text-amber-400 mb-1.5">
                Blocking Outcome · Autopilot Risk
              </p>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                Repeating the same formula back-to-back puts the brain on autopilot. Practice feels
                effortless, but test scores drop when mixed problems force you to choose a tool.
              </p>
            </div>

            <div
              className={`rounded-xl border-2 p-5 transition-opacity ${
                mode === 'interleaving'
                  ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 opacity-100'
                  : 'border-zinc-200 dark:border-zinc-800 opacity-60'
              }`}
            >
              <p className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1.5">
                Interleaving Outcome · Schema Discrimination
              </p>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                Switching formulas from item to item forces conscious strategy selection alongside
                procedural execution—building durable neural manifolds that survive real exams.
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
