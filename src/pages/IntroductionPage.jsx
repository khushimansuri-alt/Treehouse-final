import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Landmark, ShieldCheck, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ImageReveal, Reveal } from '../components/Reveal';
import { SITE_ASSETS } from '../data/siteData';

const PILLARS = [
  {
    num: '01',
    icon: Landmark,
    title: 'Mira Education Trust (Est. 1993)',
    description:
      'Managing Kindergarten, Primary, Secondary, and Higher Secondary schools across Maharashtra, Gujarat & Rajasthan across CBSE, ICSE, IGCSE, GSEB & NIOS.',
  },
  {
    num: '02',
    icon: Compass,
    title: 'Integral Education Philosophy',
    description:
      'Harmoniously uniting the spirit of the East with the scientific temper of the West — nurturing Knowledge, Ananda (Joy), and Existence.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Fun-Filled & Stimulating Learning',
    description:
      'Creating a creative, warm, and encouraging classroom atmosphere where children develop curiosity, confidence, and independent work habits.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Holistic Infrastructure & Playgrounds',
    description:
      'Ultra-modern academic buildings paired with open sports playgrounds, 24×7 CCTV safety, and activity spaces for balanced physical & mental growth.',
  },
];

export default function IntroductionPage() {
  return (
    <div>
      <PageHero
        badge="About Us • Mira Education Trust"
        title="Introduction"
        subtitle="Three decades of nurturing joyful, confident, and globally minded learners across Maharashtra and Gujarat."
        breadcrumbs={[{ label: 'About' }, { label: 'Introduction' }]}
        image={SITE_ASSETS.aboutImage}
      />

      <section className="py-20 lg:py-28">
        <div className="container-site space-y-24">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8202F]">
                Our Heritage
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B3D35] leading-[1.08]">
                Spirit of the East, Scientific Temper of the West
              </h2>
              <p className="text-base sm:text-lg text-[#59635F] leading-relaxed">
                Tree House High School operates under the aegis of <strong>Mira Education Trust</strong>, established in <strong>1993</strong>. Over more than three decades, the Trust has built trusted educational institutions spanning Kindergarten through Higher Secondary grades across Maharashtra, Gujarat, and Rajasthan.
              </p>
              <p className="text-base text-[#59635F] leading-relaxed">
                Our educational model is rooted in <em>integral education</em>—cultivating intellectual rigour alongside emotional resilience, artistic expression, and physical vitality so every student experiences learning as a source of <strong>Knowledge, Ananda, and Existence</strong>.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  to="/our-aim"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B3D35] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C8202F] transition-colors"
                >
                  Explore Our Aim <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/admission"
                  className="text-sm font-bold text-[#0B3D35] underline underline-offset-8 decoration-[#EAB308] decoration-2 hover:text-[#C8202F]"
                >
                  Admissions 2027 – 28
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <ImageReveal>
                <div className="overflow-hidden rounded-3xl shadow-xl aspect-[4/3] bg-[#E7EAE5]">
                  <img
                    src={SITE_ASSETS.aboutImage}
                    alt="Tree House High School Introduction"
                    className="h-full w-full object-cover"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>

          {/* Editorial Numbered Pillars */}
          <div className="border-t border-[#E7EAE5] pt-14">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((item, idx) => {
                const isRed = idx % 2 === 1;
                return (
                  <Reveal key={item.title} delay={idx * 0.06} className="h-full">
                    <div className="group flex h-full flex-col rounded-[20px] bg-[#FAF8F2] p-6 sm:p-7 border-2 border-[#E7EAE5] hover:border-[#064E3B] hover:bg-[#FFFFFF] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(6,78,59,0.10)] transition-all duration-300">
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                            isRed
                              ? 'bg-[#C8202F]/10 text-[#C8202F] group-hover:bg-[#C8202F] group-hover:text-white'
                              : 'bg-[#064E3B]/10 text-[#064E3B] group-hover:bg-[#064E3B] group-hover:text-white'
                          }`}
                        >
                          <item.icon className="h-5 w-5" strokeWidth={1.85} />
                        </div>
                        <span className="rounded-full bg-white px-3 py-1 font-display text-sm font-bold text-[#C8202F] border border-[#E7EAE5] shadow-2xs">
                          {item.num}
                        </span>
                      </div>
                      <h3 className="font-display text-[1.2rem] font-bold leading-snug text-[#172B2A] group-hover:text-[#064E3B] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] text-[#59635F] leading-[1.65]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
