import { useState, useEffect, useMemo } from 'react';
import { Link, NavLink, useLocation, useMatch, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Building2,
} from 'lucide-react';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa6';
import { SITE_ASSETS } from '../data/siteData';
import { BRANCHES } from '../data/branchesData';
import SocialLinks from './SocialLinks';

const CITIES_ORDER = ['Mumbai', 'Pune', 'Vadodara'];

const MAIN_NAV = [
  { label: 'Home', path: '/' },
  {
    label: 'About',
    children: [
      { label: 'Introduction', path: '/introduction', description: 'Mira Education Trust & our legacy since 1993' },
      { label: 'Our Aim', path: '/our-aim', description: 'Vision, mission & integral education philosophy' },
    ],
  },
  {
    label: 'Branches',
    children: BRANCHES.map((b) => ({
      label: b.shortName,
      path: `/branches/${b.slug}`,
      board: b.board,
    })),
  },
  { label: 'Admission', path: '/admission' },
  {
    label: 'Curriculum',
    children: [
      { label: 'Curriculum – ICSE', path: '/curriculum/icse', description: 'CISCE Grade 10 spiral framework' },
      { label: 'Curriculum – IGCSE', path: '/curriculum/igcse', description: 'Cambridge International Pathway' },
      { label: 'Curriculum – CBSE', path: '/curriculum/cbse', description: 'Multidimensional child-centric approach' },
    ],
  },
  { label: 'News', path: '/news-articles' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact', path: '/contact-us' },
];

export default function Navbar({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !sessionStorage.getItem('ths_bar_dismissed');
  });

  const location = useLocation();
  const navigate = useNavigate();
  const branchMatch = useMatch('/branches/:slug/*');
  const activeBranch = branchMatch
    ? BRANCHES.find((b) => b.slug === branchMatch.params.slug) || null
    : null;

  const branchNavLinks = activeBranch
    ? [
        { label: 'About', path: `/branches/${activeBranch.slug}` },
        { label: 'Principal', path: `/branches/${activeBranch.slug}/principal` },
        { label: 'Activities', path: `/branches/${activeBranch.slug}/activities` },
        { label: 'Facilities', path: `/branches/${activeBranch.slug}/facilities` },
        { label: 'Gallery', path: `/branches/${activeBranch.slug}/gallery` },
        ...(activeBranch.videos?.length > 0
          ? [{ label: 'Videos', path: `/branches/${activeBranch.slug}/videos` }]
          : []),
        { label: 'Contact', path: `/branches/${activeBranch.slug}/contact` },
      ]
    : [];

  const [prevPath, setPrevPath] = useState(location.pathname);
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    setMobileOpen(false);
    setActiveDropdown(null);
    setSearchOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const dismissBar = () => {
    sessionStorage.setItem('ths_bar_dismissed', '1');
    setShowAnnouncement(false);
  };

  const searchIndex = useMemo(() => {
    const staticPages = [
      { title: 'Home', subtitle: 'Main campus overview, awards & announcements', path: '/' },
      { title: 'Introduction', subtitle: 'Mira Education Trust legacy since 1993', path: '/introduction' },
      { title: 'Our Aim', subtitle: 'Vision, mission & integral education', path: '/our-aim' },
      { title: 'Admission & Fee Rules', subtitle: 'Enquiry form, process & INR 300 prospectus', path: '/admission' },
      { title: 'Curriculum – ICSE', subtitle: 'CISCE Grade 10 spiral framework', path: '/curriculum/icse' },
      { title: 'Curriculum – IGCSE', subtitle: 'Cambridge International Pathway', path: '/curriculum/igcse' },
      { title: 'Curriculum – CBSE', subtitle: 'Central Board of Secondary Education', path: '/curriculum/cbse' },
      { title: 'News Articles & Press', subtitle: 'Newspaper clippings & media mentions', path: '/news-articles' },
      { title: 'Testimonials', subtitle: 'Videos, Instagram reel & parent appreciation', path: '/testimonials' },
      { title: 'Contact Us', subtitle: 'Enquiry form & all 7 campus directories', path: '/contact-us' },
    ];
    const branchPages = BRANCHES.map((b) => ({
      title: b.name,
      subtitle: `${b.board} • ${b.region}`,
      path: `/branches/${b.slug}`,
    }));
    return [...staticPages, ...branchPages];
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 6);
    return searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [searchQuery, searchIndex]);

  return (
    <>
      {/* Top Bar: Branch-specific or Main Site Announcement */}
      {activeBranch ? (
        <div className="bg-[#064E3B] text-white min-h-9 py-1.5 flex items-center text-[11.5px] sm:text-xs border-b border-white/10">
          <div className="container-site flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                to="/"
                className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#EAB308] hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="h-3 w-3" />
                Main Site
              </Link>
              <span className="font-semibold tracking-wide text-white truncate">
                {activeBranch.name} • {activeBranch.affiliationNo}
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              {activeBranch.phones?.[0] && (
                <a
                  href={`tel:${activeBranch.phones[0].replace(/[^0-9+]/g, '')}`}
                  className="hidden sm:inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Phone className="h-3 w-3 text-[#EAB308]" />
                  <span>{activeBranch.phones[0]}</span>
                </a>
              )}
              <a
                href={`mailto:${activeBranch.email}`}
                className="hidden md:inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
              >
                <Mail className="h-3 w-3 text-[#EAB308]" />
                <span>{activeBranch.email}</span>
              </a>
              <div className="flex items-center gap-1.5">
                {activeBranch.facebookUrl && (
                  <a
                    href={activeBranch.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${activeBranch.shortName} Facebook`}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white/12 text-white hover:bg-[#1877F2] transition-colors"
                  >
                    <FaFacebookF className="h-3 w-3" />
                  </a>
                )}
                {activeBranch.phones?.[0] && (() => {
                  const waPhone =
                    activeBranch.phones
                      .map((p) => p.replace(/\D/g, '').slice(-10))
                      .find((d) => /^[6-9]\d{9}$/.test(d)) ||
                    activeBranch.phones[0].replace(/\D/g, '').slice(-10);
                  return (
                    <a
                      href={`https://wa.me/91${waPhone}?text=${encodeURIComponent(
                        `Hello ${activeBranch.name}, I would like to enquire about admissions.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${activeBranch.shortName} WhatsApp`}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white/12 text-white hover:bg-[#25D366] transition-colors"
                    >
                      <FaWhatsapp className="h-3 w-3" />
                    </a>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      ) : (
        showAnnouncement && (
          <div className="bg-[#064E3B] text-white h-9 flex items-center text-[11px] sm:text-xs border-b border-white/10">
            <div className="container-site flex items-center justify-between gap-2">
              <span className="font-medium tracking-wide text-white/95 whitespace-nowrap">
                Admissions Open 2027–28
              </span>
              <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                <a
                  href="tel:+918291116885"
                  className="hidden sm:inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Phone className="h-3 w-3 text-[#EAB308]" />
                  <span>+91 82911 16885</span>
                </a>
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-1 font-semibold text-[#EAB308] hover:text-white transition-colors whitespace-nowrap"
                >
                  Enquire for Admission <ArrowRight className="h-3 w-3" />
                </Link>
                <button
                  type="button"
                  onClick={dismissBar}
                  aria-label="Dismiss announcement"
                  className="text-white/60 hover:text-white cursor-pointer p-0.5"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )
      )}

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 bg-[#FFFFFF] transition-all duration-300 border-b border-[#E7EAE5] ${
          scrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="container-site">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-300 ${
              scrolled ? 'h-[66px]' : 'h-[74px]'
            }`}
          >
            {/* Logo + Active Branch Badge */}
            <div className="shrink-0 flex items-center gap-3 py-1">
              <Link to="/" className="flex items-center" aria-label="Tree House High School Home">
                <img
                  src={SITE_ASSETS.logo}
                  alt="Tree House High School"
                  className={`w-auto object-contain transition-all duration-300 ${
                    scrolled ? 'h-[48px]' : 'h-[54px]'
                  }`}
                />
              </Link>
              {activeBranch && (
                <div className="hidden sm:flex flex-col border-l border-[#E7EAE5] pl-3">
                  <span className="text-xs font-bold text-[#064E3B] leading-tight">
                    {activeBranch.shortName}
                  </span>
                  <span className="text-[11px] font-medium text-[#59635F] leading-tight">
                    {activeBranch.city} Campus
                  </span>
                </div>
              )}
            </div>

            {/* Desktop Navigation */}
            <nav aria-label="Primary" className="hidden xl:flex items-center gap-0.5">
              {activeBranch ? (
                <>
                  {branchNavLinks.map((bLink) => (
                    <NavLink
                      key={bLink.path}
                      to={bLink.path}
                      end={bLink.path === `/branches/${activeBranch.slug}`}
                      className={({ isActive }) =>
                        `whitespace-nowrap px-3 py-2 text-sm font-semibold transition-colors ${
                          isActive
                            ? 'text-[#C8202F] underline underline-offset-8 decoration-2'
                            : 'text-[#172B2A] hover:text-[#C8202F]'
                        }`
                      }
                    >
                      {bLink.label}
                    </NavLink>
                  ))}
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveDropdown('Branches')}
                    onMouseLeave={() => setActiveDropdown(null)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setActiveDropdown(null);
                      }
                    }}
                  >
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={activeDropdown === 'Branches'}
                      onClick={() =>
                        setActiveDropdown(activeDropdown === 'Branches' ? null : 'Branches')
                      }
                      className="inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 text-sm font-semibold text-[#064E3B] hover:text-[#C8202F] transition-colors cursor-pointer"
                    >
                      Switch Campus
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          activeDropdown === 'Branches' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === 'Branches' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.99 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.99 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="absolute right-0 top-full pt-2.5 w-[760px] max-w-[92vw] z-50"
                        >
                          <div className="rounded-[18px] bg-[#FFFFFF] p-6 shadow-[0_24px_60px_rgba(6,78,59,0.16)] border border-[#E7EAE5]">
                            <div className="mb-4 flex items-center justify-between border-b border-[#E7EAE5] pb-3">
                              <h4 className="font-display text-[1.05rem] font-bold text-[#172B2A]">
                                Switch TreeHouse Campus
                              </h4>
                              <Link
                                to="/"
                                onClick={() => setActiveDropdown(null)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C8202F] hover:text-[#064E3B]"
                              >
                                <ArrowLeft className="h-3.5 w-3.5" /> Back to Main Site
                              </Link>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                              {CITIES_ORDER.map((city) => (
                                <div key={city}>
                                  <p className="mb-2 flex items-center gap-1.5 border-b border-[#E7EAE5] pb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#064E3B]">
                                    <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
                                    {city}
                                  </p>
                                  <div className="space-y-1">
                                    {BRANCHES.filter((b) => b.city === city).map((b) => (
                                      <Link
                                        key={b.slug}
                                        to={`/branches/${b.slug}`}
                                        onClick={() => setActiveDropdown(null)}
                                        className={`group flex items-center justify-between gap-2 rounded-[10px] border px-2.5 py-2 transition-all ${
                                          b.slug === activeBranch.slug
                                            ? 'bg-[#064E3B]/8 border-[#064E3B]/30'
                                            : 'border-transparent hover:bg-[#064E3B]/6 hover:border-[#064E3B]/20'
                                        }`}
                                      >
                                        <div className="min-w-0">
                                          <span className="block truncate text-[12.5px] font-semibold text-[#172B2A]">
                                            {b.shortName}
                                          </span>
                                          <span className="block truncate text-[10.5px] text-[#59635F]">
                                            {b.board}
                                          </span>
                                        </div>
                                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#59635F]/50 group-hover:text-[#064E3B]" />
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                MAIN_NAV.map((item) =>
                item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setActiveDropdown(null);
                      }
                    }}
                  >
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={activeDropdown === item.label}
                      onClick={() =>
                        setActiveDropdown(activeDropdown === item.label ? null : item.label)
                      }
                      className={`inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                        activeDropdown === item.label
                          ? 'text-[#C8202F]'
                          : 'text-[#172B2A] hover:text-[#C8202F]'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {activeDropdown === item.label && item.label === 'Branches' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.99 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.99 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[880px] max-w-[94vw] z-50"
                        >
                          <div className="grid grid-cols-12 overflow-hidden rounded-[18px] bg-[#FFFFFF] shadow-[0_24px_60px_rgba(6,78,59,0.16)] border border-[#E7EAE5]">
                            {/* Left Campus Image Panel with Green & Gold Accent */}
                            <div className="col-span-4 relative flex flex-col justify-between overflow-hidden bg-[#064E3B] p-6 text-white">
                              <img
                                src="/assets/campuses/karvenagar-icse.jpg"
                                alt="TreeHouse High School Campus"
                                className="absolute inset-0 h-full w-full object-cover opacity-35"
                              />
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-[#064E3B] via-[#0B3D35]/75 to-[#064E3B]/65"
                              />
                              <div
                                aria-hidden="true"
                                className="absolute top-0 left-0 right-0 h-1 bg-[#EAB308]"
                              />

                              <div className="relative z-10">
                                <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#EAB308]">
                                  Mira Education Trust
                                </span>
                                <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-white">
                                  Our School Campuses
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-white/80">
                                  Co-educational day scholar campuses across Mumbai, Pune, and Vadodara.
                                </p>
                              </div>

                              <div className="relative z-10 pt-4 border-t border-white/15">
                                <p className="text-[11px] font-medium text-[#EAB308]">
                                  Integral Education • Est. 1993
                                </p>
                              </div>
                            </div>

                            {/* Right 3-Column City Directory */}
                            <div className="col-span-8 p-6">
                              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E7EAE5] pb-3.5">
                                <h4 className="font-display text-[1.05rem] font-bold text-[#172B2A]">
                                  7 Campuses Grouped by City
                                </h4>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {['CBSE', 'ICSE', 'IGCSE', 'GSEB'].map((board) => (
                                    <span
                                      key={board}
                                      className="rounded-full bg-[#FAF8F2] border border-[#E7EAE5] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#064E3B]"
                                    >
                                      {board}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="grid grid-cols-3 gap-4">
                                {CITIES_ORDER.map((city) => (
                                  <div key={city}>
                                    <p className="mb-2.5 flex items-center gap-1.5 border-b border-[#E7EAE5] pb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#064E3B]">
                                      <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
                                      {city}
                                    </p>
                                    <div className="space-y-1">
                                      {BRANCHES.filter((b) => b.city === city).map((b) => (
                                        <Link
                                          key={b.slug}
                                          to={`/branches/${b.slug}`}
                                          onClick={() => setActiveDropdown(null)}
                                          className="group flex items-center justify-between gap-2 rounded-[10px] border border-transparent px-2.5 py-2 transition-all hover:bg-[#064E3B]/6 hover:border-[#064E3B]/20"
                                        >
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#064E3B]/8 text-[#064E3B] transition-colors group-hover:bg-[#064E3B] group-hover:text-white">
                                              <Building2 className="h-3.5 w-3.5" />
                                            </span>
                                            <div className="min-w-0">
                                              <span className="block truncate text-[12.5px] font-semibold text-[#172B2A] group-hover:text-[#064E3B]">
                                                {b.shortName}
                                              </span>
                                              <span className="block truncate text-[10.5px] text-[#59635F]">
                                                {b.board}
                                              </span>
                                            </div>
                                          </div>
                                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#59635F]/45 transition-all group-hover:translate-x-0.5 group-hover:text-[#064E3B]" />
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeDropdown === item.label && item.label !== 'Branches' && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full pt-2 w-72 z-50"
                        >
                          <div className="rounded-[12px] bg-[#FFFFFF] p-2 shadow-xl border border-[#E7EAE5]">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.path}
                                to={sub.path}
                                className="block rounded-[8px] px-3.5 py-2.5 text-sm transition-colors hover:bg-[#FAF8F2] group"
                              >
                                <span className="block font-semibold text-[#172B2A] group-hover:text-[#C8202F]">
                                  {sub.label}
                                </span>
                                {sub.description && (
                                  <span className="block text-xs text-[#59635F] mt-0.5">
                                    {sub.description}
                                  </span>
                                )}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `whitespace-nowrap px-3 py-2 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'text-[#C8202F] underline underline-offset-8 decoration-2'
                          : 'text-[#172B2A] hover:text-[#C8202F]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search website"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7EAE5] text-[#172B2A] hover:bg-[#FAF8F2] transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenEnquiry}
                className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-[#C8202F] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer"
              >
                Enquire Now
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle navigation menu"
                className="xl:hidden flex h-10 w-10 items-center justify-center rounded-full border border-[#E7EAE5] text-[#172B2A] hover:bg-[#FAF8F2] cursor-pointer"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 xl:hidden bg-[#064E3B] text-white overflow-y-auto"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <img
                src={SITE_ASSETS.logo}
                alt="Tree House High School"
                className="h-11 w-auto brightness-0 invert"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-6 space-y-2">
              {activeBranch && (
                <div className="mb-4 pb-4 border-b border-white/15 space-y-3">
                  <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-[#EAB308]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Main Website
                  </Link>
                  <div>
                    <p className="font-display text-lg font-bold text-white">{activeBranch.name}</p>
                    <p className="text-xs text-white/75">{activeBranch.affiliationNo}</p>
                  </div>
                  <div className="space-y-1 pt-1">
                    {branchNavLinks.map((bLink) => (
                      <NavLink
                        key={bLink.path}
                        to={bLink.path}
                        end={bLink.path === `/branches/${activeBranch.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `block py-2.5 text-base font-display ${
                            isActive ? 'text-[#EAB308]' : 'text-white/90'
                          }`
                        }
                      >
                        {bLink.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}

              {(activeBranch ? MAIN_NAV.filter((i) => i.label === 'Branches') : MAIN_NAV).map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  {item.children ? (
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAccordion(mobileAccordion === item.label ? null : item.label)
                        }
                        className="flex w-full items-center justify-between py-3 text-lg font-display text-white cursor-pointer"
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileAccordion === item.label ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileAccordion === item.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 pb-3 space-y-1.5 border-l border-white/15"
                          >
                            {item.label === 'Branches' ? (
                              <div className="space-y-3.5 pt-1">
                                {CITIES_ORDER.map((city) => (
                                  <div key={city} className="space-y-1">
                                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAB308]">
                                      <MapPin className="h-3 w-3" />
                                      {city}
                                    </p>
                                    {BRANCHES.filter((b) => b.city === city).map((b) => (
                                      <Link
                                        key={b.slug}
                                        to={`/branches/${b.slug}`}
                                        className="flex items-center justify-between py-1.5 text-sm text-white/90 hover:text-[#EAB308]"
                                      >
                                        <span className="inline-flex items-center gap-2">
                                          <Building2 className="h-3.5 w-3.5 text-white/60" />
                                          {b.shortName}
                                        </span>
                                        <span className="text-[10px] font-semibold bg-white/10 px-2 py-0.5 rounded-full">
                                          {b.board}
                                        </span>
                                      </Link>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              item.children.map((sub) => (
                                <Link
                                  key={sub.path}
                                  to={sub.path}
                                  className="flex items-center justify-between py-1.5 text-sm text-white/85 hover:text-[#EAB308]"
                                >
                                  <span>{sub.label}</span>
                                  {sub.board && (
                                    <span className="text-[10px] font-semibold bg-white/10 px-2 py-0.5 rounded-full">
                                      {sub.board}
                                    </span>
                                  )}
                                </Link>
                              ))
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `block py-3 text-lg font-display ${
                          isActive ? 'text-[#EAB308]' : 'text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </motion.div>
              ))}

              <div className="pt-5 space-y-5 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnquiry();
                  }}
                  className="flex w-full items-center justify-center rounded-full bg-[#C8202F] px-6 py-3.5 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] cursor-pointer"
                >
                  Enquire Now
                </button>
                <SocialLinks variant="dark" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instant Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center bg-[#064E3B]/70 p-4 pt-20 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-[12px] bg-[#FFFFFF] shadow-2xl border border-[#E7EAE5]"
            >
              <div className="flex items-center gap-3 border-b border-[#E7EAE5] px-4 py-3.5">
                <Search className="h-5 w-5 text-[#59635F]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search branches, curricula (CBSE, ICSE, IGCSE), admissions..."
                  className="w-full bg-transparent text-sm text-[#172B2A] placeholder-[#59635F] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-lg p-1 text-[#59635F] hover:bg-[#FAF8F2] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {searchResults.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#59635F]">
                    No matching pages found for “{searchQuery}”.
                  </p>
                ) : (
                  searchResults.map((item) => (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => {
                        navigate(item.path);
                        setSearchOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-[8px] px-3.5 py-2.5 text-left hover:bg-[#FAF8F2] transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#172B2A]">{item.title}</p>
                        <p className="text-xs text-[#59635F]">{item.subtitle}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#C8202F]" />
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
