import { useEffect, useRef, useState } from 'react';

interface DynamicCursorProps {
  enabled: boolean;
}

export function DynamicCursor({ enabled }: DynamicCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'action' | 'pressed'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('[data-cursor], button, a, input[type="range"]') as HTMLElement | null;

      if (interactiveEl) {
        const customLabel = interactiveEl.getAttribute('data-cursor') || '';
        setLabel(customLabel);
        setCursorVariant('action');
      } else {
        setLabel('');
        setCursorVariant('default');
      }
    };

    const handleMouseDown = () => setCursorVariant('pressed');
    const handleMouseUp = () => setCursorVariant((prev) => (prev === 'pressed' ? 'action' : prev));
    const handleMouseLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden lg:block overflow-hidden">
      {/* Precision center dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-zinc-950 dark:bg-[#B8FF00] transition-opacity duration-150"
      />
      {/* Trailing kinetic frame / contextual tag */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center transition-[width,height,background-color,border-color] duration-150 ease-out ${
          label
            ? '-ml-10 -mt-4 h-8 px-3 rounded-md bg-[#B8FF00] text-zinc-950 border-2 border-zinc-950 shadow-[2px_2px_0px_#18181b] font-mono text-[10px] font-bold tracking-wider uppercase'
            : cursorVariant === 'action'
            ? '-ml-5 -mt-5 h-10 w-10 rounded-full border-2 border-[#FF5A1F] bg-[#FF5A1F]/10'
            : cursorVariant === 'pressed'
            ? '-ml-3 -mt-3 h-6 w-6 rounded-full border-2 border-zinc-950 dark:border-[#B8FF00] scale-75'
            : '-ml-4 -mt-4 h-8 w-8 rounded-full border-[1.5px] border-zinc-900/60 dark:border-zinc-100/60'
        }`}
      >
        {label}
      </div>
    </div>
  );
}
