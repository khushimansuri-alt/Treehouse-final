import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-[85] max-w-sm rounded-[12px] bg-[#FFFFFF] p-4 shadow-2xl border border-[#E7EAE5] flex items-start gap-3"
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-5 w-5 text-[#C8202F] shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-[#064E3B] shrink-0 mt-0.5" />
          )}
          <div className="flex-1 text-sm text-[#172B2A]">
            <p className="font-semibold">{toast.title}</p>
            {toast.message && <p className="text-xs text-[#59635F] mt-0.5">{toast.message}</p>}
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="text-[#59635F] hover:text-[#172B2A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
