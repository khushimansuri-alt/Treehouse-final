import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Loader2,
  MapPin,
  Phone,
  Play,
  Send,
  ShieldCheck,
  Sprout,
  Star,
  User,
  Users,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { HERO_SLIDES, SITE_ASSETS } from '../data/siteData';
import { BRANCHES } from '../data/branchesData';
import { submitSchoolForm } from '../services/formService';
import MagneticButton from './MagneticButton';

const FEATURE_CARDS = [
  { icon: BookOpen, label: 'CBSE\nCurriculum' },
  { icon: Users, label: 'Experienced\nFaculty' },
  { icon: Sprout, label: 'Holistic\nDevelopment' },
  { icon: ShieldCheck, label: 'Safe &\nSecure Campus' },
];

const CLASS_OPTIONS = [
  'Nursery',
  'Jr. KG',
  'Sr. KG',
  'Grade I',
  'Grade II',
  'Grade III',
  'Grade IV',
  'Grade V',
  'Grade VI',
  'Grade VII',
  'Grade VIII',
  'Grade IX',
  'Grade X',
  'Grade XI',
  'Grade XII',
];

const SESSION_OPTIONS = ['2027–28', '2026–27'];

export default function HeroSection({ onOpenEnquiry }) {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const [form, setForm] = useState({
    childName: '',
    mobile: '',
    branch: '',
    studentClass: '',
    session: '2027–28',
    honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submittedCampus, setSubmittedCampus] = useState(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[slide];

  const goPrev = () => {
    setSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const validateForm = () => {
    const next = {};
    if (!form.childName.trim()) {
      next.childName = "Please enter student's full name.";
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits) || digits.length !== 10) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!form.branch) {
      next.branch = 'Please select a campus.';
    }
    if (!form.studentClass) {
      next.studentClass = 'Please select a class.';
    }
    if (!form.session) {
      next.session = 'Please select a session.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateForm()) return;

    setLoading(true);
    try {
      const res = await submitSchoolForm({
        formType: 'admission_enquiry',
        honeypot: form.honeypot,
        payload: {
          studentName: form.childName.trim(),
          phone: form.mobile.replace(/\D/g, ''),
          studentClass: form.studentClass,
          session: form.session,
          campus: form.branch,
        },
      });
      setSubmittedCampus(res.campus);
    } catch (err) {
      setSubmitError(err?.message || 'Unable to submit right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-label="TreeHouse High School Hero Slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#064E3B] text-white"
    >
      {/* Background Slide Image & Atmospheric Overlays */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            loading={currentSlide.id === 1 ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover object-[64%_22%] sm:object-[60%_25%] lg:object-[66%_center]"
          />
          {/* Deep navy/teal readability gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06342A]/95 via-[#064E3B]/75 to-[#064E3B]/20 lg:from-[#06342A]/92 lg:via-[#064E3B]/55 lg:to-transparent" />
          {/* Mobile bottom/top legibility scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#06342A]/70 via-transparent to-[#06342A]/85 lg:from-[#06342A]/40 lg:via-transparent lg:to-[#06342A]/55" />
        </motion.div>
      </AnimatePresence>

      {/* Desktop Left / Right Navigation Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-3 xl:left-5 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#06342A]/45 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:border-white/60 cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden md:flex absolute right-3 xl:right-5 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#06342A]/45 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:border-white/60 cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Main Container */}
      <div className="relative z-20 container-site pt-5 pb-20 sm:pt-6 sm:pb-24 lg:pt-7 lg:pb-28">
        {/* Top Header Area inside Hero */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 lg:pb-8">
          {/* Top-left TreeHouse High School Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 p-1 shadow-md ring-1 ring-white/30">
              <img
                src={SITE_ASSETS.emblem}
                alt="TreeHouse High School Emblem"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block text-[19px] font-bold tracking-tight text-white">
                TreeHouse
              </span>
              <span className="block text-[13px] font-medium tracking-wide text-white/85">
                High School
              </span>
            </div>
          </div>

          {/* Compact Glass-effect Information Bar */}
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11.5px] sm:text-xs font-medium text-white/95 backdrop-blur-md shadow-sm self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Award className="h-3.5 w-3.5 text-[#F5C024]" />
              CBSE Affiliated
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Users className="h-3.5 w-3.5 text-[#F5C024]" />
              Nursery to Grade XII
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Star className="h-3.5 w-3.5 text-[#F5C024] fill-[#F5C024]" />
              Academic Excellence
            </span>
          </div>
        </div>

        {/* Two-Column Hero Content + Center Visual Space + Right Fixed Enquiry Form */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6 items-center">
          {/* Left Side: Animated Slide Content */}
          <div className="lg:col-span-6 xl:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="space-y-4 sm:space-y-5"
              >
                {/* Eyebrow with golden accent line */}
                <div className="flex items-center gap-3">
                  <span className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white/90">
                    {currentSlide.eyebrow}
                  </span>
                  <span className="hidden sm:inline-block h-[1.5px] w-14 bg-gradient-to-r from-[#F5C024] to-transparent" />
                </div>

                {/* Main Serif Heading */}
                <h1 className="font-display text-[2.1rem] sm:text-[2.75rem] lg:text-[3.1rem] font-medium leading-[1.12] tracking-[-0.015em] text-white drop-shadow-sm">
                  {currentSlide.headlinePrefix}
                  <span className="relative inline-block text-[#F5C024]">
                    {currentSlide.headlineHighlight}
                    {/* Subtle golden underline curve */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 240 14"
                      fill="none"
                      className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#F5C024]/90"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 10.5C65 3.5 160 2 238 8.5"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h1>

                {/* Supporting Description */}
                <p className="max-w-[46ch] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-white/90 drop-shadow-sm">
                  {currentSlide.subtitle}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <MagneticButton>
                    <button
                      type="button"
                      onClick={onOpenEnquiry}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#D91E2A] px-6 py-3 text-[13.5px] font-semibold text-white shadow-lg shadow-[#D91E2A]/25 transition-all hover:bg-[#B81621] hover:-translate-y-0.5 cursor-pointer"
                    >
                      <GraduationCap className="h-4 w-4" />
                      Apply for Admission
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </MagneticButton>

                  <a
                    href="#campuses"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/55 bg-[#06342A]/40 px-5 py-3 text-[13.5px] font-semibold text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#064E3B]"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#064E3B]">
                      <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
                    </span>
                    Explore Campus Tour
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Four Compact Glass Feature Cards */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {FEATURE_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="group rounded-xl border border-white/20 bg-white/10 px-2.5 py-3 text-center backdrop-blur-md transition-all duration-200 hover:bg-white/18 hover:border-[#F5C024]/50 hover:-translate-y-0.5"
                >
                  <card.icon
                    className="mx-auto h-5 w-5 text-[#F5C024] transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <p className="mt-1.5 whitespace-pre-line text-[11.5px] font-medium leading-tight text-white/95">
                    {card.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Center Visual Spacer on Desktop (keeps students clearly visible without overlap) */}
          <div className="hidden lg:block lg:col-span-2 xl:col-span-3" aria-hidden="true" />

          {/* Right Side: Fixed Admission Enquiry Form Card */}
          <div className="lg:col-span-4 xl:col-span-4 w-full max-w-[420px] mx-auto lg:ml-auto lg:mr-0">
            <div className="relative overflow-hidden rounded-2xl bg-white p-6 sm:p-7 text-[#172B2A] shadow-[0_24px_60px_rgba(3,20,28,0.45)] border border-white/80">
              {/* Top-right decorative corner ribbon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -right-1 flex h-16 w-20 items-start justify-end overflow-hidden"
              >
                <div className="absolute -top-3 -right-6 h-14 w-24 rotate-12 rounded-bl-3xl bg-[#F5C024]" />
                <div className="relative z-10 flex h-12 w-16 items-center justify-center rounded-bl-2xl bg-[#D91E2A] shadow-sm">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
              </div>

              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#D91E2A]">
                Admissions 2027–28
              </span>
              <h2 className="mt-1 font-display text-[1.25rem] font-bold tracking-tight text-[#172B2A] pr-12">
                Quick Admission Enquiry
              </h2>
              <p className="mt-1 text-[12.5px] text-[#59635F]">
                Share your details and our team will get in touch with you.
              </p>

              {submittedCampus ? (
                <div className="mt-5 rounded-xl bg-[#FAF8F2] p-5 text-center border border-[#E7EAE5]">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#064E3B]" />
                  <h3 className="mt-2.5 text-[15px] font-bold text-[#172B2A]">
                    Enquiry Received
                  </h3>
                  <p className="mt-1 text-xs text-[#59635F] leading-relaxed">
                    Thank you! Our admissions team at{' '}
                    <strong className="text-[#172B2A]">{submittedCampus.shortName}</strong> will
                    contact you within 1 working day.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={`https://wa.me/${submittedCampus.whatsapp}?text=${encodeURIComponent(
                        `Hello ${submittedCampus.name}, I submitted an enquiry for ${form.childName} (${form.studentClass}, Session ${form.session}). Phone: ${form.mobile}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1EB856] transition-colors"
                    >
                      <FaWhatsapp className="h-4 w-4" />
                      WhatsApp Admissions
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedCampus(null);
                        setForm({
                          childName: '',
                          mobile: '',
                          branch: '',
                          studentClass: '',
                          session: '2027–28',
                          honeypot: '',
                        });
                      }}
                      className="text-xs font-semibold text-[#D91E2A] hover:underline py-1 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
                  {/* Anti-spam honeypot */}
                  <input
                    type="text"
                    name="honeypot"
                    value={form.honeypot}
                    onChange={handleFieldChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {/* Student's Full Name */}
                  <div>
                    <label htmlFor="hero-student-name" className="sr-only">
                      Student's Full Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#59635F]" />
                      <input
                        id="hero-student-name"
                        type="text"
                        name="childName"
                        value={form.childName}
                        onChange={handleFieldChange}
                        placeholder="Student's Full Name *"
                        className="w-full rounded-xl border border-[#E7EAE5] bg-[#F5F6F8] py-2.5 pl-10 pr-3.5 text-[13.5px] text-[#172B2A] placeholder:text-[#6B7280] focus:bg-white focus:border-[#064E3B] focus:outline-none transition-colors"
                      />
                    </div>
                    {errors.childName && (
                      <p className="mt-1 text-[11.5px] font-medium text-[#D91E2A]">
                        {errors.childName}
                      </p>
                    )}
                  </div>

                  {/* 10-digit Mobile Number */}
                  <div>
                    <label htmlFor="hero-mobile" className="sr-only">
                      10-digit Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#59635F]" />
                      <input
                        id="hero-mobile"
                        type="tel"
                        name="mobile"
                        inputMode="numeric"
                        maxLength={10}
                        value={form.mobile}
                        onChange={handleFieldChange}
                        placeholder="10-digit Mobile Number *"
                        className="w-full rounded-xl border border-[#E7EAE5] bg-[#F5F6F8] py-2.5 pl-10 pr-3.5 text-[13.5px] text-[#172B2A] placeholder:text-[#6B7280] focus:bg-white focus:border-[#064E3B] focus:outline-none transition-colors"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="mt-1 text-[11.5px] font-medium text-[#D91E2A]">
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  {/* Campus Dropdown */}
                  <div>
                    <label htmlFor="hero-campus" className="sr-only">
                      Campus
                    </label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5B6B63]" />
                      <select
                        id="hero-campus"
                        name="branch"
                        value={form.branch}
                        onChange={handleFieldChange}
                        className="w-full appearance-none rounded-xl border border-[#E7EAE5] bg-[#F5F6F8] py-2.5 pl-10 pr-8 text-[13.5px] text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="">Select Campus *</option>
                        {BRANCHES.map((b) => (
                          <option key={b.slug} value={b.shortName}>
                            {b.shortName} ({b.city})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#5B6B63]" />
                    </div>
                    {errors.branch && (
                      <p className="mt-1 text-[11.5px] font-medium text-[#D91E2A]">
                        {errors.branch}
                      </p>
                    )}
                  </div>

                  {/* Class & Session Dropdowns */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label htmlFor="hero-class" className="sr-only">
                        Class
                      </label>
                      <div className="relative">
                        <GraduationCap className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#59635F]" />
                        <select
                          id="hero-class"
                          name="studentClass"
                          value={form.studentClass}
                          onChange={handleFieldChange}
                          className="w-full appearance-none rounded-xl border border-[#E7EAE5] bg-[#F5F6F8] py-2.5 pl-8 pr-6 text-[12.5px] sm:text-[13px] text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="">Class *</option>
                          {CLASS_OPTIONS.map((cls) => (
                            <option key={cls} value={cls}>
                              {cls}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#59635F]" />
                      </div>
                      {errors.studentClass && (
                        <p className="mt-1 text-[11px] font-medium text-[#D91E2A]">
                          {errors.studentClass}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="hero-session" className="sr-only">
                        Session
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#59635F]" />
                        <select
                          id="hero-session"
                          name="session"
                          value={form.session}
                          onChange={handleFieldChange}
                          className="w-full appearance-none rounded-xl border border-[#E7EAE5] bg-[#F5F6F8] py-2.5 pl-8 pr-6 text-[12.5px] sm:text-[13px] text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none transition-colors cursor-pointer"
                        >
                          {SESSION_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#59635F]" />
                      </div>
                      {errors.session && (
                        <p className="mt-1 text-[11px] font-medium text-[#D91E2A]">
                          {errors.session}
                        </p>
                      )}
                    </div>
                  </div>

                  {submitError && (
                    <p className="rounded-lg bg-[#D91E2A]/10 px-3 py-2 text-[12px] font-medium text-[#D91E2A]">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-1 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#D91E2A] py-2.5 px-5 text-[13.5px] font-semibold text-white shadow-md shadow-[#D91E2A]/25 transition-all hover:bg-[#B81621] disabled:opacity-65 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        Enquire for Admission
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Arrow Controls + Centered Pagination Indicators */}
        <div className="mt-6 flex items-center justify-center gap-3 relative z-30">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm hover:bg-white/25 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={slide === idx}
                aria-label={`Go to slide ${idx + 1}: ${s.badge}`}
                onClick={() => setSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  slide === idx
                    ? 'w-7 bg-[#F5C024] shadow-sm'
                    : 'w-2.5 bg-white/55 hover:bg-white/85'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm hover:bg-white/25 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Smooth Curved Wave Design at the Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-[54px] sm:h-[76px] lg:h-[96px]"
          preserveAspectRatio="none"
        >
          {/* Golden yellow curved ribbon */}
          <path
            d="M0 36C280 92 640 105 940 72C1180 45 1330 10 1440 2V110H0V36Z"
            fill="#F5B81D"
          />
          {/* Smooth cream/white wave matching Section 2 (#FAF8F2) */}
          <path
            d="M0 54C300 106 660 110 980 76C1210 52 1350 26 1440 18V110H0V54Z"
            fill="#FAF8F2"
          />
        </svg>
      </div>
    </section>
  );
}
