import { useState, useEffect, useMemo } from 'react';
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
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
} from 'lucide-react';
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

const CITIES = ['All', 'Mumbai', 'Pune', 'Vadodara'];
const GALLERY_FILTERS = ['All', 'Campus', 'Events', 'Sports', 'Activities'];

const WHY_TREEHOUSE = [
  {
    icon: Sparkles,
    title: 'Mira Education Trust (1993)',
    text: 'Over three decades of trusted academic leadership across Maharashtra, Gujarat & Rajasthan.',
  },
  {
    icon: Compass,
    title: 'Integral Education',
    text: 'Uniting the spirit of the East with the scientific temper of the West for holistic growth.',
  },
  {
    icon: Trophy,
    title: '20+ Biweekly Activity Clubs',
    text: 'Skating, taekwondo, yoga, chess, robotics, drama, music, and photography clubs.',
  },
  {
    icon: ShieldCheck,
    title: '24×7 CCTV & Campus Safety',
    text: 'Verified campus staff, fire safety compliance, and secure supervised grounds.',
  },
  {
    icon: BookOpen,
    title: '4 Recognized Boards',
    text: 'Tailored pathways across CBSE, CISCE (ICSE), Cambridge (IGCSE), and GSEB & NIOS.',
  },
  {
    icon: HeartHandshake,
    title: 'Parent–Teacher Partnership',
    text: 'Regular Open House sessions and transparent communication with families.',
  },
];

const CURRICULUM_STAGES = [
  {
    stage: 'Pre-School',
    grades: 'Nursery • Jr. KG • Sr. KG',
    image: '/assets/gallery/baroda-gseb-first-day.webp',
    description:
      'Joyful play-way discovery, sensory motor development, and early phonics readiness.',
    link: '/curriculum/icse',
  },
  {
    stage: 'Primary Level',
    grades: 'Grades I – V',
    image: '/assets/hero/school-life-wide.webp',
    description:
      'Strong foundational literacy, numeracy, and biweekly activity club exploration.',
    link: '/curriculum/icse',
  },
  {
    stage: 'Middle School',
    grades: 'Grades VI – VIII',
    image: '/assets/facilities/karvenagar-1.webp',
    description:
      'Conceptual depth, laboratory inquiry, Olympiad prep, and project-based learning.',
    link: '/curriculum/cbse',
  },
  {
    stage: 'Secondary & Senior',
    grades: 'Grades IX – XI',
    image: '/assets/curriculum/igcse-prospectus-1.jpg',
    description:
      'Focused board readiness for CBSE, ICSE, IGCSE & GSEB with career guidance.',
    link: '/curriculum/igcse',
  },
];

const ADMISSION_STEPS = [
  { step: '01', title: 'Online Enquiry', text: 'Submit your child’s details online or visit any campus office.' },
  { step: '02', title: 'Prospectus Kit', text: 'Obtain the Admission Form & Prospectus Kit (INR 300/-).' },
  { step: '03', title: 'Campus Tour', text: 'Explore classrooms, laboratories, and open sports grounds.' },
  { step: '04', title: 'Student Interaction', text: 'Transparent, interaction-based admission with no entrance test.' },
  { step: '05', title: 'Document Verification', text: 'Submit the 9 required documents to confirm enrollment.' },
];

const MAP_PINS = [
  { slug: 'virar', label: 'Virar (CBSE)', city: 'Mumbai', x: '22%', y: '58%' },
  { slug: 'vasai', label: 'Vasai (ICSE)', city: 'Mumbai', x: '24%', y: '65%' },
  { slug: 'karvenagar', label: 'Karvenagar (ICSE)', city: 'Pune', x: '44%', y: '72%' },
  { slug: 'kondhwa', label: 'Kondhwa (IGCSE)', city: 'Pune', x: '48%', y: '76%' },
  { slug: 'shewalewadi', label: 'Shewalewadi', city: 'Pune', x: '52%', y: '71%' },
  { slug: 'baroda-gseb', label: 'Baroda (GSEB)', city: 'Vadodara', x: '34%', y: '34%' },
  { slug: 'baroda-cbse', label: 'Baroda (CBSE)', city: 'Vadodara', x: '39%', y: '37%' },
];

