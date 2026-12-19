import {
  BookOpen,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';

const WHY_TREEHOUSE = [
  {
    icon: Sparkles,
    accent: 'green',
    title: 'Mira Education Trust (1993)',
    text: 'Three decades of academic leadership across Maharashtra, Gujarat, and Rajasthan.',
  },
  {
    icon: Compass,
    accent: 'red',
    title: 'Integral Education',
    text: 'Blending Eastern values with scientific temper for balanced holistic growth.',
  },
  {
    icon: Trophy,
    accent: 'green',
    title: '20+ Activity Clubs',
    text: 'Biweekly clubs in skating, taekwondo, yoga, chess, robotics, and music.',
  },
  {
    icon: ShieldCheck,
    accent: 'red',
    title: '24×7 CCTV & Safety',
    text: 'Verified staff, fire safety compliance, and supervised campus grounds.',
  },
  {
    icon: BookOpen,
    accent: 'green',
    title: '4 Recognized Boards',
    text: 'Pathways across CBSE, CISCE (ICSE), Cambridge (IGCSE), and GSEB.',
  },
  {
    icon: HeartHandshake,
    accent: 'red',
    title: 'Parent Partnership',
    text: 'Regular Open House sessions and transparent parent–teacher collaboration.',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="section-pad bg-[#FFFFFF] overflow-hidden">
      <div className="container-site">
        {/* Top Area: Editorial Two-Column Header + Real Campus Image */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center mb-10 lg:mb-12">
          {/* Left: Eyebrow, Serif Heading & Supporting Copy */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-[#C8202F]" />
              <span className="eyebrow text-[#064E3B] font-bold">Why Choose Us</span>
            </div>

            <h2 className="font-display text-[1.95rem] sm:text-[2.35rem] lg:text-[2.7rem] font-medium leading-[1.14] tracking-[-0.015em] text-[#172B2A] max-w-[22ch]">
              Built on Academic Rigour &amp;{' '}
              <span className="text-[#EAB308]">Joyful Discovery</span>
            </h2>

            <p className="max-w-[54ch] text-[15px] sm:text-[15.5px] leading-[1.68] text-[#59635F]">
              Rooted in Mira Education Trust&apos;s integral education philosophy, our campuses
              combine strong academic foundations with curiosity-driven learning, safety, and
              parent partnership.
            </p>
          </div>

          {/* Right: Actual TreeHouse Campus Image with Curved Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[480px] lg:max-w-none">
              {/* Subtle architectural backdrop accent */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-tl-[36px] rounded-tr-[18px] rounded-br-[36px] rounded-bl-[18px] bg-[#FAF8F2] border border-[#E7EAE5]"
              />
              <div className="relative overflow-hidden rounded-tl-[36px] rounded-tr-[18px] rounded-br-[36px] rounded-bl-[18px] border border-[#E7EAE5] shadow-[0_18px_40px_rgba(6,78,59,0.10)] aspect-[16/10] bg-[#FAF8F2]">
                <img
                  src="/assets/campuses/karvenagar-icse.jpg"
                  alt="TreeHouse High School campus building and green grounds"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#064E3B]/80 via-[#064E3B]/25 to-transparent px-5 py-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/95">
                    <span className="h-2 w-2 rounded-full bg-[#C8202F]" />
                    TreeHouse High School Campus
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards: 3-column × 2-row on Desktop, 2-column on Tablet, 1-column on Mobile */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_TREEHOUSE.map((item) => {
            const isGreen = item.accent === 'green';
            return (
              <article
                key={item.title}
                className="group relative flex h-full flex-col rounded-[20px] border border-[#E7EAE5] bg-[#FAF8F2] p-6 sm:p-7 shadow-[0_6px_20px_rgba(23,43,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#FFFFFF] hover:border-[#064E3B]/30 hover:shadow-[0_18px_38px_rgba(6,78,59,0.09)]"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                    isGreen
                      ? 'bg-[#064E3B]/10 text-[#064E3B] group-hover:bg-[#064E3B] group-hover:text-white'
                      : 'bg-[#C8202F]/10 text-[#C8202F] group-hover:bg-[#C8202F] group-hover:text-white'
                  }`}
                >
                  <item.icon className="h-5 w-5" strokeWidth={1.85} />
                </div>

                <h3 className="text-[1.0625rem] font-bold leading-snug text-[#172B2A]">
                  {item.title}
                </h3>

                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#59635F]">
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
