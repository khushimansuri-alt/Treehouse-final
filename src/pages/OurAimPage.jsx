import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SITE_ASSETS } from '../data/siteData';

const AIMS = [
  {
    num: '01',
    title: 'Fun-Filled, Creative & Stimulating Environment',
    description:
      'Tree House High School aims to provide an environment that facilitates the development of children in a manner that is joyful, creative, and intellectually stimulating.',
  },
  {
    num: '02',
    title: 'Whole-Being Development',
    description:
      'We provide a high-quality, balanced educational programme that allows each student to develop across all five dimensions: academic, physical, emotional, spiritual, and social.',
  },
  {
    num: '03',
    title: 'Strong Moral Values & Global Understanding',
    description:
      'We strive to nurture young minds into caring, responsible, and creative adults through collaborative learning—instilling appreciation, global understanding, and respect for diverse cultures.',
  },
  {
    num: '04',
    title: 'School, Family & Community Partnership',
    description:
      'We deliver education suited to the needs of the individual, wherein teachers, students, and the community work together to produce happy, concerned, and able citizens of our world.',
  },
];

export default function OurAimPage() {
  return (
    <div>
      <PageHero
        badge="Vision & Mission"
        title="Our Aim"
        subtitle="Building a trustworthy, sustainable institution that prepares students for life with strong roots and global wings."
        breadcrumbs={[{ label: 'About' }, { label: 'Our Aim' }]}
        image={SITE_ASSETS.schoolLifeWide}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl bg-[#0F231C] p-10 text-white">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E6C07B]">
                  Our Mission
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold">
                  Accessible Quality &amp; Lasting Trust
                </h2>
                <p className="mt-4 text-base text-white/80 leading-relaxed">
                  To provide a safe, stimulating, and quality education environment at an affordable price — and build a trustworthy, sustainable institution where every child feels valued and gains confidence.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-white p-10 border border-[#EAE4D8]">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                  Our Vision
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                  Pioneering Excellence &amp; Teacher Empowerment
                </h2>
                <p className="mt-4 text-base text-[#5B635E] leading-relaxed">
                  To be a pioneer in the field of education, achieve leadership status by growing globally, and provide inspiration and empowerment to all teachers while preparing students for the challenging life beyond school.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="border-t border-[#EAE4D8] pt-14">
            <Reveal className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                Guiding Principles
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                Core Educational Aims
              </h2>
            </Reveal>

            <div className="divide-y divide-[#EAE4D8] border-y border-[#EAE4D8]">
              {AIMS.map((aim, idx) => (
                <Reveal key={aim.num} delay={idx * 0.05} className="py-8 grid grid-cols-1 gap-4 md:grid-cols-12 items-baseline">
                  <span className="md:col-span-1 font-display text-2xl font-semibold text-[#B41E2D]">
                    {aim.num}
                  </span>
                  <h3 className="md:col-span-5 font-display text-2xl font-semibold text-[#0F231C]">
                    {aim.title}
                  </h3>
                  <p className="md:col-span-6 text-base text-[#5B635E] leading-relaxed">
                    {aim.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/admission"
              className="inline-flex items-center gap-2 rounded-full bg-[#B41E2D] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0F231C] transition-colors"
            >
              Start Your Admission Enquiry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
