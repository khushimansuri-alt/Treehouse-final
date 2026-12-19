import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Compass,
  ExternalLink,
  FileText,
  HelpCircle,
  MapPin,
  Play,
  Quote,
  Sparkles,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  ACCREDITATIONS,
  FAQ_ITEMS,
  GALLERY_SHOWCASE,
  NEWS_DATA,
  SITE_ASSETS,
  TESTIMONIALS_DATA,
} from '../data/siteData';
import { BRANCHES } from '../data/branchesData';
import AnimatedCounter from '../components/AnimatedCounter';
import AwardsTimelineSection from '../components/AwardsTimelineSection';
import CampusInfrastructureSection from '../components/CampusInfrastructureSection';
import HeroSection from '../components/HeroSection';
import InstagramReelsSection from '../components/InstagramReelsSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import { useDocumentMeta } from '../utils/useDocumentMeta';

const CampusLeafletMap = lazy(() => import('../components/CampusLeafletMap'));

const CITIES = ['All', 'Mumbai', 'Pune', 'Vadodara'];
const GALLERY_FILTERS = ['All', 'Campus', 'Events', 'Sports', 'Activities'];

const CURRICULUM_STAGES = [
  {
    stage: 'Pre-School',
    grades: 'Nursery • Jr. KG • Sr. KG',
    image: '/assets/gallery/baroda-gseb-first-day.webp',
    description: 'Play-way discovery, motor skills, and joyful phonics readiness.',
    link: '/curriculum/icse',
  },
  {
    stage: 'Primary Level',
    grades: 'Grades I – V',
    image: '/assets/hero/school-life-wide.webp',
    description: 'Foundational literacy, numeracy, and biweekly club exploration.',
    link: '/curriculum/icse',
  },
  {
    stage: 'Middle School',
    grades: 'Grades VI – VIII',
    image: '/assets/facilities/karvenagar-1.webp',
    description: 'Laboratory inquiry, Olympiad prep, and project-based learning.',
    link: '/curriculum/cbse',
  },
  {
    stage: 'Secondary & Senior',
    grades: 'Grades IX – XI',
    image: '/assets/curriculum/igcse-prospectus-1.jpg',
    description: 'Board readiness for CBSE, ICSE, IGCSE & GSEB with guidance.',
    link: '/curriculum/igcse',
  },
];

const ADMISSION_STEPS = [
  { step: '01', icon: ClipboardList, title: 'Online Enquiry', text: 'Submit your child’s details online or at campus.' },
  { step: '02', icon: BookOpenCheck, title: 'Prospectus Kit', text: 'Collect form & prospectus kit (INR 300/-).' },
  { step: '03', icon: Compass, title: 'Campus Tour', text: 'Visit classrooms, labs, and sports grounds.' },
  { step: '04', icon: Users, title: 'Interaction', text: 'Informal student–parent interaction, no test.' },
  { step: '05', icon: CheckCircle2, title: 'Enrollment', text: 'Submit 9 required documents to confirm seat.' },
];

