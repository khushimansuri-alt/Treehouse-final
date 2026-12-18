import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function CookieNotice() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !localStorage.getItem('ths_cookie_consent');
  });

  const handleChoice = (choice) => {
    localStorage.setItem('ths_cookie_consent', choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          role="region"
          aria-label="Cookie consent"
          className="hidden md:block fixed bottom-22 left-5 z-40 max-w-xs rounded-[12px] bg-[#FFFFFF] p-4 shadow-xl border border-[#E4E0D6]"
        >
          <p className="text-xs text-[#5B6B63] leading-relaxed">
            We use essential cookies to improve your browsing experience and remember preferences.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className="rounded-full bg-[#0F3D2E] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1F6B50] transition-colors cursor-pointer"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice('declined')}
              className="rounded-full border border-[#E4E0D6] px-4 py-1.5 text-xs font-semibold text-[#5B6B63] hover:text-[#14211B] transition-colors cursor-pointer"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
