import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Gauge } from 'lucide-react';
import { INSTRUCTION_STEPS } from '../data/cognitiveData';
import { ScrollReveal } from './ScrollReveal';

export function Rule85Lab() {
  const [accuracy, setAccuracy] = useState(85);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const svgX = 40 + ((accuracy - 40) / 60) * 340;
  const distFrom85 = Math.abs(accuracy - 85);
  const svgY = Math.min(130, 30 + Math.pow(distFrom85, 1.55) * 0.45);
  const gain = Math.max(12, Math.round(100 - distFrom85 * 1.8));

  const zone =
    accuracy >= 80 && accuracy <= 90
      ? 'optimal'
      : accuracy < 80
      ? 'overload'
      : 'autopilot';

  const currentStep = INSTRUCTION_STEPS[activeStepIdx];

  return (
    <ScrollReveal>
      <section id="rule-85" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-zinc-950 dark:border-zinc-800 pb-3">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
            02. The 85% Rule &amp; Scaffolding Calibration
          </h2>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Module 2 · Wilson et al. (2019) &amp; Direct Instruction
          </p>
        </div>

        <div className="rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-[4px_4px_0px_#18181b] dark:shadow-[4px_4px_0px_#27272a]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Slider + Interactive "I Do, We Do, You Do" Stepper */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  Goldilocks Principle · Optimal Challenge
                </p>
                <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white mb-2">
                  Calibrate Difficulty for Peak Plasticity
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Neural connections grow fastest when practice feels challenging yet winnable—around
                  85% accuracy (15% productive errors). Slide below to inspect the response curve.
                </p>
              </div>

              {/* Labeled Difficulty Slider */}
              <div className="space-y-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-neutral-50 dark:bg-zinc-800/50 p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <label htmlFor="accuracy-slider" className="font-bold text-zinc-700 dark:text-zinc-300">
                    Accuracy Target: <span className="tabular-nums text-zinc-950 dark:text-white">{accuracy}%</span>
                  </label>
                  <span
                    className={`font-bold tabular-nums ${
                      zone === 'optimal'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : zone === 'overload'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {zone === 'optimal'
                      ? 'Sweet Spot (80–90%)'
                      : zone === 'overload'
                      ? 'Too Hard · Overload'
                      : 'Too Easy · Autopilot'}
                  </span>
                </div>

                <input
                  id="accuracy-slider"
                  type="range"
                  min={40}
                  max={100}
                  value={accuracy}
                  onChange={(e) => setAccuracy(Number(e.target.value))}
                  data-cursor="DRAG"
                  className="brutal-slider w-full"
                />

                <div className="flex justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                  <span>40% (Overload)</span>
                  <span>85% (Optimal)</span>
                  <span>100% (Autopilot)</span>
                </div>
              </div>

              {/* Interactive Direct Instruction Sequence */}
              <div className="space-y-3">
                <p className="font-mono text-xs font-bold text-zinc-600 dark:text-zinc-400">
                  Direct Instruction Fade-Out Sequence (Click a stage)
                </p>

                <div className="grid grid-cols-3 gap-2.5">
                  {INSTRUCTION_STEPS.map((item, idx) => {
                    const active = idx === activeStepIdx;
                    return (
                      <motion.button
                        key={item.step}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setActiveStepIdx(idx)}
                        data-cursor="INSPECT"
                        className={`rounded-xl border-2 p-3 text-left transition-colors ${
                          active
                            ? 'border-zinc-950 bg-[#B8FF00] text-zinc-950 shadow-[2px_2px_0px_#18181b]'
                            : 'border-zinc-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-zinc-800 dark:text-zinc-200 hover:border-zinc-950 dark:hover:border-zinc-400'
                        }`}
                      >
                        <div className="font-mono text-[11px] font-bold opacity-75 tabular-nums">
                          Step {item.step}
                        </div>
                        <div className="font-display text-base font-extrabold">{item.title}</div>
                        <div className="text-[11px] truncate">{item.actor}</div>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-neutral-50 dark:bg-zinc-800/50 p-4 text-xs space-y-1.5">
                  <p className="font-semibold text-zinc-950 dark:text-white">{currentStep.summary}</p>
                  <p className="font-mono text-zinc-600 dark:text-zinc-400">{currentStep.rule}</p>
                </div>
              </div>
            </div>

            {/* Right Column: Live Plasticity Curve & Telemetry */}
            <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border-2 border-zinc-950 dark:border-zinc-700 bg-zinc-950 text-zinc-50 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs font-bold text-zinc-300">
                  Neural Plasticity Curve
                </span>
                <div
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                    zone === 'optimal'
                      ? 'bg-[#B8FF00] text-zinc-950'
                      : zone === 'overload'
                      ? 'bg-red-500 text-white'
                      : 'bg-amber-400 text-zinc-950'
                  }`}
                >
                  {zone === 'optimal' ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : zone === 'overload' ? (
                    <AlertCircle className="h-3.5 w-3.5" />
                  ) : (
                    <Gauge className="h-3.5 w-3.5" />
                  )}
                  <span>Gain: {gain}% Max</span>
                </div>
              </div>

              <svg
                viewBox="0 0 400 170"
                className="w-full h-56 rounded-xl border border-zinc-800 bg-zinc-900"
                role="img"
                aria-label="Neural plasticity learning curve peaking at 85 percent accuracy"
              >
                {/* Axes */}
                <line x1="40" y1="138" x2="382" y2="138" stroke="#52525B" strokeWidth="1.5" />
                <line x1="40" y1="18" x2="40" y2="138" stroke="#52525B" strokeWidth="1.5" />

                {/* 85% Optimal Band */}
                <rect x="266" y="18" width="46" height="120" fill="rgba(184, 255, 0, 0.14)" />
                <text
                  x="289"
                  y="13"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  fill="#B8FF00"
                  textAnchor="middle"
                >
                  85% TARGET ZONE
                </text>

                {/* Learning Curve */}
                <path
                  d="M 40 130 Q 150 124, 220 78 T 289 30 T 355 98 L 380 120"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Vertical Guide Line */}
                <line
                  x1={svgX}
                  y1={svgY}
                  x2={svgX}
                  y2="138"
                  stroke="#B8FF00"
                  strokeDasharray="3 3"
                  strokeWidth="1.5"
                />

                {/* Interactive Marker */}
                <circle
                  cx={svgX}
                  cy={svgY}
                  r="7"
                  fill={zone === 'optimal' ? '#B8FF00' : zone === 'overload' ? '#EF4444' : '#F59E0B'}
                  stroke="#09090B"
                  strokeWidth="2.5"
                />

                {/* Axis Tick Labels */}
                <text x="42" y="155" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#A1A1AA">
                  40%
                </text>
                <text
                  x="289"
                  y="155"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  fill="#B8FF00"
                  textAnchor="middle"
                >
                  85%
                </text>
                <text
                  x="380"
                  y="155"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  fill="#A1A1AA"
                  textAnchor="end"
                >
                  100%
                </text>
              </svg>

              <p className="mt-4 font-mono text-xs leading-relaxed text-zinc-300 tabular-nums">
                {zone === 'optimal'
                  ? `Optimal signal: ${100 - accuracy}% prediction error drives steady synaptic rewiring without swamping working memory.`
                  : zone === 'overload'
                  ? `Overload risk: ${100 - accuracy}% error rate floods the declarative system. Add worked examples ("I Do") to restore flow.`
                  : `Autopilot zone: ${100 - accuracy}% error rate produces almost zero prediction error. Drop scaffolding and advance to "You Do".`}
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
