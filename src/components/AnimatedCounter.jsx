import { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ target, suffix = '', padZero = false }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(padZero ? String(target).padStart(2, '0') : String(target));
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 1200;
          const from = target > 100 ? target - 40 : 0;

          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const current = Math.round(from + (target - from) * eased);
            setDisplay(padZero ? String(current).padStart(2, '0') : String(current));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, padZero]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
