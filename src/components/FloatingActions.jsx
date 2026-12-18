import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, GraduationCap, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { SITE_ASSETS } from '../data/siteData';

export default function FloatingActions({ onOpenEnquiry }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Sticky WhatsApp Icon on Bottom-Left */}
      <a
        href={`https://wa.me/${SITE_ASSETS.whatsappNumber}?text=Hello%20Tree%20House%20High%20School%2C%20I%20would%20like%20to%20enquire%20about%20admissions.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-18 md:bottom-6 left-4 md:left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#1EB856] hover:scale-105 transition-all"
      >
        <FaWhatsapp className="h-6 w-6" />
      </a>

      {/* Desktop Back-to-Top & Admission Enquiry on Bottom-Right */}
      <div className="hidden md:flex fixed bottom-6 right-5 z-40 flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={onOpenEnquiry}
          aria-label="Open Admission Enquiry Form"
          className="flex items-center gap-2 rounded-full bg-[#C8202F] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xl hover:bg-[#A81A27] transition-colors cursor-pointer"
        >
          <GraduationCap className="h-4 w-4" />
          <span>Admission Enquiry</span>
        </button>

        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F3D2E] text-white shadow-lg ring-1 ring-white/20 hover:bg-[#C8202F] transition-colors cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Sticky Bottom Bar: Call | WhatsApp | Enquire */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-[#E4E0D6] bg-white shadow-[0_-4px_20px_rgba(15,61,46,0.08)]">
        <a
          href="tel:+918291116885"
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-[#0F3D2E] hover:bg-[#F7F4EE]"
        >
          <Phone className="h-4 w-4 text-[#C8202F]" />
          <span>Call</span>
        </a>
        <a
          href={`https://wa.me/${SITE_ASSETS.whatsappNumber}?text=Hello%20Tree%20House%20High%20School%2C%20I%20would%20like%20to%20enquire%20about%20admissions.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 border-x border-[#E4E0D6] py-3.5 text-xs font-semibold text-[#0F3D2E] hover:bg-[#F7F4EE]"
        >
          <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onOpenEnquiry}
          className="flex items-center justify-center gap-1.5 bg-[#C8202F] py-3.5 text-xs font-semibold text-white cursor-pointer"
        >
          <GraduationCap className="h-4 w-4" />
          <span>Enquire</span>
        </button>
      </div>
    </>
  );
}
