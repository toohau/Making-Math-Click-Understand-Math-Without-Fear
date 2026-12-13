import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, ArrowDownRight, MousePointer2, Sparkles } from 'lucide-react';
import { HERO_METRICS } from '../data/cognitiveData';

interface HeroSectionProps {
  cursorEnabled: boolean;
  onToggleCursor: () => void;
}

export function HeroSection({ cursorEnabled, onToggleCursor }: HeroSectionProps) {
  const [brainMode, setBrainMode] = useState<'focused' | 'diffuse'>('focused');

  return (
    <section id="top" className="space-y-8">
      {/* Split-Screen Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Brutalist Typographic Anchor */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-between rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-[4px_4px_0px_#18181b] dark:shadow-[4px_4px_0px_#27272a]"
        >
          <div className="space-y-5">
            {/* Clean unboxed metadata */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="font-mono font-semibold text-zinc-950 dark:text-[#B8FF00]">
                Cognitive Architecture
              </span>
              <span aria-hidden="true">·</span>
              <span>Making Math Click (Modules 1–4)</span>
              <span aria-hidden="true">·</span>
              <span>The Memory Paradox</span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-extrabold leading-[1.02] tracking-tight text-zinc-950 dark:text-white text-balance">
              Rewire How Your Brain Learns.
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
              An interactive lab breaking down how human memory builds durable neural schemata, why
              the 85% accuracy rule accelerates mastery, and how to outsmart cognitive overload.
            </p>

            {/* Primary CTA + Workspace Cursor FX Toggle */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.a
                whileHover={{ x: 2, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#dual-systems"
                data-cursor="LAUNCH"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-zinc-950 bg-[#B8FF00] px-5 py-3 text-sm font-bold text-zinc-950 shadow-[3px_3px_0px_#18181b] hover:bg-[#c8ff33] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start Interactive Labs</span>
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>

              <button
                type="button"
                onClick={onToggleCursor}
                data-cursor={cursorEnabled ? 'DISABLE' : 'ENABLE'}
                className="hidden lg:inline-flex items-center gap-2 rounded-xl border-2 border-zinc-950 dark:border-zinc-700 bg-neutral-100 dark:bg-zinc-800 px-4 py-3 text-xs font-semibold text-zinc-900 dark:text-zinc-200 hover:border-[#FF5A1F] transition-colors whitespace-nowrap shrink-0"
              >
                <MousePointer2 className="h-3.5 w-3.5 text-[#FF5A1F]" />
                <span>Dynamic Cursor: {cursorEnabled ? 'On' : 'Off'}</span>
              </button>
            </div>
          </div>

          {/* Cognitive Offloading Caution Callout (hairline border, no thick left bar) */}
          <div className="mt-8 rounded-xl border border-amber-400/70 dark:border-amber-700/70 bg-amber-50/80 dark:bg-amber-950/30 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Caution · Cognitive Offloading Hazard</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
              Avoid replacing active memory retrieval with instant lookup tools during early
              learning. Offloading blocks neural manifold formation and creates fragile competence.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Interactive Neural Mode Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col justify-between rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-zinc-950 text-zinc-50 p-6 sm:p-8 shadow-[4px_4px_0px_#FF5A1F]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-zinc-400">Interactive Neural Preview</p>
              <h2 className="font-display text-xl font-bold text-white">
                {brainMode === 'focused' ? 'Focused Pinball Mode' : 'Diffuse Creative Mode'}
              </h2>
            </div>

            {/* Mode Switcher */}
            <div className="inline-flex rounded-lg border border-zinc-700 bg-zinc-900 p-1">
              <button
                type="button"
                onClick={() => setBrainMode('focused')}
                data-cursor="FOCUS"
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  brainMode === 'focused'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Focused
              </button>
              <button
                type="button"
                onClick={() => setBrainMode('diffuse')}
                data-cursor="DIFFUSE"
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  brainMode === 'diffuse'
                    ? 'bg-[#FF5A1F] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Diffuse
              </button>
            </div>
          </div>

          {/* Animated SVG Neural Pinball Diagram */}
          <div className="my-6 flex-1 flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 overflow-hidden">
            <svg viewBox="0 0 320 220" className="w-full h-52" role="img" aria-label="Neural mode pathway diagram">
              {/* Background grid dots */}
              {Array.from({ length: 48 }).map((_, i) => {
                const x = 24 + (i % 8) * 39;
                const y = 24 + Math.floor(i / 8) * 34;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={brainMode === 'focused' ? 4.5 : 2.5}
                    className={
                      brainMode === 'focused'
                        ? 'fill-zinc-700 transition-all duration-300'
                        : 'fill-zinc-700/70 transition-all duration-300'
                    }
                  />
                );
              })}

              {/* Pathway Animation */}
              {brainMode === 'focused' ? (
                <g>
                  <motion.path
                    key="focused-path"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    d="M 63 58 L 102 58 L 141 92 L 102 126 L 141 126 L 180 92"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[
                    [63, 58],
                    [102, 58],
                    [141, 92],
                    [102, 126],
                    [141, 126],
                    [180, 92],
                  ].map(([cx, cy], idx) => (
                    <motion.circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.08, duration: 0.25 }}
                      fill="#B8FF00"
                      stroke="#09090B"
                      strokeWidth="2"
                    />
                  ))}
                </g>
              ) : (
                <g>
                  <motion.path
                    key="diffuse-path"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    d="M 35 160 Q 90 30, 170 85 T 285 45 Q 240 175, 130 165 T 275 150"
                    fill="none"
                    stroke="#FF5A1F"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {[
                    [35, 160],
                    [170, 85],
                    [285, 45],
                    [130, 165],
                    [275, 150],
                  ].map(([cx, cy], idx) => (
                    <motion.circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="7"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.1, duration: 0.25 }}
                      fill="#FF5A1F"
                      stroke="#B8FF00"
                      strokeWidth="2"
                    />
                  ))}
                </g>
              )}
            </svg>
          </div>

          {/* Explanation Footer */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#B8FF00]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {brainMode === 'focused'
                  ? 'Tight bumpers · Direct problem execution'
                  : 'Wide bumpers · Cross-network synthesis'}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-300">
              {brainMode === 'focused'
                ? 'Tightly spaced neural bumpers fire rapidly along familiar pathways—ideal for deliberate practice and precise calculations.'
                : 'Widely spaced bumpers let thoughts travel across distant brain regions, sparking creative leaps when you step away from a problem.'}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Full-Width 4-Column KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {HERO_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5"
          >
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{metric.label}</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white tabular-nums">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{metric.detail}</p>
          </div>
        ))}
      </div>

      {/* Subtle Kinetic Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-xl border-2 border-zinc-950 dark:border-zinc-800 bg-[#B8FF00] text-zinc-950 py-2.5"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap font-mono text-xs font-bold tracking-wider uppercase">
          <span className="px-4">
            dual memory systems · 85% optimal accuracy · interleaved practice · spaced repetition ·
            cognitive architecture · making math click ·
          </span>
          <span className="px-4">
            dual memory systems · 85% optimal accuracy · interleaved practice · spaced repetition ·
            cognitive architecture · making math click ·
          </span>
        </div>
      </div>
    </section>
  );
}
