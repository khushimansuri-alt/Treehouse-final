import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  ACCREDITATIONS,
  AWARDS,
  FACILITIES_TILES,
  FAQ_ITEMS,
  GALLERY_SHOWCASE,
  HERO_SLIDES,
  NEWS_DATA,
  SITE_ASSETS,
  TESTIMONIALS_DATA,
} from '../data/siteData';
import { BRANCHES } from '../data/branchesData';
import AnimatedCounter from '../components/AnimatedCounter';
import MagneticButton from '../components/MagneticButton';
import { useDocumentMeta } from '../utils/useDocumentMeta';

const CampusLeafletMap = lazy(() => import('../components/CampusLeafletMap'));

const CITIES = ['All', 'Mumbai', 'Pune', 'Vadodara'];
const GALLERY_FILTERS = ['All', 'Campus', 'Events', 'Sports', 'Activities'];

const WHY_TREEHOUSE = [
  {
    icon: Sparkles,
    title: 'Mira Education Trust (1993)',
    text: 'Three decades of academic leadership across Maharashtra, Gujarat, and Rajasthan.',
  },
  {
    icon: Compass,
    title: 'Integral Education',
    text: 'Blending Eastern values with scientific temper for balanced holistic growth.',
  },
  {
    icon: Trophy,
    title: '20+ Activity Clubs',
    text: 'Biweekly clubs in skating, taekwondo, yoga, chess, robotics, and music.',
  },
  {
    icon: ShieldCheck,
    title: '24×7 CCTV & Safety',
    text: 'Verified staff, fire safety compliance, and supervised campus grounds.',
  },
  {
    icon: BookOpen,
    title: '4 Recognized Boards',
    text: 'Pathways across CBSE, CISCE (ICSE), Cambridge (IGCSE), and GSEB.',
  },
  {
    icon: HeartHandshake,
    title: 'Parent Partnership',
    text: 'Regular Open House sessions and transparent parent–teacher collaboration.',
  },
];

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
  { step: '01', title: 'Online Enquiry', text: 'Submit your child’s details online or at campus.' },
  { step: '02', title: 'Prospectus Kit', text: 'Collect form & prospectus kit (INR 300/-).' },
  { step: '03', title: 'Campus Tour', text: 'Visit classrooms, labs, and sports grounds.' },
  { step: '04', title: 'Interaction', text: 'Informal student–parent interaction, no test.' },
  { step: '05', title: 'Enrollment', text: 'Submit 9 required documents to confirm seat.' },
];

