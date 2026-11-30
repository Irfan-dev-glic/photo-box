import { useEffect, useRef, useState } from 'react';

interface Props {
  value: number;
  suffix?: string;
  label: string;
}

export function AnimatedCounter({ value, suffix = '', label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || value === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 900;
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="rounded-3xl border-2 border-[var(--stroke-color)] bg-[var(--surface)] p-6">
      <div className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-[var(--text)] sm:text-5xl">
        {display.toLocaleString('id-ID')}
        <span className="text-[#C6FF3D] bg-[#0A0A0A] px-1.5 py-0.5 rounded-lg ml-1 text-2xl sm:text-3xl align-middle">
          {suffix}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">{label}</p>
    </div>
  );
}
