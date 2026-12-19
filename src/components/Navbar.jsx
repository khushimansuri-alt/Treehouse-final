import { useState, useEffect, useMemo } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  ArrowRight,
  Phone,
  MapPin,
} from 'lucide-react';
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
      {/* Dismissible Slim Top Bar */}
      {showAnnouncement && (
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
            {/* Logo ONLY */}
            <Link to="/" className="shrink-0 flex items-center py-1" aria-label="Tree House High School Home">
              <img
                src={SITE_ASSETS.logo}
                alt="Tree House High School"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? 'h-[48px]' : 'h-[54px]'
                }`}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary" className="hidden xl:flex items-center gap-0.5">
              {MAIN_NAV.map((item) =>
                item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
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
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[620px] z-50"
                        >
                          <div className="rounded-[12px] bg-[#FFFFFF] p-5 shadow-xl border border-[#E7EAE5]">
                            <div className="mb-3 flex items-center justify-between border-b border-[#E7EAE5] pb-2.5">
                              <span className="eyebrow text-[#EAB308]">
                                7 Campuses Grouped by City
                              </span>
                              <span className="text-xs text-[#59635F]">CBSE • ICSE • IGCSE • GSEB</span>
                            </div>
                            <div className="grid grid-cols-3 gap-5">
                              {CITIES_ORDER.map((city) => (
                                <div key={city}>
                                  <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#064E3B] mb-2">
                                    <MapPin className="h-3.5 w-3.5 text-[#C8202F]" />
                                    {city}
                                  </p>
                                  <div className="space-y-1.5">
                                    {BRANCHES.filter((b) => b.city === city).map((b) => (
                                      <Link
                                        key={b.slug}
                                        to={`/branches/${b.slug}`}
                                        className="block rounded-[8px] p-2 hover:bg-[#FAF8F2] transition-colors group"
                                      >
                                        <span className="block text-xs font-semibold text-[#172B2A] group-hover:text-[#C8202F]">
                                          {b.shortName}
                                        </span>
                                        <span className="block text-[11px] text-[#59635F]">
                                          {b.board}
                                        </span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ))}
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
              )}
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
              {MAIN_NAV.map((item, idx) => (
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
                            {item.children.map((sub) => (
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
                            ))}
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
