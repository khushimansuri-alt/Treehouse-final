import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa6';
import { TESTIMONIALS_DATA } from '../data/siteData';

const REELS = TESTIMONIALS_DATA.instagramReels;

export default function InstagramReelsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % REELS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + REELS.length) % REELS.length);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % REELS.length);

  return (
    <section
      aria-label="Social Presence Instagram Reels"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="section-pad bg-[#FAF8F2] border-t border-[#E7EAE5]"
    >
      <div className="container-site">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-[#C8202F]" />
              <span className="eyebrow text-[#064E3B] font-bold inline-flex items-center gap-1.5">
                <FaInstagram className="h-3.5 w-3.5 text-[#C8202F]" />
                Social Presence • @treehousehighschoolcbse
              </span>
            </div>
            <h2 className="mt-2 text-fluid-h2 text-[#172B2A]">
              Campus Moments on Instagram
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume auto-advance' : 'Pause auto-advance'}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E7EAE5] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#172B2A] hover:border-[#064E3B] transition-colors cursor-pointer"
            >
              {paused ? <Play className="h-3.5 w-3.5 text-[#064E3B]" /> : <Pause className="h-3.5 w-3.5 text-[#C8202F]" />}
              {paused ? 'Auto: Paused' : 'Auto: Playing'}
            </button>

            <a
              href="https://www.instagram.com/treehousehighschoolcbse/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#C8202F] transition-colors"
            >
              <FaInstagram className="h-4 w-4" />
              Follow @treehousehighschoolcbse
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Desktop 4-Column Automated Showcase (Active reel highlighted automatically) */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-5">
          {REELS.map((reel, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={reel.id}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`group flex flex-col overflow-hidden rounded-[20px] bg-white border-2 transition-all duration-300 ${
                  isActive
                    ? 'border-[#064E3B] shadow-[0_20px_42px_rgba(6,78,59,0.14)] -translate-y-1.5 ring-2 ring-[#064E3B]/15'
                    : 'border-[#E7EAE5] shadow-[0_6px_18px_rgba(23,43,42,0.04)] opacity-90 hover:opacity-100'
                }`}
              >
                <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#064E3B]/5">
                  <iframe
                    src={reel.embedUrl}
                    title={reel.title}
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[#E7EAE5] px-4 py-3 bg-white">
                  <span className="text-[12.5px] font-semibold text-[#172B2A] truncate">
                    {reel.title}
                  </span>
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#C8202F] hover:text-[#064E3B]"
                  >
                    Open <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Mobile Automated Single/Two-Card Carousel */}
        <div className="lg:hidden">
          <div className="mx-auto max-w-[360px] overflow-hidden rounded-[20px] bg-white border-2 border-[#064E3B] shadow-[0_16px_36px_rgba(6,78,59,0.12)]">
            <div className="aspect-[9/14] w-full bg-[#064E3B]/5">
              <iframe
                key={REELS[activeIdx].id}
                src={REELS[activeIdx].embedUrl}
                title={REELS[activeIdx].title}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[#E7EAE5] px-4 py-3">
              <span className="text-[13px] font-semibold text-[#172B2A] truncate">
                {REELS[activeIdx].title}
              </span>
              <a
                href={REELS[activeIdx].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#C8202F]"
              >
                Instagram <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Carousel Controls & Pagination */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous reel"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7EAE5] bg-white text-[#172B2A] hover:border-[#064E3B] hover:text-[#064E3B] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {REELS.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Reel ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIdx === idx
                    ? 'w-7 bg-[#064E3B]'
                    : 'w-2.5 bg-[#064E3B]/25 hover:bg-[#064E3B]/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next reel"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7EAE5] bg-white text-[#172B2A] hover:border-[#064E3B] hover:text-[#064E3B] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
