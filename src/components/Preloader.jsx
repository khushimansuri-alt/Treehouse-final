import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_ASSETS } from '../data/siteData';

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 680);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          aria-hidden="true"
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#091712] text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4"
          >
            <img
              src={SITE_ASSETS.emblem}
              alt=""
              className="h-16 w-16 rounded-2xl bg-white p-1.5 object-contain shadow-xl"
            />
            <div className="text-center">
              <p className="font-display text-2xl font-semibold tracking-wide text-white">
                Tree House High School
              </p>
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#E6C07B] mt-1">
                Mira Education Trust • Est. 1993
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
