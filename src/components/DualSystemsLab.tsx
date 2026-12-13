import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertOctagon, CheckCircle2, Cpu, Zap } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function DualSystemsLab() {
  const [wmVariables, setWmVariables] = useState<3 | 5 | 7>(3);
  const [isAutomated, setIsAutomated] = useState(false);

  const effectiveLoad = isAutomated ? Math.max(1, Math.ceil(wmVariables / 2)) : wmVariables;
  const isOverloaded = effectiveLoad > 4;

  return (
    <ScrollReveal>
      <section id="dual-systems" className="scroll-mt-24 space-y-6">
        {/* Clean Editorial Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-zinc-950 dark:border-zinc-800 pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
            01. Dual-System Neural Architecture
          </h2>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Module 1 · Declarative vs. Procedural Memory
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: System A & System B Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex-1 rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
              <div className="flex items-center justify-between gap-2 text-xs font-mono mb-3">
                <span className="font-bold text-[#2563EB] dark:text-sky-400">
                  System A · Declarative
                </span>
                <span className="text-zinc-500 dark:text-zinc-400">Hippocampus</span>
              </div>
              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white mb-2">
                Conscious Working Memory
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 mb-4">
                Processes unfamiliar concepts step by step. Like an octopus with only four arms, it
                holds roughly four items at once before overload hits.
              </p>
              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-3 font-mono text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                <p>Strength: Conscious reasoning &amp; novel analysis</p>
                <p>Constraint: High energy cost &amp; rapid overload</p>
              </div>
            </div>

            <div className="flex-1 rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6">
              <div className="flex items-center justify-between gap-2 text-xs font-mono mb-3">
                <span className="font-bold text-[#FF5A1F]">System B · Procedural</span>
                <span className="text-zinc-500 dark:text-zinc-400">Basal Ganglia</span>
              </div>
              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white mb-2">
                Automatic Pattern Engine
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 mb-4">
                Stores automatic skills, habits, and compressed schemata. Repeated retrieval shifts
                heavy effort from System A into effortless System B flow.
              </p>
              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-3 font-mono text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                <p>Strength: Instant recall &amp; pattern detection</p>
                <p>Payoff: Frees working memory for complex tasks</p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Working Memory "Quadrupus" Simulator */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-[4px_4px_0px_#18181b] dark:shadow-[4px_4px_0px_#27272a]">
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                    Working Memory Load Simulator
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Test how Basal Ganglia chunking keeps a 7-variable problem from overflowing.
                  </p>
                </div>

                {/* Explicit dual-coded status indicator (Icon + Text + Color) */}
                <div
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 ${
                    isOverloaded
                      ? 'border-red-600 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                      : 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  }`}
                >
                  {isOverloaded ? (
                    <AlertOctagon className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  <span>{isOverloaded ? 'Overloaded' : 'Optimal Flow'}</span>
                </div>
              </div>

              {/* Interactive Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-2">
                    1. Problem Variables
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {([3, 5, 7] as const).map((count) => {
                      const active = wmVariables === count;
                      return (
                        <motion.button
                          key={count}
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setWmVariables(count)}
                          data-cursor="SELECT"
                          className={`rounded-lg border-2 py-2.5 px-2 font-mono text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-zinc-950 bg-[#B8FF00] text-zinc-950 shadow-[2px_2px_0px_#18181b]'
                              : 'border-zinc-300 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-950 dark:hover:border-zinc-400'
                          }`}
                        >
                          {count} Items
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-2">
                    2. Basal Ganglia Automation
                  </p>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setIsAutomated((prev) => !prev)}
                    data-cursor="SWITCH"
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-lg border-2 py-2.5 px-3 font-mono text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      isAutomated
                        ? 'border-zinc-950 bg-[#FF5A1F] text-white shadow-[2px_2px_0px_#18181b]'
                        : 'border-zinc-300 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-[#FF5A1F]'
                    }`}
                  >
                    {isAutomated ? <Zap className="h-3.5 w-3.5" /> : <Cpu className="h-3.5 w-3.5" />}
                    <span>{isAutomated ? 'Expert · Auto Chunking' : 'Novice · Manual Steps'}</span>
                  </motion.button>
                </div>
              </div>

              {/* 4-Slot Quadrupus Arm Visualizer */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    Quadrupus Working Memory Slots (Cap: 4)
                  </span>
                  <span className="font-bold text-zinc-950 dark:text-white tabular-nums">
                    {effectiveLoad} / 4 Occupied
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[1, 2, 3, 4].map((slotNum) => {
                    const occupied = slotNum <= effectiveLoad;
                    return (
                      <motion.div
                        key={slotNum}
                        layout
                        animate={{
                          scale: occupied ? 1 : 0.97,
                          y: occupied ? 0 : 2,
                        }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className={`rounded-xl border-2 p-4 text-center font-mono transition-colors ${
                          occupied
                            ? isOverloaded
                              ? 'border-red-600 bg-red-100/90 dark:bg-red-950/60 text-red-900 dark:text-red-200'
                              : 'border-zinc-950 dark:border-sky-400 bg-sky-100/90 dark:bg-sky-950/50 text-zinc-950 dark:text-sky-100'
                            : 'border-dashed border-zinc-300 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/40 text-zinc-400'
                        }`}
                      >
                        <div className="text-xs font-bold tabular-nums">Arm 0{slotNum}</div>
                        <div className="mt-1 text-[11px]">
                          {occupied
                            ? isAutomated
                              ? 'Schema Chunk'
                              : 'Raw Item'
                            : 'Available'}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {isOverloaded && (
                  <p className="font-mono text-xs font-semibold text-red-600 dark:text-red-400 tabular-nums">
                    Dropped overflow: {effectiveLoad - 4} item(s) lost outside working memory
                    capacity.
                  </p>
                )}
              </div>
            </div>

            {/* Diagnostic Feedback Box */}
            <div
              className={`mt-6 rounded-xl border p-4 font-mono text-xs leading-relaxed ${
                isOverloaded
                  ? 'border-red-500/70 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200'
                  : 'border-zinc-200 dark:border-zinc-700 bg-neutral-100 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200'
              }`}
            >
              {isOverloaded
                ? `Alert: ${effectiveLoad} unchunked variables exceed the 4-slot cap. Break the procedure into smaller steps before moving forward.`
                : isAutomated
                ? `Result: Basal ganglia automaticity compresses ${wmVariables} variables into ${effectiveLoad} schema chunk(s), leaving capacity clear.`
                : `Result: Working memory holds ${effectiveLoad} raw items safely inside the 4-slot limit for conscious reasoning.`}
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
