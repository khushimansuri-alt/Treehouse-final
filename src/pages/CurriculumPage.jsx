import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ImageReveal, Reveal } from '../components/Reveal';
import { CURRICULA_DETAILS } from '../data/siteData';

export default function CurriculumPage() {
  const { board } = useParams();
  const data = CURRICULA_DETAILS[board?.toLowerCase()];

  if (!data) {
    return <Navigate to="/curriculum/icse" replace />;
  }

  return (
    <div>
      <PageHero
        badge={data.badge}
        title={data.title}
        subtitle={data.subtitle}
        breadcrumbs={[{ label: 'Curriculum' }, { label: data.slug.toUpperCase() }]}
        image={data.images[0]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Board Switcher */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#EAE4D8] pb-5">
            {Object.values(CURRICULA_DETAILS).map((item) => (
              <Link
                key={item.slug}
                to={`/curriculum/${item.slug}`}
                className={`rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  item.slug === data.slug
                    ? 'bg-[#0F231C] text-white'
                    : 'bg-white text-[#1C211E] border border-[#EAE4D8] hover:border-[#0F231C]'
                }`}
              >
                {item.slug.toUpperCase()}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                  Academic Framework
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                  {data.title}
                </h2>
                {data.overview.map((p, i) => (
                  <p key={i} className="text-base text-[#5B635E] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="border-t border-[#EAE4D8] pt-8 space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#0F231C]">
                  {data.objectivesTitle}
                </h3>
                <p className="text-base text-[#5B635E] leading-relaxed">{data.objectivesText}</p>
              </div>

              <div className="border-t border-[#EAE4D8] pt-8">
                <h3 className="font-display text-2xl font-semibold text-[#0F231C] mb-4">
                  Campuses Offering {data.slug.toUpperCase()}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {data.branches.map((b) => (
                    <Link
                      key={b.path}
                      to={b.path}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0F231C] border border-[#EAE4D8] hover:bg-[#0F231C] hover:text-white transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#B41E2D]" />
                      {b.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-3xl bg-[#0F231C] p-8 sm:p-10 text-white">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#E6C07B] mb-6">
                  {data.aimsTitle}
                </h3>
                <ul className="space-y-4">
                  {data.aims.map((aim, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-white/85 leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 text-[#E6C07B] shrink-0 mt-1" />
                      <span>{aim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Photography Strip */}
          {data.images.length > 0 && (
            <div className="border-t border-[#EAE4D8] pt-14">
              <Reveal className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                  Campus Perspective
                </span>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#0F231C]">
                  Learning in Action
                </h3>
              </Reveal>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.images.map((img, i) => (
                  <ImageReveal key={i} delay={i * 0.06}>
                    <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#EAE4D8]">
                      <img
                        src={img}
                        alt={`${data.title} highlight ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </ImageReveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
