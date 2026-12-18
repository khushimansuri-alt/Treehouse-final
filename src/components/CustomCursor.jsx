import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });
  const [hovering, setHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 28, stiffness: 320 });
  const springY = useSpring(cursorY, { damping: 28, stiffness: 320 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const onOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, select, textarea')) {
        setHovering(true);
      }
    };

    const onOut = (e) => {
      if (e.target.closest('a, button, [role="button"], input, select, textarea')) {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, [cursorX, cursorY, enabled]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      animate={{
        scale: hovering ? 2.1 : 1,
        backgroundColor: hovering ? 'rgba(180, 30, 45, 0.14)' : 'rgba(15, 35, 28, 0.12)',
        borderColor: hovering ? 'rgba(180, 30, 45, 0.65)' : 'rgba(15, 35, 28, 0.4)',
      }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed top-0 left-0 z-[70] -ml-3.5 -mt-3.5 h-7 w-7 rounded-full border backdrop-blur-[1px]"
    />
  );
}
