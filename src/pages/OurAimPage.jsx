import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Globe, Sparkles, Users } from 'lucide-react';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SITE_ASSETS } from '../data/siteData';

const AIMS = [
  {
    num: '01',
    icon: Sparkles,
    title: 'Fun-Filled, Creative & Stimulating Environment',
    description:
      'Tree House High School aims to provide an environment that facilitates the development of children in a manner that is joyful, creative, and intellectually stimulating.',
  },
  {
    num: '02',
    icon: Compass,
    title: 'Whole-Being Development',
    description:
      'We provide a high-quality, balanced educational programme that allows each student to develop across all five dimensions: academic, physical, emotional, spiritual, and social.',
  },
  {
    num: '03',
    icon: Globe,
    title: 'Strong Moral Values & Global Understanding',
    description:
      'We strive to nurture young minds into caring, responsible, and creative adults through collaborative learning—instilling appreciation, global understanding, and respect for diverse cultures.',
  },
  {
    num: '04',
    icon: Users,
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
        <div className="container-site space-y-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl bg-[#0B3D35] p-10 text-white">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EAB308]">
                  Our Mission
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
                  Accessible Quality &amp; Lasting Trust
                </h2>
                <p className="mt-4 text-base text-white/80 leading-relaxed">
                  To provide a safe, stimulating, and quality education environment at an affordable price — and build a trustworthy, sustainable institution where every child feels valued and gains confidence.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-white p-10 border border-[#E7EAE5]">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8202F]">
                  Our Vision
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#0B3D35]">
                  Pioneering Excellence &amp; Teacher Empowerment
                </h2>
                <p className="mt-4 text-base text-[#59635F] leading-relaxed">
                  To be a pioneer in the field of education, achieve leadership status by growing globally, and provide inspiration and empowerment to all teachers while preparing students for the challenging life beyond school.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="border-t border-[#E7EAE5] pt-14">
            <Reveal className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8202F]">
                Guiding Principles
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B3D35]">
                Core Educational Aims
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {AIMS.map((aim, idx) => {
                const isRed = idx % 2 === 1;
                return (
                  <Reveal key={aim.num} delay={idx * 0.05} className="h-full">
                    <div className="group flex h-full flex-col rounded-[20px] bg-[#FAF8F2] p-7 border-2 border-[#E7EAE5] hover:border-[#064E3B] hover:bg-[#FFFFFF] hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(6,78,59,0.10)] transition-all duration-300">
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                            isRed
                              ? 'bg-[#C8202F]/10 text-[#C8202F] group-hover:bg-[#C8202F] group-hover:text-white'
                              : 'bg-[#064E3B]/10 text-[#064E3B] group-hover:bg-[#064E3B] group-hover:text-white'
                          }`}
                        >
                          <aim.icon className="h-5 w-5" strokeWidth={1.85} />
                        </div>
                        <span className="rounded-full bg-white px-3 py-1 font-display text-sm font-bold text-[#C8202F] border border-[#E7EAE5]">
                          {aim.num}
                        </span>
                      </div>
                      <h3 className="font-display text-[1.25rem] font-bold text-[#172B2A] group-hover:text-[#064E3B] transition-colors">
                        {aim.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] text-[#59635F] leading-relaxed">
                        {aim.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/admission"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0B3D35] transition-colors"
            >
              Start Your Admission Enquiry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
