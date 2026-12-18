import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

export default function EnquiryDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Admission Enquiry Drawer"
          className="fixed inset-0 z-[60] flex justify-end bg-[#091712]/75 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-xl overflow-y-auto bg-[#F7F4EE] p-5 sm:p-8 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B41E2D]">
                Quick Enquiry
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry drawer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EAE4D8] text-[#0F231C] hover:bg-[#0F231C] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <EnquiryForm title="Admission Enquiry 2027 – 28" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
