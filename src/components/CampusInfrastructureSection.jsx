import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Laptop,
  MonitorPlay,
  Music,
  Palette,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { FACILITIES_TILES } from '../data/siteData';

const FACILITY_ICONS = {
  'Smart Classrooms': MonitorPlay,
  'Science Labs': FlaskConical,
  'Computer Lab': Laptop,
  'Library & Reading': BookOpen,
  'Sports & Grounds': Trophy,
  'Music & Dance': Music,
  'Art & Craft Studio': Palette,
  'Safe Campus & CCTV': ShieldCheck,
};

export default function CampusInfrastructureSection() {
  return (
    <section className="section-pad bg-[#FAF8F2] border-y border-[#E7EAE5]">
      <div className="container-site">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-[#C8202F]" />
              <span className="eyebrow text-[#064E3B] font-bold">Campus Infrastructure</span>
            </div>
            <h2 className="mt-2 font-display text-[1.85rem] sm:text-[2.25rem] font-medium leading-[1.16] text-[#172B2A]">
              Facilities Designed for Growth
            </h2>
          </div>

          <Link
            to="/branches/virar/facilities"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#064E3B]/25 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#064E3B] shadow-sm transition-all hover:border-[#C8202F] hover:bg-[#C8202F] hover:text-white"
          >
            Explore Facilities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4-column × 2-row Desktop Gallery */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {FACILITIES_TILES.map((fac) => {
            const Icon = FACILITY_ICONS[fac.label] || BookOpen;
            return (
              <Link
                key={fac.label}
                to="/branches/virar/facilities"
                className="group relative aspect-[4/3] overflow-hidden rounded-[16px] bg-[#064E3B] border border-[#E7EAE5] shadow-[0_10px_26px_rgba(6,78,59,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(6,78,59,0.14)]"
              >
                <img
                  src={fac.image}
                  alt={fac.label}
                  loading="lazy"
                  decoding="async"
                  width={480}
                  height={360}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark forest green gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/92 via-[#0B3D35]/30 to-transparent transition-opacity duration-300" />

                {/* Bottom Content: Icon Badge + White Title */}
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/18 text-white backdrop-blur-md ring-1 ring-white/25 transition-colors duration-300 group-hover:bg-[#C8202F] group-hover:ring-[#C8202F]">
                    <Icon className="h-4 w-4" strokeWidth={1.85} />
                  </span>
                  <span className="text-[14.5px] font-semibold leading-tight text-white drop-shadow-sm">
                    {fac.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
