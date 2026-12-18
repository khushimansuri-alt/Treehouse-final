import { Link } from 'react-router-dom';
import { ExternalLink, Quote, Video, ArrowRight, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SITE_ASSETS, TESTIMONIALS_DATA } from '../data/siteData';

export default function TestimonialsPage() {
  return (
    <div>
      <PageHero
        badge="Voices of Our Community"
        title="Testimonials & Stories"
        subtitle="Stories that speak for themselves — hear from our parents, students, and community members."
        breadcrumbs={[{ label: 'Testimonials' }]}
        image={SITE_ASSETS.aboutImage}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          {/* 1. Watch & Experience */}
          <div>
            <Reveal className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                Watch &amp; Experience
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                Stories That Speak for Themselves
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {TESTIMONIALS_DATA.videos.map((vid, idx) => (
                <Reveal key={vid.title} delay={idx * 0.08}>
                  <div className="space-y-3">
                    <div className="aspect-video overflow-hidden rounded-2xl bg-[#091712] shadow-sm">
                      <iframe
                        src={vid.embedUrl}
                        title={vid.title}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0F231C]">
                      {vid.title}
                    </h3>
                    <p className="text-sm text-[#5B635E]">{vid.subtitle}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* 2. Featured Video & Instagram Reel */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch border-t border-[#EAE4D8] pt-16">
            <Reveal className="lg:col-span-7 flex flex-col justify-between space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#B41E2D]">
                  <Video className="h-4 w-4" /> Featured Video
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#0F231C] mb-5">
                  {TESTIMONIALS_DATA.featuredVideo.title}
                </h3>
                <div className="aspect-video overflow-hidden rounded-3xl bg-[#091712] shadow-lg">
                  <iframe
                    src={TESTIMONIALS_DATA.featuredVideo.embedUrl}
                    title={TESTIMONIALS_DATA.featuredVideo.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
              <div>
                <a
                  href={TESTIMONIALS_DATA.featuredVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B41E2D] hover:text-[#0F231C]"
                >
                  Watch on YouTube <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="h-full rounded-3xl bg-[#0F231C] p-7 sm:p-9 text-white flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E6C07B]">
                    <Sparkles className="h-4 w-4" /> Watch Us on Instagram
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold mb-5">
                    Campus Reels &amp; Highlights
                  </h3>
                  <div className="aspect-[9/11] max-h-[380px] w-full overflow-hidden rounded-2xl bg-black/40">
                    <iframe
                      src={TESTIMONIALS_DATA.instagramReel.embedUrl}
                      title="TreeHouse Instagram Reel"
                      className="h-full w-full"
                      allowFullScreen
                    />
                  </div>
                </div>
                <div className="mt-5">
                  <a
                    href={TESTIMONIALS_DATA.instagramReel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E6C07B] hover:text-white"
                  >
                    View Reel on Instagram <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* 3. Words of Appreciation */}
          <Reveal>
            <div className="rounded-3xl bg-white p-8 sm:p-14 border border-[#EAE4D8] relative overflow-hidden">
              <Quote className="absolute top-8 right-10 h-20 w-20 text-[#F7F4EE]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                Words of Appreciation
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                {TESTIMONIALS_DATA.appreciationLetter.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#5B635E]">
                {TESTIMONIALS_DATA.appreciationLetter.subtitle}
              </p>
              <blockquote className="mt-7 font-display text-2xl sm:text-3xl text-[#1C211E] leading-snug max-w-3xl italic">
                “{TESTIMONIALS_DATA.appreciationLetter.quote}”
              </blockquote>
              <div className="mt-8 pt-6 border-t border-[#EAE4D8] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-xl font-bold text-[#0F231C]">
                    {TESTIMONIALS_DATA.appreciationLetter.author}
                  </p>
                  <p className="text-xs text-[#5B635E]">
                    {TESTIMONIALS_DATA.appreciationLetter.role}
                  </p>
                </div>
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B41E2D] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0F231C] transition-colors"
                >
                  Every Experience Matters — Enquire <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
