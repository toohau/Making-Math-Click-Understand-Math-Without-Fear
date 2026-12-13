import { Moon, Sun } from 'lucide-react';

interface TopBarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#dual-systems', label: 'Dual Systems' },
  { href: '#rule-85', label: '85% Rule' },
  { href: '#interleaving', label: 'Interleaving' },
  { href: '#modules', label: 'Modules' },
  { href: '#quick-check', label: 'Quick Check' },
];

export function TopBar({ isDark, onToggleTheme }: TopBarProps) {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-zinc-950 dark:border-zinc-800 bg-neutral-50/95 dark:bg-zinc-950/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          data-cursor="HOME"
          className="font-display text-lg font-extrabold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap shrink-0"
        >
          Synapse Lab
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor="JUMP"
              className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-[#B8FF00] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Dark / Light mode toggle) */}
        <button
          type="button"
          onClick={onToggleTheme}
          data-cursor={isDark ? 'LIGHT' : 'DARK'}
          aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="inline-flex items-center gap-2 rounded-lg border-2 border-zinc-950 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-950 dark:text-zinc-100 shadow-[2px_2px_0px_#18181b] dark:shadow-[2px_2px_0px_#B8FF00] hover:bg-[#B8FF00] hover:text-zinc-950 dark:hover:bg-[#B8FF00] dark:hover:text-zinc-950 active:translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </header>
  );
}
