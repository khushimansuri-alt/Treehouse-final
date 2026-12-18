import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ImageReveal, Reveal } from '../components/Reveal';
import { SITE_ASSETS } from '../data/siteData';

const PILLARS = [
  {
    num: '01',
    title: 'Mira Education Trust (Est. 1993)',
    description:
      'Managing Kindergarten, Primary, Secondary, and Higher Secondary schools across Maharashtra, Gujarat & Rajasthan across CBSE, ICSE, IGCSE, GSEB & NIOS.',
  },
  {
    num: '02',
    title: 'Integral Education Philosophy',
    description:
      'Harmoniously uniting the spirit of the East with the scientific temper of the West — nurturing Knowledge, Ananda (Joy), and Existence.',
  },
  {
    num: '03',
    title: 'Fun-Filled & Stimulating Learning',
    description:
      'Creating a creative, warm, and encouraging classroom atmosphere where children develop curiosity, confidence, and independent work habits.',
  },
  {
    num: '04',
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                Our Heritage
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F231C] leading-[1.08]">
                Spirit of the East, Scientific Temper of the West
              </h2>
              <p className="text-base sm:text-lg text-[#5B635E] leading-relaxed">
                Tree House High School operates under the aegis of <strong>Mira Education Trust</strong>, established in <strong>1993</strong>. Over more than three decades, the Trust has built trusted educational institutions spanning Kindergarten through Higher Secondary grades across Maharashtra, Gujarat, and Rajasthan.
              </p>
              <p className="text-base text-[#5B635E] leading-relaxed">
                Our educational model is rooted in <em>integral education</em>—cultivating intellectual rigour alongside emotional resilience, artistic expression, and physical vitality so every student experiences learning as a source of <strong>Knowledge, Ananda, and Existence</strong>.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  to="/our-aim"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F231C] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#B41E2D] transition-colors"
                >
                  Explore Our Aim <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/admission"
                  className="text-sm font-bold text-[#0F231C] underline underline-offset-8 decoration-[#C9933B] decoration-2 hover:text-[#B41E2D]"
                >
                  Admissions 2027 – 28
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <ImageReveal>
                <div className="overflow-hidden rounded-3xl shadow-xl aspect-[4/3] bg-[#EAE4D8]">
                  <img
                    src={SITE_ASSETS.aboutImage}
                    alt="Tree House High School Introduction"
                    className="h-full w-full object-cover"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>

          {/* Editorial Numbered Ledger */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 border-t border-[#EAE4D8] pt-14">
            {PILLARS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06} className="space-y-3">
                <span className="font-display text-3xl font-semibold text-[#B41E2D]">
                  {item.num}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#0F231C]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5B635E] leading-relaxed">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