export default function HomePage({ onOpenEnquiry }) {
  const [slide, setSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [cityFilter, setCityFilter] = useState('All');
  const [campusSelectorOpen, setCampusSelectorOpen] = useState(false);
  const [activeAward, setActiveAward] = useState(0);
  const [videoModalUrl, setVideoModalUrl] = useState(null);
  const [expandedTestimonial, setExpandedTestimonial] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [galleryLightbox, setGalleryLightbox] = useState(null);
  const [selectedMapSlug, setSelectedMapSlug] = useState('virar');
  const [openFaq, setOpenFaq] = useState(0);

  // Quick Hero Enquiry state
  const [quickForm, setQuickForm] = useState({
    childName: '',
    mobile: '',
    branch: '',
    studentClass: '',
  });
  const [quickSent, setQuickSent] = useState(false);

  // Fee Structure Request state
  const [feeForm, setFeeForm] = useState({
    name: '',
    phone: '',
    campus: '',
    studentClass: '',
  });
  const [feeSent, setFeeSent] = useState(false);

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

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setVideoModalUrl(null);
        setGalleryLightbox(null);
        setCampusSelectorOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentSlide = HERO_SLIDES[slide];
  const filteredBranches =
    cityFilter === 'All' ? BRANCHES : BRANCHES.filter((b) => b.city === cityFilter);
  const selectedAward = AWARDS[activeAward];
  const selectedMapBranch = BRANCHES.find((b) => b.slug === selectedMapSlug) || BRANCHES[0];
  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_SHOWCASE
      : GALLERY_SHOWCASE.filter((g) => g.category === galleryFilter);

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
      {/* 1. HERO (Max 40% left-only legibility gradient, 3-slide 6s pause-on-hover, Quick Enquiry) */}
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
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F3D2E]/70 via-[#0F3D2E]/35 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 container-site py-14 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="eyebrow text-[#C9A24B] block drop-shadow-sm">
                {currentSlide.badge}
              </span>
              <h1 className="font-display text-fluid-hero text-white max-w-[28ch] drop-shadow-sm">
                {currentSlide.headline}
              </h1>
              <p className="max-w-[54ch] text-base sm:text-[17px] text-white/95 leading-[1.65] drop-shadow-sm">
                {currentSlide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={onOpenEnquiry}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-7 py-3.5 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
                  >
                    <GraduationCap className="h-4 w-4" />
                    Apply for Admission
                  </button>
                </MagneticButton>
                <a
                  href="#campuses"
                  className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-[#0F3D2E]/45 px-7 py-3.5 text-[14px] font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-[#0F3D2E] transition-colors"
                >
                  Explore Campuses <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        slide === idx ? 'w-8 bg-[#C9A24B]' : 'w-2 bg-white/45 hover:bg-white/80'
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
              <div className="rounded-[12px] bg-[#FFFFFF] p-7 text-[#14211B] shadow-2xl border border-[#E4E0D6]">
                <span className="eyebrow text-[#C8202F] block">Admissions 2027–28</span>
                <h2 className="mt-1 font-display text-fluid-h3 text-[#14211B]">
                  Quick Admission Enquiry
                </h2>
                <p className="mt-1 text-xs font-medium text-[#1F6B50]">
                  We call back within 1 working day.
                </p>

                {quickSent ? (
                  <div className="mt-5 rounded-[12px] bg-[#F7F4EE] p-5 text-center border border-[#E4E0D6]">
                    <CheckCircle2 className="mx-auto h-8 w-8 text-[#0F3D2E]" />
                    <p className="mt-2 font-semibold text-sm text-[#14211B]">
                      Thank you! Our counsellor will call you within 1 working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickSent(false);
                        setQuickForm({ childName: '', mobile: '', branch: '', studentClass: '' });
                      }}
                      className="mt-3 text-xs font-semibold text-[#C8202F] hover:underline cursor-pointer"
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
                    className="mt-4 space-y-3"
                  >
                    <input
                      type="text"
                      required
                      value={quickForm.childName}
                      onChange={(e) => setQuickForm({ ...quickForm, childName: e.target.value })}
                      placeholder="Student's Full Name *"
                      className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      pattern="[0-9+\-\s]{10,15}"
                      value={quickForm.mobile}
                      onChange={(e) => setQuickForm({ ...quickForm, mobile: e.target.value })}
                      placeholder="Parent Mobile Number *"
                      className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        required
                        value={quickForm.branch}
                        onChange={(e) => setQuickForm({ ...quickForm, branch: e.target.value })}
                        className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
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
                        className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
                      >
                        <option value="">Grade *</option>
                        {['Nursery', 'Jr. KG', 'Sr. KG', 'I – V', 'VI – VIII', 'IX – XI'].map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#C8202F] py-3 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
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

      {/* 2. FACTS STRIP (Lucide icon above each number + thin vertical dividers) */}
      <section className="bg-[#F7F4EE] border-b border-[#E4E0D6]">
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E0D6]">
            {[
              { icon: Sparkles, target: 1993, pad: false, suffix: '', label: 'Year Established', sub: 'Mira Education Trust' },
              { icon: MapPin, target: 7, pad: true, suffix: '', label: 'School Campuses', sub: 'Mumbai • Pune • Vadodara' },
              { icon: BookOpen, target: 4, pad: true, suffix: '', label: 'Academic Boards', sub: 'CBSE • ICSE • IGCSE • GSEB' },
              { icon: Award, target: 10, pad: false, suffix: '+', label: 'Honours & Awards', sub: 'UNICEF, UNEP & National' },
            ].map((st) => (
              <div key={st.label} className="py-7 px-4 lg:px-8 first:pl-0">
                <st.icon className="h-5 w-5 text-[#1F6B50] mb-2" />
                <p className="font-display text-fluid-stat text-[#0F3D2E]">
                  <AnimatedCounter target={st.target} padZero={st.pad} suffix={st.suffix} />
                </p>
                <p className="mt-1 eyebrow text-[#C8202F]">{st.label}</p>
                <p className="mt-0.5 text-xs text-[#5B6B63]">{st.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY TREE HOUSE (48px green-tint icon circle + hover lift & border) */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="max-w-2xl mb-10">
            <span className="eyebrow text-[#C9A24B] block">Why Choose Us</span>
            <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B] max-w-[30ch]">
              Built on Academic Rigour &amp; Joyful Discovery
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_TREEHOUSE.map((item) => (
              <div
                key={item.title}
                className="h-full rounded-[12px] bg-[#F7F4EE] p-6 border border-[#E4E0D6] transition-all duration-200 hover:-translate-y-1 hover:border-[#1F6B50] hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F3D2E]/10 text-[#0F3D2E] mb-4">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-fluid-h3 text-[#14211B]">{item.title}</h3>
                <p className="mt-2 text-[15px] text-[#5B6B63] leading-[1.65] max-w-[60ch]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A. FACILITIES GRID (4 x 2 on desktop) */}
      <section className="section-pad bg-[#F7F4EE] border-y border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow text-[#C8202F] block">Campus Infrastructure</span>
              <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                Facilities Designed for Growth
              </h2>
            </div>
            <Link
              to="/branches/virar/facilities"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0F3D2E] hover:text-[#C8202F]"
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
                <span className="absolute bottom-3 left-4 right-4 font-display text-base font-semibold text-white">
                  {fac.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT WITH CLEAN PHOTO PAIR */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="eyebrow text-[#C8202F] block">About Tree House High School</span>
              <h2 className="font-display text-fluid-h2 text-[#14211B] max-w-[30ch]">
                Integral Education for Knowledge, Ananda &amp; Existence
              </h2>
              <p className="text-[#5B6B63] max-w-[60ch]">
                Established in <strong>1993</strong>, <strong>Mira Education Trust</strong> manages Kindergarten, Primary, Secondary, and Higher Secondary schools across Maharashtra, Gujarat, and Rajasthan — uniting the spirit of the East with the scientific temper of the West.
              </p>
              <p className="text-[#5B6B63] max-w-[60ch]">
                We offer quality school education with world-class infrastructure facilities, open sports playgrounds, and dedicated mentorship so every child develops confidence and a lifelong love of learning.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/introduction"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors"
                >
                  Read Introduction <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/our-aim"
                  className="text-[14px] font-semibold text-[#0F3D2E] underline underline-offset-8 decoration-[#C9A24B] decoration-2 hover:text-[#C8202F]"
                >
                  Vision &amp; Our Aim
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center">
              <div className="overflow-hidden rounded-[12px] aspect-[3/4] bg-[#E4E0D6]">
                <img
                  src={SITE_ASSETS.aboutImage}
                  alt="Students at Tree House High School"
                  loading="lazy"
                  width={400}
                  height={533}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[12px] aspect-[3/4] bg-[#E4E0D6] mt-6">
                <img
                  src={SITE_ASSETS.schoolLifeWide}
                  alt="Classroom learning at Tree House High School"
                  loading="lazy"
                  width={400}
                  height={533}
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
              <h2 className="font-display text-fluid-h2 text-white max-w-[28ch]">
                Pariksha Pe Charcha with PM Narendra Modi
              </h2>
              <p className="text-white/85 max-w-[60ch]">
                A proud moment for the TreeHouse family: <strong>Kenny Patel (Class 10th)</strong> from{' '}
                <strong>Tree House High School, Gujarat (GSEB Board)</strong> interacted directly with Prime Minister{' '}
                <strong>Shri Narendra Modi</strong> on overcoming exam stress and effective revision.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://www.youtube.com/watch?v=fsZlCxShXvA&feature=youtu.be"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors"
                >
                  Watch Interaction <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  to="/news-articles"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-[14px] font-semibold text-white hover:bg-white/10 transition-colors"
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
                  <p className="mt-1 font-display text-fluid-h3 text-white">
                    ABP SmartEd Conclave 2026 • The Future of Education
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AWARDS TIMELINE (Green-tint active row, 18px serif year, 14px row padding) */}
      <section className="section-pad bg-[#FFFFFF] border-b border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow text-[#C9A24B] block">Awards &amp; Recognition</span>
              <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                A Legacy Honoured Globally
              </h2>
            </div>
            <p className="text-sm text-[#5B6B63] max-w-sm">
              Hover, click, or use arrow keys across our milestones from 2004 to 2010.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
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
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-[#0F3D2E]/90 px-3.5 py-1 text-xs font-semibold text-[#C9A24B]">
                      <Award className="h-3.5 w-3.5" />
                      <span>{selectedAward.year}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="eyebrow text-[#C8202F] block">{selectedAward.org}</span>
                    <h3 className="mt-1.5 font-display text-fluid-h3 text-[#14211B]">
                      {selectedAward.title}
                    </h3>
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
                        className={`font-display text-[18px] font-semibold w-14 shrink-0 ${
                          isActive ? 'text-[#C8202F]' : 'text-[#5B6B63]'
                        }`}
                      >
                        {award.year}
                      </span>
                      <div>
                        <p className="text-[15px] font-semibold text-[#14211B]">{award.title}</p>
                        <p className="text-xs text-[#5B6B63]">{award.org}</p>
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

      {/* 7. CURRICULUM BY STAGE (4 equal photo-topped cards, min 15px text) */}
      <section className="section-pad bg-[#F7F4EE] border-b border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow text-[#C8202F] block">Academic Pathways</span>
              <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                Curriculum by Learning Stage
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {['ICSE', 'IGCSE', 'CBSE'].map((b) => (
                <Link
                  key={b}
                  to={`/curriculum/${b.toLowerCase()}`}
                  className="rounded-full border border-[#E4E0D6] bg-white px-4 py-2 text-[13px] font-semibold text-[#14211B] hover:border-[#0F3D2E] transition-colors"
                >
                  {b} Board
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CURRICULUM_STAGES.map((stage) => (
              <div
                key={stage.stage}
                className="flex flex-col overflow-hidden rounded-[12px] bg-[#FFFFFF] border border-[#E4E0D6] hover:shadow-md transition-shadow"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E4E0D6]">
                  <img
                    src={stage.image}
                    alt={stage.stage}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="eyebrow text-[#C9A24B] block">{stage.grades}</span>
                    <h3 className="mt-1.5 font-display text-fluid-h3 text-[#14211B]">
                      {stage.stage}
                    </h3>
                    <p className="mt-2 text-[15px] text-[#5B6B63] leading-[1.6] line-clamp-2">
                      {stage.description}
                    </p>
                  </div>
                  <Link
                    to={stage.link}
                    className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#C8202F] hover:text-[#0F3D2E]"
                  >
                    Explore Stage <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. ACCREDITATION STRIP (Grayscale -> Colour on hover) */}
      <section className="py-10 bg-[#FFFFFF] border-b border-[#E4E0D6]">
        <div className="container-site">
          <p className="eyebrow text-center text-[#5B6B63] mb-6">
            Affiliated &amp; Recognised By
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7 items-center">
            {ACCREDITATIONS.map((acc) => (
              <div
                key={acc.name}
                title={acc.sub}
                className="group rounded-[12px] border border-[#E4E0D6] bg-[#F7F4EE] px-3 py-3 text-center grayscale hover:grayscale-0 hover:border-[#0F3D2E] hover:bg-white transition-all"
              >
                <p className="font-display text-sm font-semibold text-[#0F3D2E] group-hover:text-[#C8202F]">
                  {acc.name}
                </p>
                <p className="text-[11px] text-[#5B6B63] truncate">{acc.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CAMPUSES GRID (4 + 3 + 8th "Find Your Nearest" card) */}
      <section id="campuses" className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow text-[#C9A24B] block">7 Campuses Across India</span>
              <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                Explore Our Schools
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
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

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                    <p className="flex items-center gap-1 text-xs font-medium text-[#5B6B63]">
                      <MapPin className="h-3.5 w-3.5 text-[#C8202F] shrink-0" />
                      <span className="truncate">{branch.region}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-fluid-h3 text-[#14211B]">
                      {branch.shortName}
                    </h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E4E0D6] flex items-center justify-between">
                    <span className="text-xs text-[#5B6B63]">{branch.city}</span>
                    <Link
                      to={`/branches/${branch.slug}`}
                      className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#C8202F] hover:text-[#0F3D2E]"
                    >
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {/* 8th Slot: Find Your Nearest Campus */}
            {cityFilter === 'All' && (
              <div className="flex flex-col justify-between rounded-[12px] bg-[#0F3D2E] p-6 text-white">
                <div className="space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-[#C9A24B]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-fluid-h3 text-white">
                    Not sure which campus?
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Compare boards and locations across Mumbai, Pune, and Vadodara to find your nearest school.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCampusSelectorOpen(true)}
                  className="mt-6 w-full rounded-full bg-[#C8202F] py-3 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
                >
                  Find Your Nearest
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* C. INTERACTIVE CAMPUS MAP (7 Pins) */}
      <section className="section-pad bg-[#F7F4EE] border-y border-[#E4E0D6]">
        <div className="container-site">
          <div className="mb-10">
            <span className="eyebrow text-[#C8202F] block">Regional Presence</span>
            <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
              Interactive Campus Locator
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            {/* Interactive Regional Pin Map */}
            <div className="lg:col-span-7 relative aspect-[16/10] rounded-[12px] bg-[#0F3D2E] overflow-hidden border border-[#E4E0D6] p-6">
              <svg viewBox="0 0 600 360" className="h-full w-full opacity-20" aria-hidden="true">
                <path
                  d="M80,40 Q220,20 340,90 T520,160 Q480,280 320,330 T110,240 Z"
                  fill="none"
                  stroke="#C9A24B"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <circle cx="220" cy="130" r="65" fill="#1F6B50" opacity="0.4" />
                <circle cx="145" cy="220" r="55" fill="#1F6B50" opacity="0.4" />
                <circle cx="290" cy="265" r="65" fill="#1F6B50" opacity="0.4" />
              </svg>
              <div className="absolute top-4 left-5 text-xs font-semibold uppercase tracking-wider text-[#C9A24B]">
                Click a campus pin (Gujarat &amp; Maharashtra)
              </div>

              {MAP_PINS.map((pin) => {
                const active = selectedMapSlug === pin.slug;
                return (
                  <button
                    key={pin.slug}
                    type="button"
                    onClick={() => setSelectedMapSlug(pin.slug)}
                    style={{ left: pin.x, top: pin.y }}
                    aria-label={`Select ${pin.label}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-lg transition-all cursor-pointer ${
                      active
                        ? 'bg-[#C8202F] text-white scale-110 z-20'
                        : 'bg-white text-[#0F3D2E] hover:bg-[#C9A24B] hover:text-[#0F3D2E] z-10'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline whitespace-nowrap">{pin.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Campus Pin Card */}
            <div className="lg:col-span-5 rounded-[12px] bg-[#FFFFFF] p-7 border border-[#E4E0D6] space-y-4">
              <span className="eyebrow text-[#C8202F] block">{selectedMapBranch.board}</span>
              <h3 className="font-display text-fluid-h3 text-[#14211B]">
                {selectedMapBranch.name}
              </h3>
              <p className="text-sm text-[#5B6B63]">{selectedMapBranch.address}</p>
              <p className="flex items-center gap-2 text-sm font-semibold text-[#14211B]">
                <Phone className="h-4 w-4 text-[#C8202F]" />
                {selectedMapBranch.phones.join(' / ')}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={`/branches/${selectedMapBranch.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3D2E] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#1F6B50] transition-colors"
                >
                  View Campus <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    selectedMapBranch.mapQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D6] px-5 py-2.5 text-[13px] font-semibold text-[#14211B] hover:border-[#0F3D2E]"
                >
                  Directions <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. ADMISSION IN 5 STEPS */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow text-[#C8202F] block">Admissions 2027–28</span>
              <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                Admission in Five Simple Steps
              </h2>
            </div>
            <Link
              to="/admission"
              className="text-[14px] font-semibold text-[#0F3D2E] underline underline-offset-8 decoration-[#C9A24B] decoration-2 hover:text-[#C8202F]"
            >
              View Documents &amp; Fee Rules →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ADMISSION_STEPS.map((s) => (
              <div
                key={s.step}
                className="h-full rounded-[12px] bg-[#F7F4EE] p-6 border border-[#E4E0D6]"
              >
                <span className="font-display text-2xl font-semibold text-[#C8202F]">{s.step}</span>
                <h3 className="mt-2.5 font-display text-fluid-h3 text-[#14211B]">{s.title}</h3>
                <p className="mt-2 text-sm text-[#5B6B63] leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. REQUEST FEE STRUCTURE SECTION */}
      <section className="section-pad bg-[#F7F4EE] border-y border-[#E4E0D6]">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="eyebrow text-[#C9A24B] block">Fee Information</span>
              <h2 className="font-display text-fluid-h2 text-[#14211B]">
                Request Fee Structure
              </h2>
              <p className="text-[#5B6B63] max-w-[58ch]">
                Fee schedules vary by campus and grade. Submit your details to receive the official campus fee structure, or review our 12 transparent fee rules on the Admissions page.
              </p>
              <Link
                to="/admission"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0F3D2E] hover:text-[#C8202F]"
              >
                Read Fee Rules &amp; Prospectus Details <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 rounded-[12px] bg-[#FFFFFF] p-7 border border-[#E4E0D6]">
              {feeSent ? (
                <div className="text-center py-4 space-y-2">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#0F3D2E]" />
                  <h3 className="font-display text-fluid-h3 text-[#14211B]">Request Received</h3>
                  <p className="text-sm text-[#5B6B63]">
                    Thank you, {feeForm.name}. The {feeForm.campus} office will share the fee structure for {feeForm.studentClass} on {feeForm.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFeeSent(false);
                      setFeeForm({ name: '', phone: '', campus: '', studentClass: '' });
                    }}
                    className="text-xs font-semibold text-[#C8202F] hover:underline cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFeeSent(true);
                  }}
                  className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    required
                    value={feeForm.name}
                    onChange={(e) => setFeeForm({ ...feeForm, name: e.target.value })}
                    placeholder="Parent Name *"
                    className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B]"
                  />
                  <input
                    type="tel"
                    required
                    pattern="[0-9+\-\s]{10,15}"
                    value={feeForm.phone}
                    onChange={(e) => setFeeForm({ ...feeForm, phone: e.target.value })}
                    placeholder="Mobile Number *"
                    className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B]"
                  />
                  <select
                    required
                    value={feeForm.campus}
                    onChange={(e) => setFeeForm({ ...feeForm, campus: e.target.value })}
                    className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3 py-2.5 text-sm text-[#14211B]"
                  >
                    <option value="">Select Campus *</option>
                    {BRANCHES.map((b) => (
                      <option key={b.slug} value={b.shortName}>
                        {b.shortName}
                      </option>
                    ))}
                  </select>
                  <select
                    required
                    value={feeForm.studentClass}
                    onChange={(e) => setFeeForm({ ...feeForm, studentClass: e.target.value })}
                    className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B]"
                  >
                    <option value="">Select Class *</option>
                    {['Nursery – Sr. KG', 'Grades I – V', 'Grades VI – VIII', 'Grades IX – XI'].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#C8202F] py-3 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
                    >
                      Request Fee Structure
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS (3 cards on desktop + Read more toggle) */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow text-[#C9A24B] block">Community Voices</span>
              <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                Words of Appreciation
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="text-[14px] font-semibold text-[#0F3D2E] underline underline-offset-8 decoration-[#C9A24B] decoration-2 hover:text-[#C8202F]"
            >
              Watch Video Stories →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonialCards.map((t, idx) => {
              const isExpanded = expandedTestimonial === idx;
              return (
                <div
                  key={t.name}
                  className="flex flex-col justify-between rounded-[12px] bg-[#F7F4EE] p-6 border border-[#E4E0D6]"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F3D2E] text-xs font-bold text-white">
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-[15px] text-[#14211B]">{t.name}</p>
                        <p className="text-xs text-[#5B6B63]">{t.meta}</p>
                      </div>
                    </div>
                    <p
                      className={`text-[15px] text-[#5B6B63] leading-[1.6] ${
                        isExpanded ? '' : 'line-clamp-3'
                      }`}
                    >
                      “{t.quote}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedTestimonial(isExpanded ? null : idx)}
                    className="mt-4 self-start text-xs font-semibold text-[#C8202F] hover:underline cursor-pointer"
                  >
                    {isExpanded ? 'Show less' : 'Read more'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. PHOTO GALLERY (Masonry + Filter Chips + Lightbox) & F. VIRTUAL CAMPUS WALK */}
      <section className="section-pad bg-[#F7F4EE] border-y border-[#E4E0D6]">
        <div className="container-site space-y-16">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <span className="eyebrow text-[#C8202F] block">Life at Tree House</span>
                <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                  Campus Photo Gallery
                </h2>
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
                        : 'bg-white text-[#14211B] border border-[#E4E0D6] hover:border-[#0F3D2E]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {filteredGallery.map((g, i) => (
                <button
                  key={g.title + i}
                  type="button"
                  onClick={() => setGalleryLightbox(g.image)}
                  className="group relative w-full break-inside-avoid overflow-hidden rounded-[12px] bg-[#E4E0D6] cursor-pointer block"
                >
                  <img
                    src={g.image}
                    alt={g.title}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0F3D2E]/45 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-6 w-6 text-white" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* F. Virtual Campus Walk */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center rounded-[12px] bg-[#FFFFFF] p-7 sm:p-10 border border-[#E4E0D6]">
            <div className="lg:col-span-5 space-y-3">
              <span className="eyebrow text-[#C9A24B] block">Virtual Campus Walk</span>
              <h3 className="font-display text-fluid-h2 text-[#14211B]">
                Discover the TreeHouse Experience
              </h3>
              <p className="text-[15px] text-[#5B6B63]">
                Take a guided video look inside our classrooms, science labs, sports grounds, and student celebrations.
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
                  className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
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

      {/* 11. NEWS CARDS (16:10 thumbnail, category tag, date, Read more) */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow text-[#C8202F] block">In the Press</span>
              <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                Recent News &amp; Media
              </h2>
            </div>
            <Link
              to="/news-articles"
              className="text-[14px] font-semibold text-[#0F3D2E] underline underline-offset-8 decoration-[#C9A24B] decoration-2 hover:text-[#C8202F]"
            >
              View All Articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS_DATA.mediaMentions.slice(0, 3).map((news) => (
              <a
                key={news.title}
                href={news.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-[12px] bg-[#F7F4EE] border border-[#E4E0D6] hover:shadow-md transition-shadow"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E4E0D6]">
                  <img
                    src={news.image}
                    alt={news.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#5B6B63] mb-2">
                      <span className="font-semibold text-[#C8202F]">{news.category}</span>
                      <span>{news.date}</span>
                    </div>
                    <h3 className="font-display text-fluid-h3 text-[#14211B] group-hover:text-[#C8202F] transition-colors">
                      {news.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5B6B63] line-clamp-2">{news.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[#0F3D2E] group-hover:text-[#C8202F]">
                    Read more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* G. FAQ ACCORDION (8 Questions + FAQPage JSON-LD) */}
      <section className="section-pad bg-[#F7F4EE] border-t border-[#E4E0D6]">
        <div className="container-site max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="eyebrow text-[#C9A24B] block">Common Questions</span>
            <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-[12px] bg-[#FFFFFF] border border-[#E4E0D6] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-[15px] sm:text-base text-[#14211B] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#C8202F] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-[15px] text-[#5B6B63] leading-relaxed border-t border-[#E4E0D6]/60 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. CLOSING CTA (Full-width dark green with 20% campus photo, 2 buttons & visible phone) */}
      <section className="relative overflow-hidden bg-[#0F3D2E] text-white py-16 lg:py-20">
        <img
          src={SITE_ASSETS.vasaiHero}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative container-site text-center max-w-3xl mx-auto space-y-4">
          <span className="eyebrow text-[#C9A24B] block">Admissions Open 2027–28</span>
          <h2 className="font-display text-fluid-h2 text-white">
            Begin Your Child’s Journey at Tree House High School
          </h2>
          <p className="text-base text-white/85 mx-auto max-w-[54ch]">
            Transparent, interaction-based admissions from Nursery to Grade XI across Mumbai, Pune, and Vadodara.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-7 py-3.5 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
            >
              Submit Admission Enquiry <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={`https://wa.me/${SITE_ASSETS.whatsappNumber}?text=Hello%20Tree%20House%20High%20School%2C%20I%20would%20like%20to%20enquire%20about%20admissions.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[14px] font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
          <p className="pt-2 text-sm text-white/85">
            Admissions Helpline:{' '}
            <a href="tel:+918291116885" className="font-semibold text-[#C9A24B] hover:underline">
              +91 82911 16885
            </a>
          </p>
        </div>
      </section>

      {/* Campus Selector Modal */}
      <AnimatePresence>
        {campusSelectorOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCampusSelectorOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F3D2E]/80 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[12px] bg-white p-6 shadow-2xl border border-[#E4E0D6]"
            >
              <div className="flex items-center justify-between border-b border-[#E4E0D6] pb-3 mb-4">
                <h3 className="font-display text-fluid-h3 text-[#14211B]">
                  Choose Your Nearest Campus
                </h3>
                <button
                  type="button"
                  onClick={() => setCampusSelectorOpen(false)}
                  aria-label="Close selector"
                  className="p-1 text-[#5B6B63] hover:text-[#14211B] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {BRANCHES.map((b) => (
                  <Link
                    key={b.slug}
                    to={`/branches/${b.slug}`}
                    onClick={() => setCampusSelectorOpen(false)}
                    className="flex items-center justify-between rounded-[8px] p-3 hover:bg-[#F7F4EE] border border-transparent hover:border-[#E4E0D6]"
                  >
                    <div>
                      <p className="font-semibold text-sm text-[#14211B]">{b.name}</p>
                      <p className="text-xs text-[#5B6B63]">
                        {b.board} • {b.region}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#C8202F]" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {videoModalUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoModalUrl(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F3D2E]/90 p-4 backdrop-blur-sm"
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

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {galleryLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGalleryLightbox(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F3D2E]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setGalleryLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={galleryLightbox}
              alt="Gallery preview"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-[12px] object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
