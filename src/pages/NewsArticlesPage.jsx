import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Newspaper, X, ZoomIn } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ImageReveal, Reveal } from '../components/Reveal';
import { NEWS_DATA, SITE_ASSETS } from '../data/siteData';

export default function NewsArticlesPage() {
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    if (!lightboxImg) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImg]);

  return (
    <div>
      <PageHero
        badge="Press & Media Coverage"
        title="News Articles & Clippings"
        subtitle="National highlights, regional press coverage, and media features celebrating Tree House High School students and milestones."
        breadcrumbs={[{ label: 'News Articles' }]}
        image={SITE_ASSETS.schoolLifeWide}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Media & Blog Mentions — Editorial Index */}
          <div>
            <Reveal className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                Media &amp; Blog Mentions
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                Featured Press &amp; Broadcasts
              </h2>
            </Reveal>

            <div className="divide-y divide-[#EAE4D8] border-y border-[#EAE4D8]">
              {NEWS_DATA.mediaMentions.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center hover:bg-white/70 px-3 transition-colors"
                  >
                    <div className="md:col-span-3">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#B41E2D]">
                        {item.tag}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-[#0F231C]">{item.outlet}</p>
                    </div>
                    <div className="md:col-span-5">
                      <h3 className="font-display text-2xl font-semibold text-[#0F231C] group-hover:text-[#B41E2D] transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <div className="md:col-span-3">
                      <p className="text-sm text-[#5B635E] leading-relaxed">{item.summary}</p>
                    </div>
                    <div className="md:col-span-1 flex md:justify-end">
                      <ExternalLink className="h-4 w-4 text-[#0F231C] group-hover:text-[#B41E2D]" />
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Newspaper Clippings Gallery */}
          <div>
            <Reveal className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                  Print Archive
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                  Newspaper Clippings
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B635E]">
                <Newspaper className="h-4 w-4" /> Click any clipping to enlarge
              </span>
            </Reveal>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {NEWS_DATA.clippings.map((src, i) => (
                <ImageReveal key={i} delay={i * 0.03}>
                  <button
                    type="button"
                    onClick={() => setLightboxImg(src)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EAE4D8] cursor-pointer"
                  >
                    <img
                      src={src}
                      alt={`Tree House Newspaper Clipping ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#091712]/45 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="h-7 w-7 text-white" />
                    </div>
                  </button>
                </ImageReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091712]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              src={lightboxImg}
              alt="Enlarged press clipping"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