export default function HomePage({ onOpenEnquiry, onOpenCampusSelector, onOpenBrochure }) {
  const [slide, setSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [cityFilter, setCityFilter] = useState('All');
  const [activeAward, setActiveAward] = useState(0);
  const [videoModalUrl, setVideoModalUrl] = useState(null);
  const [expandedTestimonial, setExpandedTestimonial] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [galleryIdx, setGalleryIdx] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const [quickForm, setQuickForm] = useState({
    childName: '',
    mobile: '',
    branch: '',
    studentClass: '',
  });
  const [quickSent, setQuickSent] = useState(false);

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

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroPaused]);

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

  const currentSlide = HERO_SLIDES[slide];
  const filteredBranches =
    cityFilter === 'All' ? BRANCHES : BRANCHES.filter((b) => b.city === cityFilter);
  const selectedAward = AWARDS[activeAward];

  const handleAwardKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveAward((idx + 1) % AWARDS.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveAward((idx - 1 + AWARDS.length) % AWARDS.length);
    }
  };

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
      <section
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        className="relative overflow-hidden bg-[#0F3D2E] text-white"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.headline}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F3D2E]/65 via-[#0F3D2E]/30 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 container-site py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="eyebrow text-[#C9A24B] block drop-shadow-sm">
                {currentSlide.badge}
              </span>
              <h1 className="text-fluid-hero text-white max-w-[28ch] drop-shadow-sm">
                {currentSlide.headline}
              </h1>
              <p className="max-w-[52ch] text-[15px] sm:text-base text-white/95 leading-[1.6] drop-shadow-sm">
                {currentSlide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={onOpenEnquiry}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
                  >
                    <GraduationCap className="h-4 w-4" />
                    Apply for Admission
                  </button>
                </MagneticButton>
                <a
                  href="#campuses"
                  className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-[#0F3D2E]/45 px-6 py-3 text-[13.5px] font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-[#0F3D2E] transition-colors"
                >
                  Explore Campuses <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="pt-3 flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        slide === idx ? 'w-7 bg-[#C9A24B]' : 'w-2 bg-white/45 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Previous slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white hover:bg-white/20 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white hover:bg-white/20 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Desktop Quick Enquiry Card */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="rounded-[12px] bg-[#FFFFFF] p-6 text-[#14211B] shadow-2xl border border-[#E4E0D6]">
                <span className="eyebrow text-[#C8202F] block">Admissions 2027–28</span>
                <h2 className="mt-1 text-fluid-h3 text-[#14211B]">Quick Admission Enquiry</h2>
                <p className="mt-0.5 text-xs font-medium text-[#1F6B50]">
                  We call back within 1 working day.
                </p>

                {quickSent ? (
                  <div className="mt-4 rounded-[12px] bg-[#F7F4EE] p-5 text-center border border-[#E4E0D6]">
                    <CheckCircle2 className="mx-auto h-8 w-8 text-[#0F3D2E]" />
                    <p className="mt-2 font-semibold text-sm text-[#14211B]">
                      Thank you! We will call you within 1 working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickSent(false);
                        setQuickForm({ childName: '', mobile: '', branch: '', studentClass: '' });
                      }}
                      className="mt-2 text-xs font-semibold text-[#C8202F] hover:underline cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setQuickSent(true);
                    }}
                    className="mt-4 space-y-2.5"
                  >
                    <input
                      type="text"
                      required
                      value={quickForm.childName}
                      onChange={(e) => setQuickForm({ ...quickForm, childName: e.target.value })}
                      placeholder="Student's Full Name *"
                      className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      pattern="[6-9][0-9]{9}"
                      value={quickForm.mobile}
                      onChange={(e) => setQuickForm({ ...quickForm, mobile: e.target.value })}
                      placeholder="10-digit Mobile Number *"
                      className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <select
                        required
                        value={quickForm.branch}
                        onChange={(e) => setQuickForm({ ...quickForm, branch: e.target.value })}
                        className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3 py-2 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
                      >
                        <option value="">Campus *</option>
                        {BRANCHES.map((b) => (
                          <option key={b.slug} value={b.shortName}>
                            {b.shortName}
                          </option>
                        ))}
                      </select>
                      <select
                        required
                        value={quickForm.studentClass}
                        onChange={(e) => setQuickForm({ ...quickForm, studentClass: e.target.value })}
                        className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3 py-2 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
                      >
                        <option value="">Grade *</option>
                        {['Nursery', 'Jr. KG', 'Sr. KG', 'I – V', 'VI – VIII', 'IX – XII'].map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#C8202F] py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
                    >
                      Request Callback
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FACTS STRIP */}
      <section className="bg-[#F7F4EE] border-b border-[#E4E0D6]">
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E0D6]">
            {[
              { icon: Sparkles, target: 1993, pad: false, suffix: '', label: 'Year Established', sub: 'Mira Education Trust' },
              { icon: MapPin, target: 7, pad: true, suffix: '', label: 'School Campuses', sub: 'Mumbai • Pune • Vadodara' },
              { icon: BookOpen, target: 4, pad: true, suffix: '', label: 'Academic Boards', sub: 'CBSE • ICSE • IGCSE • GSEB' },
              { icon: Award, target: 10, pad: false, suffix: '+', label: 'Honours & Awards', sub: 'UNICEF, UNEP & National' },
            ].map((st) => (
              <div key={st.label} className="py-6 px-4 lg:px-7 first:pl-0">
                <st.icon className="h-4 w-4 text-[#1F6B50] mb-1.5" strokeWidth={1.75} />
                <p className="text-fluid-stat text-[#0F3D2E]">
                  <AnimatedCounter target={st.target} padZero={st.pad} suffix={st.suffix} />
                </p>
                <p className="mt-1 eyebrow text-[#C8202F]">{st.label}</p>
                <p className="mt-0.5 text-[12.5px] text-[#5B6B63]">{st.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY TREE HOUSE */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="max-w-2xl mb-8">
            <span className="eyebrow text-[#C9A24B] block">Why Choose Us</span>
            <h2 className="mt-1.5 text-fluid-h2 text-[#14211B] max-w-[30ch]">
              Built on Academic Rigour &amp; Joyful Discovery
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_TREEHOUSE.map((item) => (
              <div
                key={item.title}
                className="h-full rounded-[12px] bg-[#F7F4EE] p-6 border border-[#E4E0D6] transition-all duration-200 hover:-translate-y-1 hover:border-[#1F6B50] hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F3D2E]/10 text-[#0F3D2E] mb-4">
                  <item.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-fluid-h3 text-[#14211B]">{item.title}</h3>
                <p className="mt-1.5 text-[14.5px] text-[#5B6B63] leading-[1.6]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A. FACILITIES GRID */}
      <section className="section-pad bg-[#F7F4EE] border-y border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow text-[#C8202F] block">Campus Infrastructure</span>
              <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">
                Facilities Designed for Growth
              </h2>
            </div>
            <Link
              to="/branches/virar/facilities"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F3D2E] hover:text-[#C8202F]"
            >
              Explore Facilities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FACILITIES_TILES.map((fac) => (
              <Link
                key={fac.label}
                to="/branches/virar/facilities"
                className="group relative aspect-[4/3] overflow-hidden rounded-[12px] bg-[#0F3D2E]"
              >
                <img
                  src={fac.image}
                  alt={fac.label}
                  loading="lazy"
                  width={400}
                  height={300}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D2E]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 right-4 text-sm font-semibold text-white">
                  {fac.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT (Concise copy + 3 highlight chips) */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="eyebrow text-[#C8202F] block">About Tree House High School</span>
              <h2 className="text-fluid-h2 text-[#14211B] max-w-[30ch]">
                Integral Education for Knowledge, Ananda &amp; Existence
              </h2>
              <p className="text-[15px] text-[#5B6B63] max-w-[56ch]">
                Established in <strong>1993</strong> by <strong>Mira Education Trust</strong>, our schools across Maharashtra, Gujarat, and Rajasthan unite Eastern values with scientific temper and modern infrastructure.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Est. 1993', '4 Academic Boards', '24×7 CCTV Safety'].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-[#F7F4EE] border border-[#E4E0D6] px-3.5 py-1 text-xs font-semibold text-[#0F3D2E]"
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
                  className="text-[13.5px] font-semibold text-[#0F3D2E] underline underline-offset-8 decoration-[#C9A24B] decoration-2 hover:text-[#C8202F]"
                >
                  Vision &amp; Our Aim
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center">
              <div className="overflow-hidden rounded-[12px] aspect-[4/3] bg-[#E4E0D6]">
                <img
                  src={SITE_ASSETS.aboutImage}
                  alt="Students at Tree House High School"
                  loading="lazy"
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[12px] aspect-[4/3] bg-[#E4E0D6] mt-6">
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

      {/* 5. NATIONAL SPOTLIGHT VIDEO */}
      <section className="section-pad bg-[#0F3D2E] text-white">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow text-[#C9A24B] block">National Spotlight</span>
              <h2 className="text-fluid-h2 text-white max-w-[28ch]">
                Pariksha Pe Charcha with PM Narendra Modi
              </h2>
              <p className="text-[15px] text-white/85 max-w-[54ch]">
                Class 10 student <strong>Kenny Patel</strong> (Baroda GSEB) interacted with Hon’ble PM <strong>Shri Narendra Modi</strong> on exam stress and effective revision strategies.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://www.youtube.com/watch?v=fsZlCxShXvA&feature=youtu.be"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors"
                >
                  Watch Interaction <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  to="/news-articles"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white/10 transition-colors"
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
                className="group relative w-full overflow-hidden rounded-[12px] bg-[#14211B] shadow-2xl aspect-video cursor-pointer text-left"
              >
                <img
                  src="/assets/gallery/baroda-gseb-ppc.jpeg"
                  alt="ABP SmartEd Conclave 2026 Panel"
                  loading="lazy"
                  className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D2E]/90 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C8202F] text-white shadow-xl ring-4 ring-white/25 transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-7 w-7 fill-current ml-1" />
                  </span>
                </div>
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="eyebrow text-[#C9A24B] block">Click to Play Video</span>
                  <p className="mt-1 text-fluid-h3 text-white">
                    ABP SmartEd Conclave 2026 • The Future of Education
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AWARDS TIMELINE */}
      <section className="section-pad bg-[#FFFFFF] border-b border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow text-[#C9A24B] block">Awards &amp; Recognition</span>
              <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">A Legacy Honoured Globally</h2>
            </div>
            <p className="text-[13px] text-[#5B6B63]">
              Hover, click, or use arrow keys across milestones (2004–2010).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedAward.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden rounded-[12px] bg-[#F7F4EE] border border-[#E4E0D6]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0F3D2E]">
                    <img
                      src={selectedAward.image}
                      alt={selectedAward.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full bg-[#0F3D2E]/90 px-3 py-1 text-xs font-semibold text-[#C9A24B]">
                      <Award className="h-3.5 w-3.5" />
                      <span>{selectedAward.year}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="eyebrow text-[#C8202F] block">{selectedAward.org}</span>
                    <h3 className="mt-1 text-fluid-h3 text-[#14211B]">{selectedAward.title}</h3>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              role="listbox"
              aria-label="Awards timeline"
              className="lg:col-span-6 divide-y divide-[#E4E0D6] border-y border-[#E4E0D6]"
            >
              {AWARDS.map((award, idx) => {
                const isActive = activeAward === idx;
                return (
                  <button
                    key={award.title}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveAward(idx)}
                    onClick={() => setActiveAward(idx)}
                    onKeyDown={(e) => handleAwardKeyDown(e, idx)}
                    className={`flex w-full items-center justify-between gap-4 py-3.5 px-4 text-left transition-colors cursor-pointer border-l-4 ${
                      isActive
                        ? 'bg-[#0F3D2E]/8 border-[#0F3D2E]'
                        : 'border-transparent hover:bg-[#F7F4EE]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-display text-[18px] w-14 shrink-0 ${
                          isActive ? 'text-[#C8202F]' : 'text-[#5B6B63]'
                        }`}
                      >
                        {award.year}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-[#14211B]">{award.title}</p>
                        <p className="text-[12.5px] text-[#5B6B63]">{award.org}</p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isActive ? 'text-[#C8202F] translate-x-1' : 'text-[#5B6B63]/40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CURRICULUM BY STAGE */}
      <section className="section-pad bg-[#F7F4EE] border-b border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow text-[#C8202F] block">Academic Pathways</span>
              <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">
                Curriculum by Learning Stage
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {['ICSE', 'IGCSE', 'CBSE'].map((b) => (
                <Link
                  key={b}
                  to={`/curriculum/${b.toLowerCase()}`}
                  className="rounded-full border border-[#E4E0D6] bg-white px-4 py-1.5 text-[13px] font-semibold text-[#14211B] hover:border-[#0F3D2E] transition-colors"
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
                className="flex flex-col overflow-hidden rounded-[12px] bg-[#FFFFFF] border border-[#E4E0D6] hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E4E0D6]">
                  <img
                    src={stage.image}
                    alt={stage.stage}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="eyebrow text-[#C9A24B] block">{stage.grades}</span>
                    <h3 className="mt-1 text-fluid-h3 text-[#14211B]">{stage.stage}</h3>
                    <p className="mt-1.5 text-[14.5px] text-[#5B6B63] leading-[1.55] line-clamp-2">
                      {stage.description}
                    </p>
                  </div>
                  <Link
                    to={stage.link}
                    className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#C8202F] hover:text-[#0F3D2E]"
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
      <section className="py-8 bg-[#FFFFFF] border-b border-[#E4E0D6]">
        <div className="container-site">
          <p className="eyebrow text-center text-[#5B6B63] mb-5">Affiliated &amp; Recognised By</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 items-center">
            {ACCREDITATIONS.map((acc) => (
              <div
                key={acc.name}
                title={acc.sub}
                className="group rounded-[12px] border border-[#E4E0D6] bg-[#F7F4EE] px-3 py-2.5 text-center grayscale hover:grayscale-0 hover:border-[#0F3D2E] hover:bg-white transition-all"
              >
                <p className="text-sm font-semibold text-[#0F3D2E] group-hover:text-[#C8202F]">
                  {acc.name}
                </p>
                <p className="text-[11px] text-[#5B6B63] truncate">{acc.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CAMPUSES GRID (4 + 3 + 8th Card) */}
      <section id="campuses" className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow text-[#C9A24B] block">7 Campuses Across India</span>
              <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">Explore Our Schools</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                    cityFilter === city
                      ? 'bg-[#0F3D2E] text-white'
                      : 'bg-[#F7F4EE] text-[#14211B] border border-[#E4E0D6] hover:border-[#0F3D2E]'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBranches.map((branch) => (
              <article
                key={branch.slug}
                className="group flex flex-col overflow-hidden rounded-[12px] bg-[#FFFFFF] border border-[#E4E0D6] hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F4EE]">
                  <img
                    src={branch.cardImage}
                    alt={branch.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#FFFFFF] px-3 py-1 text-[11px] font-semibold text-[#0F3D2E] shadow-sm">
                    {branch.board}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="flex items-center gap-1 text-[12.5px] text-[#5B6B63]">
                      <MapPin className="h-3.5 w-3.5 text-[#C8202F] shrink-0" />
                      <span className="truncate">{branch.region}</span>
                    </p>
                    <h3 className="mt-1 text-fluid-h3 text-[#14211B]">{branch.shortName}</h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E4E0D6] flex items-center justify-between">
                    <span className="text-[12.5px] text-[#5B6B63]">{branch.city}</span>
                    <Link
                      to={`/branches/${branch.slug}`}
                      className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#C8202F] hover:text-[#0F3D2E]"
                    >
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {cityFilter === 'All' && (
              <div className="flex flex-col justify-between rounded-[12px] bg-[#0F3D2E] p-6 text-white">
                <div className="space-y-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-[#C9A24B]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-fluid-h3 text-white">Not sure which campus?</h3>
                  <p className="text-[14px] text-white/80 leading-relaxed">
                    Compare boards and locations across Mumbai, Pune, and Vadodara.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenCampusSelector}
                  className="mt-5 w-full rounded-full bg-[#C8202F] py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
                >
                  Find Your Nearest
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* C. REAL LEAFLET INTERACTIVE CAMPUS MAP */}
      <section className="section-pad bg-[#F7F4EE] border-y border-[#E4E0D6]">
        <div className="container-site">
          <Suspense
            fallback={
              <div className="h-[340px] rounded-[12px] bg-[#E4E0D6] animate-pulse flex items-center justify-center text-sm text-[#5B6B63]">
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
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="eyebrow text-[#C8202F] block">Admissions 2027–28</span>
                <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">
                  Admission in Five Simple Steps
                </h2>
              </div>
              <Link
                to="/admission"
                className="text-[13.5px] font-semibold text-[#0F3D2E] underline underline-offset-8 decoration-[#C9A24B] decoration-2 hover:text-[#C8202F]"
              >
                View Documents &amp; Fee Rules →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ADMISSION_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="h-full rounded-[12px] bg-[#F7F4EE] p-5 border border-[#E4E0D6]"
                >
                  <span className="font-display text-xl text-[#C8202F]">{s.step}</span>
                  <h3 className="mt-2 text-fluid-h3 text-[#14211B]">{s.title}</h3>
                  <p className="mt-1.5 text-[14px] text-[#5B6B63] leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Request Fee Structure Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-[12px] bg-[#F7F4EE] p-7 border border-[#E4E0D6]">
            <div className="space-y-1">
              <span className="eyebrow text-[#C9A24B] block">Fee Information</span>
              <h3 className="text-fluid-h3 text-[#14211B]">
                Need the Prospectus &amp; Fee Structure?
              </h3>
              <p className="text-[14.5px] text-[#5B6B63]">
                Download the campus fee structure or review our 12 transparent fee guidelines.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBrochure}
              className="shrink-0 rounded-full bg-[#C8202F] px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
            >
              Request Fee Structure
            </button>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS */}
      <section className="section-pad bg-[#F7F4EE] border-y border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow text-[#C9A24B] block">Community Voices</span>
              <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">Words of Appreciation</h2>
            </div>
            <Link
              to="/testimonials"
              className="text-[13.5px] font-semibold text-[#0F3D2E] underline underline-offset-8 decoration-[#C9A24B] decoration-2 hover:text-[#C8202F]"
            >
              Watch Video Stories →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonialCards.map((t, idx) => {
              const isExpanded = expandedTestimonial === idx;
              return (
                <div
                  key={t.name}
                  className="flex flex-col justify-between rounded-[12px] bg-[#FFFFFF] p-6 border border-[#E4E0D6]"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F3D2E] text-xs font-semibold text-white">
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-[14.5px] text-[#14211B]">{t.name}</p>
                        <p className="text-[12.5px] text-[#5B6B63]">{t.meta}</p>
                      </div>
                    </div>
                    <p
                      className={`text-[14.5px] text-[#5B6B63] leading-[1.6] ${
                        isExpanded ? '' : 'line-clamp-3'
                      }`}
                    >
                      “{t.quote}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedTestimonial(isExpanded ? null : idx)}
                    className="mt-3 self-start text-xs font-semibold text-[#C8202F] hover:underline cursor-pointer"
                  >
                    {isExpanded ? 'Show less' : 'Read more'}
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
                <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">Campus Photo Gallery</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {GALLERY_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setGalleryFilter(f)}
                    className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                      galleryFilter === f
                        ? 'bg-[#0F3D2E] text-white'
                        : 'bg-[#F7F4EE] text-[#14211B] border border-[#E4E0D6] hover:border-[#0F3D2E]'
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
                  className="group relative aspect-[3/2] overflow-hidden rounded-[12px] bg-[#E4E0D6] cursor-pointer"
                >
                  <img
                    src={g.image}
                    alt={g.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0F3D2E]/45 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-5 w-5 text-white" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* F. Virtual Campus Walk */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center rounded-[12px] bg-[#F7F4EE] p-6 sm:p-8 border border-[#E4E0D6]">
            <div className="lg:col-span-5 space-y-3">
              <span className="eyebrow text-[#C9A24B] block">Virtual Campus Walk</span>
              <h2 className="text-fluid-h2 text-[#14211B]">Discover the TreeHouse Experience</h2>
              <p className="text-[14.5px] text-[#5B6B63]">
                Take a guided video tour through our classrooms, science labs, and student celebrations.
              </p>
            </div>
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setVideoModalUrl('https://www.youtube-nocookie.com/embed/cKynYrEYNxI?autoplay=1')}
                aria-label="Play Virtual Campus Walk video"
                className="group relative w-full aspect-video overflow-hidden rounded-[12px] bg-[#0F3D2E] cursor-pointer"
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
      <section className="section-pad bg-[#F7F4EE] border-t border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow text-[#C8202F] block">In the Press</span>
              <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">Recent News &amp; Media</h2>
            </div>
            <Link
              to="/news-articles"
              className="text-[13.5px] font-semibold text-[#0F3D2E] underline underline-offset-8 decoration-[#C9A24B] decoration-2 hover:text-[#C8202F]"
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
                className="group flex flex-col overflow-hidden rounded-[12px] bg-[#FFFFFF] border border-[#E4E0D6] hover:shadow-md transition-shadow"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E4E0D6]">
                  <img
                    src={news.image}
                    alt={news.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[12.5px] text-[#5B6B63] mb-2">
                    <span className="font-semibold text-[#C8202F]">{news.category}</span>
                    <span>{news.date}</span>
                  </div>
                  <h3 className="text-fluid-h3 text-[#14211B] line-clamp-2 group-hover:text-[#C8202F] transition-colors">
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
          <div className="text-center mb-8">
            <span className="eyebrow text-[#C9A24B] block">Common Questions</span>
            <h2 className="mt-1.5 text-fluid-h2 text-[#14211B]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-[12px] bg-[#F7F4EE] border border-[#E4E0D6] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left font-semibold text-[15px] text-[#14211B] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#C8202F] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-[14.5px] text-[#5B6B63] leading-relaxed border-t border-[#E4E0D6]/60 pt-2.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. CLOSING CTA (Full-width dark green with 15% soft photo, NO overlapping quote) */}
      <section className="relative overflow-hidden bg-[#0F3D2E] text-white py-14 lg:py-16">
        <img
          src={SITE_ASSETS.vasaiHero}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="relative container-site text-center max-w-3xl mx-auto space-y-4">
          <span className="eyebrow text-[#C9A24B] block">Admissions Open 2027–28</span>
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
            <a href="tel:+918291116885" className="font-semibold text-[#C9A24B] hover:underline">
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F3D2E]/90 p-4 backdrop-blur-sm"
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F3D2E]/92 p-4 backdrop-blur-sm"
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
