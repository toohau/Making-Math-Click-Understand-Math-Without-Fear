import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { TopBar } from './components/TopBar';
import { DynamicCursor } from './components/DynamicCursor';
import { ScrollProgressBar } from './components/ScrollReveal';
import { HeroSection } from './components/HeroSection';
import { DualSystemsLab } from './components/DualSystemsLab';
import { Rule85Lab } from './components/Rule85Lab';
import { InterleavingLab } from './components/InterleavingLab';
import { ModulesMatrix } from './components/ModulesMatrix';
import { RetrievalQuiz } from './components/RetrievalQuiz';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('synapse-theme');
    if (saved) return saved === 'dark';
    return false;
  });

  const [cursorEnabled, setCursorEnabled] = useState<boolean>(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('synapse-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('synapse-theme', 'light');
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-neutral-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 studio-grid transition-colors duration-200">
        <ScrollProgressBar />
        <DynamicCursor enabled={cursorEnabled} />
        <TopBar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-16">
          <HeroSection
            cursorEnabled={cursorEnabled}
            onToggleCursor={() => setCursorEnabled((prev) => !prev)}
          />
          <DualSystemsLab />
          <Rule85Lab />
          <InterleavingLab />
          <ModulesMatrix />
          <RetrievalQuiz />
        </main>

        <footer className="mt-16 border-t-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-8">
          <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs text-zinc-600 dark:text-zinc-400">
            <p>
              Synapse Lab · Based on <em>Making Math Click</em> (Modules 1–4) &amp;{' '}
              <em>The Memory Paradox</em>
            </p>
            <div className="flex items-center gap-4">
              <span>Sources: Oakley, Sejnowski, Duffy &amp; Sorby</span>
              <a
                href="#top"
                data-cursor="TOP"
                className="font-semibold text-zinc-950 dark:text-[#B8FF00] hover:underline whitespace-nowrap shrink-0"
              >
                Back to top
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
