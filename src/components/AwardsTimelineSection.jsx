import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import { AWARDS } from '../data/siteData';

export default function AwardsTimelineSection() {
  const [activeAward, setActiveAward] = useState(0);
  const selectedAward = AWARDS[activeAward];

  const handleAwardKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveAward((idx + 1) % AWARDS.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveAward((idx - 1 + AWARDS.length) % AWARDS.length);
    }
  };

  return (
    <section className="section-pad bg-[#FFFFFF] border-b border-[#E7EAE5]">
      <div className="container-site">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-[#C8202F]" />
              <span className="eyebrow text-[#064E3B] font-bold">Awards &amp; Recognition</span>
            </div>
            <h2 className="mt-2 font-display text-[1.85rem] sm:text-[2.25rem] font-medium leading-[1.16] text-[#172B2A]">
              A Legacy Honoured Globally
            </h2>
          </div>
          <p className="text-[13px] font-medium text-[#59635F]">
            Hover, click, or use arrow keys across milestones (2004–2010).
          </p>
        </div>

        {/* Two-Column Interactive Timeline */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Featured Achievement Card */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedAward.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="overflow-hidden rounded-[18px] bg-[#FAF8F2] border border-[#E7EAE5] shadow-[0_14px_36px_rgba(6,78,59,0.08)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#064E3B]">
                  <img
                    src={selectedAward.image}
                    alt={selectedAward.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#064E3B]/95 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md ring-1 ring-white/20">
                    <Award className="h-3.5 w-3.5 text-[#FFFFFF]" />
                    <span>{selectedAward.year}</span>
                  </div>
                  <div className="absolute bottom-3.5 right-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wider text-[#064E3B] backdrop-blur-sm">
                    {String(activeAward + 1).padStart(2, '0')} / {String(AWARDS.length).padStart(2, '0')}
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <span className="eyebrow text-[#C8202F] block">{selectedAward.org}</span>
                  <h3 className="mt-1.5 font-sans text-[1.15rem] sm:text-[1.25rem] font-bold leading-snug text-[#172B2A]">
                    {selectedAward.title}
                  </h3>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Vertical Timeline List */}
          <div
            role="listbox"
            aria-label="Awards timeline"
            className="lg:col-span-6 space-y-2.5"
          >
            {AWARDS.map((award, idx) => {
              const isActive = activeAward === idx;
              return (
                <button
                  key={award.title}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveAward(idx)}
                  onClick={() => setActiveAward(idx)}
                  onKeyDown={(e) => handleAwardKeyDown(e, idx)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-[14px] px-4 py-3.5 text-left transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-[#FAF8F2] border-[#064E3B]/35 border-l-4 border-l-[#064E3B] shadow-[0_8px_22px_rgba(6,78,59,0.08)]'
                      : 'bg-[#FFFFFF] border-[#E7EAE5]/80 hover:bg-[#FAF8F2]/70 hover:border-[#064E3B]/25'
                  }`}
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      className={`font-display text-[17px] sm:text-[19px] font-medium w-12 shrink-0 transition-colors ${
                        isActive ? 'text-[#C8202F]' : 'text-[#064E3B]/75 group-hover:text-[#064E3B]'
                      }`}
                    >
                      {award.year}
                    </span>

                    <div
                      className={`hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isActive
                          ? 'bg-[#064E3B] text-white'
                          : 'bg-[#064E3B]/8 text-[#064E3B] group-hover:bg-[#064E3B]/15'
                      }`}
                    >
                      <Award className="h-3.5 w-3.5" strokeWidth={1.85} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[14.5px] font-semibold leading-snug text-[#172B2A] truncate sm:whitespace-normal">
                        {award.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#59635F] truncate sm:whitespace-normal">
                        {award.org}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'text-[#C8202F] translate-x-0.5'
                        : 'text-[#59635F]/40 group-hover:text-[#064E3B] group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