export default function HomePage({ onOpenEnquiry, onOpenCampusSelector, onOpenBrochure }) {
  const [cityFilter, setCityFilter] = useState('All');
  const [videoModalUrl, setVideoModalUrl] = useState(null);
  const [expandedTestimonial, setExpandedTestimonial] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [galleryIdx, setGalleryIdx] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const faqJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    }),
    []
  );

  useDocumentMeta({
    title: 'Tree House High School | Mira Education Trust (Est. 1993)',
    description:
      'Co-educational day scholar schools across Mumbai, Pune, and Vadodara offering CBSE, ICSE, IGCSE, and GSEB curricula.',
    jsonLd: faqJsonLd,
    jsonLdId: 'faq-jsonld',
  });

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_SHOWCASE
      : GALLERY_SHOWCASE.filter((g) => g.category === galleryFilter);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setVideoModalUrl(null);
        setGalleryIdx(null);
      }
      if (galleryIdx !== null) {
        if (e.key === 'ArrowRight') {
          setGalleryIdx((prev) => (prev + 1) % filteredGallery.length);
        } else if (e.key === 'ArrowLeft') {
          setGalleryIdx((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [galleryIdx, filteredGallery.length]);

  const filteredBranches =
    cityFilter === 'All' ? BRANCHES : BRANCHES.filter((b) => b.city === cityFilter);

  const testimonialCards = [
    {
      initials: 'MD',
      name: TESTIMONIALS_DATA.appreciationLetter.author,
      meta: 'Parent, Karvenagar (ICSE)',
      quote: TESTIMONIALS_DATA.appreciationLetter.quote,
    },
    {
      initials: 'AK',
      name: 'Anjali Kulkarni',
      meta: 'Parent, Virar (CBSE)',
      quote:
        'Tree House High School balances strong academic rigour with 20+ biweekly activity clubs, ensuring every child discovers their unique talent in a joyful, safe campus.',
    },
    {
      initials: 'RP',
      name: 'Rohan Patel',
      meta: 'Parent, Baroda (GSEB)',
      quote:
        'From Pariksha Pe Charcha national recognition to attentive teachers, our children gain the confidence to think critically and lead with compassion.',
    },
  ];

  return (
    <div>
      {/* 1. HERO */}
      <HeroSection onOpenEnquiry={onOpenEnquiry} />

      {/* 2. FACTS STRIP */}
      <section className="bg-[#FAF8F2] border-b border-[#E7EAE5]">
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E7EAE5]">
            {[
              { icon: Sparkles, target: 1993, pad: false, suffix: '', label: 'Year Established', sub: 'Mira Education Trust' },
              { icon: MapPin, target: 7, pad: true, suffix: '', label: 'School Campuses', sub: 'Mumbai • Pune • Vadodara' },
              { icon: BookOpen, target: 4, pad: true, suffix: '', label: 'Academic Boards', sub: 'CBSE • ICSE • IGCSE • GSEB' },
              { icon: Award, target: 10, pad: false, suffix: '+', label: 'Honours & Awards', sub: 'UNICEF, UNEP & National' },
            ].map((st) => (
              <div key={st.label} className="py-6 px-4 lg:px-7 first:pl-0">
                <st.icon className="h-4 w-4 text-[#16845B] mb-1.5" strokeWidth={1.75} />
                <p className="text-fluid-stat text-[#064E3B]">
                  <AnimatedCounter target={st.target} padZero={st.pad} suffix={st.suffix} />
                </p>
                <p className="mt-1 eyebrow text-[#C8202F]">{st.label}</p>
                <p className="mt-0.5 text-[12.5px] text-[#59635F]">{st.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NATIONAL SPOTLIGHT VIDEO (Highlighted after Top Banner) */}
      <section className="section-pad bg-[#FAF8F2] border-b border-[#E7EAE5]">
        <div className="container-site">
          <div className="rounded-[24px] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10 border-2 border-[#E7EAE5] border-l-4 border-l-[#064E3B] shadow-[0_16px_42px_rgba(6,78,59,0.08)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2px] w-7 rounded-full bg-[#C8202F]" />
                  <span className="eyebrow text-[#064E3B] font-bold">National Spotlight</span>
                </div>
                <h2 className="text-fluid-h2 text-[#172B2A] max-w-[28ch]">
                  Pariksha Pe Charcha with PM Narendra Modi
                </h2>
                <p className="text-[15px] text-[#59635F] max-w-[54ch] leading-relaxed">
                  Class 10 student <strong className="text-[#172B2A]">Kenny Patel</strong> (Baroda GSEB) interacted with Hon’ble PM <strong className="text-[#172B2A]">Shri Narendra Modi</strong> on exam stress and effective revision strategies.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="https://www.youtube.com/watch?v=fsZlCxShXvA&feature=youtu.be"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#A81A27] transition-colors"
                  >
                    Watch Interaction <ExternalLink className="h-4 w-4" />
                  </a>
                  <Link
                    to="/news-articles"
                    className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/30 bg-[#FAF8F2] px-6 py-2.5 text-[13.5px] font-semibold text-[#064E3B] hover:bg-[#064E3B] hover:text-white transition-colors"
                  >
                    Media Highlights
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setVideoModalUrl('https://www.youtube-nocookie.com/embed/nHw-1UOu0qk?autoplay=1')}
                  aria-label="Play ABP SmartEd Conclave 2026 Panel Video"
                  className="group relative w-full overflow-hidden rounded-[18px] bg-[#172B2A] border border-[#E7EAE5] shadow-lg aspect-video cursor-pointer text-left"
                >
                  <img
                    src="/assets/gallery/abp-smarted-thumbnail.jpg"
                    alt="ABP SmartEd Conclave 2026 Panel"
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/90 via-[#064E3B]/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C8202F] text-white shadow-xl ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-7 w-7 fill-current ml-1" />
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-6 right-6">
                    <span className="eyebrow text-[#EAB308] block">Click to Play Video</span>
                    <p className="mt-1 text-fluid-h3 text-white">
                      ABP SmartEd Conclave 2026 • The Future of Education
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY TREE HOUSE */}
      <WhyChooseUsSection />

      {/* A. FACILITIES GRID */}
      <CampusInfrastructureSection />

      {/* 4. ABOUT (Concise copy + 3 highlight chips) */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="eyebrow text-[#C8202F] block">About Tree House High School</span>
              <h2 className="text-fluid-h2 text-[#172B2A] max-w-[30ch]">
                Integral Education for Knowledge, Ananda &amp; Existence
              </h2>
              <p className="text-[15px] text-[#59635F] max-w-[56ch]">
                Established in <strong>1993</strong> by <strong>Mira Education Trust</strong>, our schools across Maharashtra, Gujarat, and Rajasthan unite Eastern values with scientific temper and modern infrastructure.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Est. 1993', '4 Academic Boards', '24×7 CCTV Safety'].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-[#FAF8F2] border border-[#E7EAE5] px-3.5 py-1 text-xs font-semibold text-[#064E3B]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/introduction"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors"
                >
                  Read more <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/our-aim"
                  className="text-[13.5px] font-semibold text-[#064E3B] underline underline-offset-8 decoration-[#EAB308] decoration-2 hover:text-[#C8202F]"
                >
                  Vision &amp; Our Aim
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center">
              <div className="overflow-hidden rounded-[12px] aspect-[4/3] bg-[#E7EAE5]">
                <img
                  src={SITE_ASSETS.aboutImage}
                  alt="Students at Tree House High School"
                  loading="lazy"
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[12px] aspect-[4/3] bg-[#E7EAE5] mt-6">
                <img
                  src={SITE_ASSETS.schoolLifeWide}
                  alt="Classroom learning at Tree House High School"
                  loading="lazy"
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AWARDS TIMELINE */}
      <AwardsTimelineSection />

      {/* 7. CURRICULUM BY STAGE */}
      <section className="section-pad bg-[#FAF8F2] border-b border-[#E7EAE5]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow text-[#C8202F] block">Academic Pathways</span>
              <h2 className="mt-1.5 text-fluid-h2 text-[#172B2A]">
                Curriculum by Learning Stage
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {['ICSE', 'IGCSE', 'CBSE'].map((b) => (
                <Link
                  key={b}
                  to={`/curriculum/${b.toLowerCase()}`}
                  className="rounded-full border border-[#E7EAE5] bg-white px-4 py-1.5 text-[13px] font-semibold text-[#172B2A] hover:border-[#064E3B] transition-colors"
                >
                  {b} Board
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CURRICULUM_STAGES.map((stage) => (
              <div
                key={stage.stage}
                className="group flex flex-col overflow-hidden rounded-[16px] bg-[#FFFFFF] border border-[#E7EAE5] shadow-[0_6px_20px_rgba(23,43,42,0.04)] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(6,78,59,0.09)] transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E7EAE5]">
                  <img
                    src={stage.image}
                    alt={stage.stage}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="eyebrow text-[#EAB308] block">{stage.grades}</span>
                    <h3 className="mt-1 text-fluid-h3 text-[#172B2A]">{stage.stage}</h3>
                    <p className="mt-1.5 text-[14.5px] text-[#59635F] leading-[1.55] line-clamp-2">
                      {stage.description}
                    </p>
                  </div>
                  <Link
                    to={stage.link}
                    className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#C8202F] hover:text-[#064E3B]"
                  >
                    Explore Stage <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. ACCREDITATION STRIP */}
      <section className="py-10 lg:py-12 bg-[#FAF8F2] border-y border-[#E7EAE5]">
        <div className="container-site">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 rounded-full bg-[#C8202F]" />
              <span className="eyebrow text-[#064E3B] font-bold">Affiliated &amp; Recognised By</span>
              <span className="h-[2px] w-6 rounded-full bg-[#C8202F]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {ACCREDITATIONS.map((acc) => (
              <div
                key={acc.name}
                title={acc.sub}
                className="group flex flex-col justify-between rounded-[14px] border border-[#E7EAE5] border-t-2 border-t-[#064E3B]/70 bg-[#FFFFFF] px-3.5 py-3.5 text-center shadow-[0_4px_14px_rgba(23,43,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#064E3B] hover:border-t-[#C8202F] hover:shadow-[0_10px_24px_rgba(6,78,59,0.08)]"
              >
                <p className="font-display text-[13.5px] font-bold text-[#064E3B] group-hover:text-[#C8202F] transition-colors">
                  {acc.name}
                </p>
                <p className="mt-1 text-[11px] leading-[1.4] text-[#59635F] line-clamp-2">
                  {acc.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CAMPUSES GRID (4 + 3 + 8th Card) */}
      <section id="campuses" className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-7 rounded-full bg-[#C8202F]" />
                <span className="eyebrow text-[#064E3B] font-bold">7 Campuses Across India</span>
              </div>
              <h2 className="mt-2 text-fluid-h2 text-[#172B2A]">Explore Our Schools</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                    cityFilter === city
                      ? 'bg-[#064E3B] text-white shadow-sm'
                      : 'bg-[#FAF8F2] text-[#172B2A] border border-[#E7EAE5] hover:border-[#064E3B] hover:bg-white'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBranches.map((branch, idx) => (
              <motion.article
                key={branch.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: 'easeOut' }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col overflow-hidden rounded-tl-[26px] rounded-tr-[14px] rounded-br-[26px] rounded-bl-[14px] bg-[#FFFFFF] border-2 border-[#E7EAE5] hover:border-[#064E3B] shadow-[0_8px_24px_rgba(23,43,42,0.05)] hover:shadow-[0_20px_42px_rgba(6,78,59,0.14)] transition-[border-color,box-shadow] duration-300"
              >
                {/* Animated top accent bar on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#064E3B] via-[#16845B] to-[#C8202F] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF8F2] border-b border-[#E7EAE5]">
                  <img
                    src={branch.cardImage}
                    alt={branch.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/45 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300" />
                  <span className="absolute top-3 left-3 rounded-full bg-[#FFFFFF]/95 px-3 py-1 text-[11px] font-bold text-[#064E3B] shadow-sm ring-1 ring-[#064E3B]/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                    {branch.board}
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-[#064E3B]/90 px-2.5 py-1 text-[10.5px] font-medium text-white backdrop-blur-sm ring-1 ring-white/20">
                    {branch.city}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-[12.5px] text-[#59635F]">
                      <MapPin className="h-3.5 w-3.5 text-[#C8202F] shrink-0 transition-transform duration-300 group-hover:scale-110" />
                      <span className="truncate">{branch.region}</span>
                    </p>
                    <h3 className="mt-1.5 text-fluid-h4 text-[#172B2A] group-hover:text-[#064E3B] transition-colors">
                      {branch.shortName}
                    </h3>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-dashed border-[#E7EAE5] group-hover:border-[#064E3B]/30 flex items-center justify-between transition-colors">
                    <span className="text-[12px] font-semibold text-[#064E3B]/80">{branch.board}</span>
                    <Link
                      to={`/branches/${branch.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F2] border border-[#E7EAE5] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#C8202F] group-hover:bg-[#C8202F] group-hover:text-white group-hover:border-[#C8202F] transition-all duration-300"
                    >
                      Explore <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}

            {cityFilter === 'All' && (
              <motion.div
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: 0.35, ease: 'easeOut' }}
                whileHover={{ y: -6 }}
                className="flex flex-col justify-between rounded-tl-[26px] rounded-tr-[14px] rounded-br-[26px] rounded-bl-[14px] bg-gradient-to-br from-[#064E3B] to-[#0B3D35] border-2 border-[#16845B]/50 p-6 text-white shadow-[0_12px_30px_rgba(6,78,59,0.18)] hover:shadow-[0_20px_42px_rgba(6,78,59,0.28)] transition-shadow duration-300"
              >
                <div className="space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-fluid-h3 text-white">Not sure which campus?</h3>
                  <p className="text-[14px] text-white/85 leading-relaxed">
                    Compare boards and locations across Mumbai, Pune, and Vadodara.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenCampusSelector}
                  className="mt-6 w-full rounded-full bg-[#C8202F] py-3 text-[13.5px] font-semibold text-white shadow-md hover:bg-[#A81A27] transition-colors cursor-pointer"
                >
                  Find Your Nearest
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* C. REAL LEAFLET INTERACTIVE CAMPUS MAP */}
      <section className="section-pad bg-[#FAF8F2] border-y border-[#E7EAE5]">
        <div className="container-site">
          <Suspense
            fallback={
              <div className="h-[340px] rounded-[12px] bg-[#E7EAE5] animate-pulse flex items-center justify-center text-sm text-[#59635F]">
                Loading interactive campus map...
              </div>
            }
          >
            <CampusLeafletMap />
          </Suspense>
        </div>
      </section>

      {/* 9. ADMISSION IN 5 STEPS + D. FEE STRUCTURE DOWNLOAD TRIGGER */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site space-y-12">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2px] w-7 rounded-full bg-[#C8202F]" />
                  <span className="eyebrow text-[#064E3B] font-bold">Admissions 2027–28</span>
                </div>
                <h2 className="mt-2 text-fluid-h2 text-[#172B2A]">
                  Admission in Five Simple Steps
                </h2>
              </div>
              <Link
                to="/admission"
                className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#064E3B]/25 bg-[#FAF8F2] px-5 py-2 text-[13.5px] font-semibold text-[#064E3B] hover:border-[#C8202F] hover:bg-[#C8202F] hover:text-white transition-all"
              >
                View Documents &amp; Fee Rules <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative">
              {/* Desktop horizontal timeline connector */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-[#064E3B]/25 via-[#16845B]/35 to-[#C8202F]/35"
              />

              <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {ADMISSION_STEPS.map((s, idx) => {
                  const isRed = idx % 2 === 1;
                  return (
                    <motion.div
                      key={s.step}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="group relative flex h-full flex-col rounded-[18px] bg-[#FAF8F2] p-5 border-2 border-[#E7EAE5] hover:border-[#064E3B] hover:bg-[#FFFFFF] hover:-translate-y-1.5 hover:shadow-[0_16px_34px_rgba(6,78,59,0.10)] transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-300 ${
                            isRed
                              ? 'bg-[#C8202F]/10 text-[#C8202F] group-hover:bg-[#C8202F] group-hover:text-white'
                              : 'bg-[#064E3B]/10 text-[#064E3B] group-hover:bg-[#064E3B] group-hover:text-white'
                          }`}
                        >
                          <s.icon className="h-5 w-5" strokeWidth={1.85} />
                        </div>
                        <span className="rounded-full bg-white px-2.5 py-0.5 font-display text-sm font-bold text-[#C8202F] border border-[#E7EAE5] shadow-2xs">
                          {s.step}
                        </span>
                      </div>

                      <h3 className="text-fluid-h4 text-[#172B2A] group-hover:text-[#064E3B] transition-colors">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-[#59635F] leading-relaxed">
                        {s.text}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Request Fee Structure Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[18px] bg-[#FAF8F2] p-6 sm:p-8 border-2 border-[#E7EAE5] border-l-4 border-l-[#064E3B] shadow-[0_8px_24px_rgba(23,43,42,0.04)]">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#064E3B] text-white shadow-sm">
                <FileText className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="eyebrow text-[#C8202F] block">Fee Information</span>
                <h3 className="text-fluid-h3 text-[#172B2A]">
                  Need the Prospectus &amp; Fee Structure?
                </h3>
                <p className="text-[14.5px] text-[#59635F]">
                  Download the campus fee structure or review our 12 transparent fee guidelines.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C8202F] px-6 py-3 text-[13.5px] font-semibold text-white shadow-md hover:bg-[#A81A27] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              Request Fee Structure
            </button>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS */}
      <section className="section-pad bg-[#FAF8F2] border-y border-[#E7EAE5]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-7 rounded-full bg-[#C8202F]" />
                <span className="eyebrow text-[#064E3B] font-bold">Community Voices</span>
              </div>
              <h2 className="mt-2 text-fluid-h2 text-[#172B2A]">Words of Appreciation</h2>
            </div>
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#064E3B]/25 bg-white px-5 py-2 text-[13.5px] font-semibold text-[#064E3B] hover:border-[#C8202F] hover:bg-[#C8202F] hover:text-white transition-all"
            >
              Watch Video Stories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonialCards.map((t, idx) => {
              const isExpanded = expandedTestimonial === idx;
              return (
                <div
                  key={t.name}
                  className="group relative flex flex-col justify-between rounded-[18px] bg-[#FFFFFF] p-6 sm:p-7 border-2 border-[#E7EAE5] hover:border-[#064E3B]/40 shadow-[0_8px_24px_rgba(23,43,42,0.04)] hover:shadow-[0_16px_36px_rgba(6,78,59,0.09)] hover:-translate-y-1 transition-all duration-300"
                >
                  <Quote
                    aria-hidden="true"
                    className="absolute top-5 right-5 h-7 w-7 text-[#064E3B]/12 group-hover:text-[#C8202F]/25 transition-colors"
                  />
                  <div>
                    <div className="flex items-center gap-3 mb-4 pr-8">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#064E3B] text-xs font-bold text-white ring-2 ring-[#E7EAE5]">
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-[14.5px] text-[#172B2A]">{t.name}</p>
                        <p className="text-[12.5px] text-[#59635F]">{t.meta}</p>
                      </div>
                    </div>
                    <p
                      className={`text-[14.5px] text-[#59635F] leading-[1.65] ${
                        isExpanded ? '' : 'line-clamp-3'
                      }`}
                    >
                      “{t.quote}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedTestimonial(isExpanded ? null : idx)}
                    className="mt-4 inline-flex items-center gap-1 self-start text-xs font-semibold text-[#C8202F] hover:text-[#064E3B] transition-colors cursor-pointer"
                  >
                    {isExpanded ? 'Show less' : 'Read full note'} <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. UNIFORM 3:2 GALLERY & F. VIRTUAL CAMPUS WALK */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site space-y-12">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <span className="eyebrow text-[#C8202F] block">Life at Tree House</span>
                <h2 className="mt-1.5 text-fluid-h2 text-[#172B2A]">Campus Photo Gallery</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {GALLERY_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setGalleryFilter(f)}
                    className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                      galleryFilter === f
                        ? 'bg-[#064E3B] text-white'
                        : 'bg-[#FAF8F2] text-[#172B2A] border border-[#E7EAE5] hover:border-[#064E3B]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {filteredGallery.map((g, i) => (
                <button
                  key={g.title + i}
                  type="button"
                  onClick={() => setGalleryIdx(i)}
                  className="group relative aspect-[3/2] overflow-hidden rounded-[12px] bg-[#E7EAE5] cursor-pointer"
                >
                  <img
                    src={g.image}
                    alt={g.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#064E3B]/45 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-5 w-5 text-white" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* F. Virtual Campus Walk */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center rounded-[12px] bg-[#FAF8F2] p-6 sm:p-8 border border-[#E7EAE5]">
            <div className="lg:col-span-5 space-y-3">
              <span className="eyebrow text-[#EAB308] block">Virtual Campus Walk</span>
              <h2 className="text-fluid-h2 text-[#172B2A]">Discover the TreeHouse Experience</h2>
              <p className="text-[14.5px] text-[#59635F]">
                Take a guided video tour through our classrooms, science labs, and student celebrations.
              </p>
            </div>
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setVideoModalUrl('https://www.youtube-nocookie.com/embed/cKynYrEYNxI?autoplay=1')}
                aria-label="Play Virtual Campus Walk video"
                className="group relative w-full aspect-video overflow-hidden rounded-[12px] bg-[#064E3B] cursor-pointer"
              >
                <img
                  src="/assets/campuses/karvenagar-icse.jpg"
                  alt="Virtual Campus Walk"
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C8202F] text-white shadow-xl ring-4 ring-white/30 group-hover:scale-110 transition-transform">
                    <Play className="h-7 w-7 fill-current ml-1" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. NEWS CARDS (Thumbnail + Tag + Title + Date, NO excerpt paragraph) */}
      <section className="section-pad bg-[#FAF8F2] border-t border-[#E7EAE5]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow text-[#C8202F] block">In the Press</span>
              <h2 className="mt-1.5 text-fluid-h2 text-[#172B2A]">Recent News &amp; Media</h2>
            </div>
            <Link
              to="/news-articles"
              className="text-[13.5px] font-semibold text-[#064E3B] underline underline-offset-8 decoration-[#EAB308] decoration-2 hover:text-[#C8202F]"
            >
              View All Articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {NEWS_DATA.mediaMentions.slice(0, 3).map((news) => (
              <a
                key={news.title}
                href={news.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-[16px] bg-[#FFFFFF] border border-[#E7EAE5] shadow-[0_6px_20px_rgba(23,43,42,0.04)] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(6,78,59,0.09)] transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E7EAE5]">
                  <img
                    src={news.image}
                    alt={news.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[12.5px] text-[#59635F] mb-2">
                    <span className="font-semibold text-[#C8202F]">{news.category}</span>
                    <span>{news.date}</span>
                  </div>
                  <h3 className="text-fluid-h3 text-[#172B2A] line-clamp-2 group-hover:text-[#C8202F] transition-colors">
                    {news.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* G. FAQ ACCORDION */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site max-w-4xl mx-auto">
          <div className="text-center mb-8 lg:mb-10">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 rounded-full bg-[#C8202F]" />
              <span className="eyebrow text-[#064E3B] font-bold">Common Questions</span>
              <span className="h-[2px] w-6 rounded-full bg-[#C8202F]" />
            </div>
            <h2 className="mt-2 text-fluid-h2 text-[#172B2A]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-[16px] border-2 overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#FFFFFF] border-[#064E3B] shadow-[0_10px_26px_rgba(6,78,59,0.08)]'
                      : 'bg-[#FAF8F2] border-[#E7EAE5] hover:border-[#064E3B]/35'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[15px] text-[#172B2A] cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isOpen
                            ? 'bg-[#064E3B] text-white'
                            : 'bg-[#064E3B]/10 text-[#064E3B]'
                        }`}
                      >
                        <HelpCircle className="h-4 w-4" />
                      </span>
                      <span>{item.q}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#C8202F] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pl-16 text-[14.5px] text-[#59635F] leading-relaxed border-t border-[#E7EAE5]/70 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOCIAL PRESENCE: INSTAGRAM REELS */}
      <InstagramReelsSection />

      {/* 12. CLOSING CTA (Full-width dark green with 15% soft photo, NO overlapping quote) */}
      <section className="relative overflow-hidden bg-[#064E3B] text-white py-14 lg:py-16">
        <img
          src={SITE_ASSETS.vasaiHero}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="relative container-site text-center max-w-3xl mx-auto space-y-4">
          <span className="eyebrow text-[#EAB308] block">Admissions Open 2027–28</span>
          <h2 className="text-fluid-h2 text-white">
            Begin Your Child’s Journey at Tree House High School
          </h2>
          <p className="text-[15px] text-white/85 mx-auto max-w-[52ch]">
            Transparent, interaction-based admissions from Nursery to Grade XI across Mumbai, Pune, and Vadodara.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
            >
              Submit Enquiry <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={`https://wa.me/${SITE_ASSETS.whatsappNumber}?text=Hello%20Tree%20House%20High%20School%2C%20I%20would%20like%20to%20enquire%20about%20admissions.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
          <p className="pt-1 text-[13px] text-white/85">
            Admissions Helpline:{' '}
            <a href="tel:+918291116885" className="font-semibold text-[#EAB308] hover:underline">
              +91 82911 16885
            </a>
          </p>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {videoModalUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoModalUrl(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#064E3B]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setVideoModalUrl(null)}
              aria-label="Close video"
              className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl aspect-video overflow-hidden rounded-[12px] bg-black shadow-2xl"
            >
              <iframe
                src={videoModalUrl}
                title="Tree House High School Video"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Lightbox Modal (with Arrows, Keyboard, Swipe, Captions & Counter) */}
      <AnimatePresence>
        {galleryIdx !== null && filteredGallery[galleryIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGalleryIdx(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#064E3B]/92 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setGalleryIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setGalleryIdx((galleryIdx - 1 + filteredGallery.length) % filteredGallery.length);
              }}
              aria-label="Previous photo"
              className="absolute left-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={galleryIdx}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) {
                  setGalleryIdx((galleryIdx + 1) % filteredGallery.length);
                } else if (info.offset.x > 50) {
                  setGalleryIdx((galleryIdx - 1 + filteredGallery.length) % filteredGallery.length);
                }
              }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl text-center space-y-3"
            >
              <img
                src={filteredGallery[galleryIdx].image}
                alt={filteredGallery[galleryIdx].title}
                className="max-h-[78vh] max-w-full rounded-[12px] object-contain shadow-2xl mx-auto"
              />
              <div className="flex items-center justify-between text-xs text-white/85 px-2">
                <span>{filteredGallery[galleryIdx].title}</span>
                <span>
                  {galleryIdx + 1} / {filteredGallery.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setGalleryIdx((galleryIdx + 1) % filteredGallery.length);
              }}
              aria-label="Next photo"
              className="absolute right-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
