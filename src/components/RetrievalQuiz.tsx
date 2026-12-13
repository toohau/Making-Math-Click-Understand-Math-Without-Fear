import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/cognitiveData';
import { ScrollReveal } from './ScrollReveal';

export function RetrievalQuiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const score = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.answerIndex).length;

  const handleSelect = (questionId: number, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <ScrollReveal>
      <section id="quick-check" className="scroll-mt-24">
        <div className="rounded-2xl border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-[4px_4px_0px_#18181b] dark:shadow-[4px_4px_0px_#27272a] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div>
              <p className="font-mono text-xs font-bold text-[#2563EB] dark:text-[#B8FF00]">
                05. Active Retrieval Practice
              </p>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                Quick Knowledge Check
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-zinc-950 dark:text-white tabular-nums">
                Score: {score} / {QUIZ_QUESTIONS.length}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  data-cursor="RESET"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-zinc-950 dark:border-zinc-700 bg-neutral-100 dark:bg-zinc-800 px-3 py-1.5 font-mono text-xs font-bold text-zinc-900 dark:text-zinc-200 hover:bg-[#B8FF00] hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-5">
            {QUIZ_QUESTIONS.map((item) => {
              const chosenIdx = answers[item.id];
              const hasAnswered = chosenIdx !== undefined;
              const isCorrect = chosenIdx === item.answerIndex;

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-neutral-50/70 dark:bg-zinc-800/40 p-5 space-y-3"
                >
                  <p className="font-semibold text-sm sm:text-base text-zinc-950 dark:text-white">
                    {item.id}. {item.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {item.options.map((option, optIdx) => {
                      const isRightOption = optIdx === item.answerIndex;
                      const isUserChoice = optIdx === chosenIdx;

                      let styleClass =
                        'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-950 dark:hover:border-[#B8FF00]';

                      if (hasAnswered) {
                        if (isRightOption) {
                          styleClass =
                            'border-emerald-600 bg-emerald-600 text-white font-bold';
                        } else if (isUserChoice) {
                          styleClass = 'border-red-600 bg-red-600 text-white';
                        } else {
                          styleClass =
                            'border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 text-zinc-400 opacity-60';
                        }
                      }

                      return (
                        <motion.button
                          key={optIdx}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSelect(item.id, optIdx)}
                          data-cursor="ANSWER"
                          className={`flex items-center justify-between gap-2 rounded-lg border-2 px-3.5 py-2.5 text-left font-mono text-xs transition-colors ${styleClass}`}
                        >
                          <span>{option}</span>
                          {hasAnswered && isRightOption && <Check className="h-3.5 w-3.5 shrink-0" />}
                          {hasAnswered && isUserChoice && !isRightOption && (
                            <X className="h-3.5 w-3.5 shrink-0" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`font-mono text-xs leading-relaxed ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {isCorrect ? 'Correct · ' : 'Not quite · '}
                      {item.explanation}
                    </motion.p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
