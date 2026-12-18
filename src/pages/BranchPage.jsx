import { useState, useEffect } from 'react';
import { Link, useParams, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronRight,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MonitorPlay,
  Phone,
  ShieldCheck,
  Trophy,
  UserCheck,
  Video,
  X,
  ZoomIn,
} from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { BRANCHES, COMMON_CLUBS } from '../data/branchesData';
import { useDocumentMeta } from '../utils/useDocumentMeta';

const FACILITY_ITEMS = [
  { icon: Building2, title: 'Spacious Classrooms', desc: 'Well-ventilated, sunlit classrooms designed for collaborative learning.' },
  { icon: MonitorPlay, title: 'Audio-Visual & Smart Rooms', desc: 'Interactive digital teaching aids for conceptual clarity.' },
  { icon: ShieldCheck, title: '24×7 CCTV & Fire Safety', desc: 'Monitored entry points, fire safety compliance, and trained staff.' },
  { icon: Trophy, title: 'Sports & Open Grounds', desc: 'Dedicated outdoor play areas for athletics, skating, and team sports.' },
];

export default function BranchPage() {
  const { slug, section = 'about' } = useParams();
  const navigate = useNavigate();
  const [lightbox, setLightbox] = useState(null);
  const [showFullPrincipal, setShowFullPrincipal] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const branch = BRANCHES.find((b) => b.slug === slug);

  useDocumentMeta({
    title: branch ? `${branch.board} School in ${branch.city} | ${branch.name}` : 'Branch | Tree House High School',
    description: branch ? branch.description : '',
    jsonLd: branch
      ? {
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: branch.name,
          address: { '@type': 'PostalAddress', streetAddress: branch.address, addressLocality: branch.city, addressCountry: 'IN' },
          telephone: branch.phones[0],
          email: branch.email,
        }
      : null,
    jsonLdId: 'branch-jsonld',
  });

  if (!branch) {
    return <Navigate to="/branches/virar" replace />;
  }

  const tabs = [
    { id: 'about', label: 'About' },
    { id: 'principal', label: 'Principal' },
    { id: 'activities', label: 'Activities' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'gallery', label: 'Gallery' },
    ...(branch.videos.length > 0 ? [{ id: 'videos', label: 'Videos' }] : []),
    { id: 'contact', label: 'Contact' },
  ];

  const activeTab = tabs.some((t) => t.id === section) ? section : 'about';

  const handleTabChange = (tabId) => {
    navigate(tabId === 'about' ? `/branches/${branch.slug}` : `/branches/${branch.slug}/${tabId}`);
  };

  return (
    <div>
      {/* 1. BRANCH HERO (Campus photo clearly visible, overlay max 45%) */}
      <section className="relative overflow-hidden bg-[#0F3D2E] text-white py-16 md:py-24">
        <img
          src={branch.cardImage}
          alt={branch.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F3D2E]/85 via-[#0F3D2E]/45 to-[#0F3D2E]/25"
        />

        <div className="relative container-site">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-white/80">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/50" />
            <span>Branches</span>
            <ChevronRight className="h-3.5 w-3.5 text-white/50" />
            <span className="text-[#C9A24B] font-semibold">{branch.shortName}</span>
          </nav>

          <span className="inline-block rounded-full bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F3D2E]">
            {branch.board}
          </span>

          <h1 className="mt-4 font-display text-fluid-hero text-white max-w-3xl">
            {branch.name}
          </h1>
          <p className="mt-3 max-w-[56ch] text-base sm:text-lg text-white/90">
            {branch.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/admission"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#A81A27] transition-colors"
            >
              <GraduationCap className="h-4 w-4" />
              Apply for Admission
            </Link>
            <button
              type="button"
              onClick={() => handleTabChange('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-[#0F3D2E]/50 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm hover:bg-white hover:text-[#0F3D2E] transition-colors cursor-pointer"
            >
              Book a Visit <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. QUICK-FACTS STRIP */}
      <section className="bg-[#F7F4EE] border-b border-[#E4E0D6]">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#E4E0D6]">
            {[
              { label: 'Board', value: branch.board },
              { label: 'Affiliation', value: branch.affiliationNo },
              { label: 'Classes', value: 'Nursery – XI' },
              { label: 'Location', value: branch.city },
              { label: 'Phone', value: branch.phones[0] },
            ].map((fact) => (
              <div key={fact.label} className="py-4 md:px-5 first:pl-0">
                <p className="eyebrow text-[#5B6B63]">{fact.label}</p>
                <p className="mt-0.5 text-sm font-semibold text-[#14211B]">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STICKY UNDERLINE TAB BAR */}
      <div className="sticky top-[68px] z-30 bg-[#FFFFFF] border-b border-[#E4E0D6]">
        <div className="container-site">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`shrink-0 py-4 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#C8202F] text-[#C8202F]'
                      : 'border-transparent text-[#5B6B63] hover:text-[#14211B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            {branch.disclosures.length > 0 && (
              <a
                href={branch.disclosures[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto shrink-0 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F3D2E] hover:text-[#C8202F] py-3"
              >
                <FileText className="h-3.5 w-3.5" />
                Mandatory Disclosure
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 4. TAB CONTENT */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-site">
          <AnimatePresence mode="wait">
            {/* ABOUT TAB */}
            {activeTab === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-16"
              >
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <span className="eyebrow text-[#C9A24B] block">{branch.affiliationNo}</span>
                    <h2 className="font-display text-fluid-h2 text-[#14211B]">
                      About {branch.shortName}
                    </h2>
                    {branch.aboutParagraphs.map((p, i) => (
                      <p key={i} className="text-[#5B6B63] max-w-[62ch]">
                        {p}
                      </p>
                    ))}
                  </div>
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-[12px] aspect-[4/3] bg-[#F7F4EE]">
                      <img
                        src={branch.aboutImage || branch.cardImage}
                        alt={branch.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Principal's Message Excerpt Card (Clean, no overlapping icon/quote) */}
                <div className="rounded-[12px] bg-[#F7F4EE] p-8 sm:p-10 border border-[#E4E0D6]">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0F3D2E] text-white">
                      <UserCheck className="h-7 w-7" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <span className="eyebrow text-[#C8202F] block">Principal’s Desk</span>
                      <h3 className="font-display text-2xl text-[#14211B]">
                        Principal, {branch.name}
                      </h3>
                      <p className="text-sm text-[#5B6B63] max-w-[62ch] line-clamp-3">
                        {branch.principalMessage[0]}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleTabChange('principal')}
                        className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold uppercase tracking-wider text-[#C8202F] hover:text-[#0F3D2E] cursor-pointer"
                      >
                        Read full message <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {branch.disclosures.length > 0 && (
                  <div>
                    <h3 className="font-display text-2xl text-[#14211B] mb-5">
                      Mandatory Public Disclosure Documents
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {branch.disclosures.map((doc) => (
                        <a
                          key={doc.label}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-3 rounded-[12px] bg-[#F7F4EE] px-4 py-3.5 text-sm font-semibold text-[#14211B] border border-[#E4E0D6] hover:border-[#0F3D2E] transition-colors"
                        >
                          <span className="truncate">{doc.label}</span>
                          <ExternalLink className="h-4 w-4 shrink-0 text-[#C8202F]" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* PRINCIPAL TAB */}
            {activeTab === 'principal' && (
              <motion.div
                key="principal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="max-w-3xl"
              >
                <div className="rounded-[12px] bg-[#F7F4EE] p-8 sm:p-12 border border-[#E4E0D6] space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0F3D2E] text-white">
                      <UserCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="eyebrow text-[#C8202F] block">Message from the Principal</span>
                      <h2 className="font-display text-2xl sm:text-3xl text-[#14211B]">
                        {branch.name}
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-4 text-[#14211B] max-w-[62ch]">
                    {(showFullPrincipal ? branch.principalMessage : branch.principalMessage.slice(0, 2)).map(
                      (para, i) => (
                        <p key={i}>{para}</p>
                      )
                    )}
                  </div>

                  {branch.principalMessage.length > 2 && (
                    <button
                      type="button"
                      onClick={() => setShowFullPrincipal(!showFullPrincipal)}
                      className="text-xs font-bold uppercase tracking-wider text-[#C8202F] hover:underline cursor-pointer"
                    >
                      {showFullPrincipal ? 'Show Less' : 'Read Full Message'}
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* ACTIVITIES TAB */}
            {activeTab === 'activities' && (
              <motion.div
                key="activities"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-10"
              >
                <div>
                  <span className="eyebrow text-[#C9A24B] block">Co-Curricular Life</span>
                  <h2 className="mt-2 font-display text-fluid-h2 text-[#14211B]">
                    20+ Biweekly Activity Clubs
                  </h2>
                  <p className="mt-3 text-[#5B6B63] max-w-[62ch]">
                    Students participate in biweekly Activity Clubs, House competitions, Open House sessions, Annual Functions, and national competitions including ASSET and Science Olympiad Foundation.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl text-[#14211B] mb-4">Active Clubs</h3>
                  <div className="flex flex-wrap gap-2">
                    {COMMON_CLUBS.active.map((club) => (
                      <span
                        key={club}
                        className="rounded-full bg-[#F7F4EE] px-4 py-2 text-xs font-semibold text-[#14211B] border border-[#E4E0D6]"
                      >
                        {club}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl text-[#14211B] mb-4">Upcoming Clubs</h3>
                  <div className="flex flex-wrap gap-2">
                    {COMMON_CLUBS.upcoming.map((club) => (
                      <span
                        key={club}
                        className="rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#5B6B63] border border-[#E4E0D6]"
                      >
                        {club}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* FACILITIES TAB */}
            {activeTab === 'facilities' && (
              <motion.div
                key="facilities"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {FACILITY_ITEMS.map((fac) => (
                    <div key={fac.title} className="rounded-[12px] bg-[#F7F4EE] p-6 border border-[#E4E0D6]">
                      <fac.icon className="h-6 w-6 text-[#0F3D2E] mb-3" />
                      <h3 className="font-display text-xl text-[#14211B]">{fac.title}</h3>
                      <p className="mt-1.5 text-sm text-[#5B6B63]">{fac.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {branch.facilitiesImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setLightbox(img)}
                      className="group relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#F7F4EE] cursor-pointer"
                    >
                      <img
                        src={img}
                        alt={`${branch.shortName} facility ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0F3D2E]/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="h-7 w-7 text-white" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* GALLERY TAB */}
            {activeTab === 'gallery' && (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-8"
              >
                <div className="flex flex-wrap gap-2">
                  {branch.galleryEvents.map((ev) => (
                    <span
                      key={ev}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F4EE] px-4 py-1.5 text-xs font-semibold text-[#14211B] border border-[#E4E0D6]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#C8202F]" />
                      {ev}
                    </span>
                  ))}
                </div>

                <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                  {branch.galleryImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setLightbox(img)}
                      className="group relative w-full break-inside-avoid overflow-hidden rounded-[12px] bg-[#F7F4EE] cursor-pointer block"
                    >
                      <img
                        src={img}
                        alt={`${branch.shortName} gallery ${i + 1}`}
                        loading="lazy"
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0F3D2E]/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="h-7 w-7 text-white" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* VIDEOS TAB */}
            {activeTab === 'videos' && branch.videos.length > 0 && (
              <motion.div
                key="videos"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {branch.videos.map((v) => (
                  <div key={v.title} className="space-y-2">
                    <div className="aspect-video overflow-hidden rounded-[12px] bg-[#0F3D2E]">
                      <iframe src={v.embedUrl} title={v.title} className="h-full w-full" allowFullScreen />
                    </div>
                    <p className="font-display text-xl text-[#14211B] flex items-center gap-2">
                      <Video className="h-4 w-4 text-[#C8202F]" />
                      {v.title}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {/* CONTACT TAB */}
            {activeTab === 'contact' && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start"
              >
                <div className="lg:col-span-7">
                  <EnquiryForm title={`Enquire with ${branch.shortName}`} />
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-[12px] bg-[#0F3D2E] p-7 text-white space-y-4">
                    <span className="eyebrow text-[#C9A24B] block">Campus Office</span>
                    <h3 className="font-display text-2xl text-white">{branch.name}</h3>
                    <div className="space-y-3 text-sm text-white/85">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="h-4 w-4 text-[#C9A24B] shrink-0 mt-1" />
                        <span>{branch.address}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Mail className="h-4 w-4 text-[#C9A24B] shrink-0" />
                        <a href={`mailto:${branch.email}`} className="hover:underline break-all">
                          {branch.email}
                        </a>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 text-[#C9A24B] shrink-0" />
                        <span>{branch.phones.join(' / ')}</span>
                      </p>
                    </div>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <a
                        href={branch.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                      >
                        Facebook Page <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Embedded Google Map */}
                  <div className="overflow-hidden rounded-[12px] border border-[#E4E0D6] aspect-[4/3] bg-[#F7F4EE]">
                    <iframe
                      title={`${branch.name} Location Map`}
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(branch.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                      className="h-full w-full border-0"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F3D2E]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              src={lightbox}
              alt="Campus preview"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-[12px] object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
