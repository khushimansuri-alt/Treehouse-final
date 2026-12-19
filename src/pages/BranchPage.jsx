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
import Modal from '../components/Modal';
import SocialLinks from '../components/SocialLinks';
import { BRANCHES, COMMON_CLUBS } from '../data/branchesData';
import { useDocumentMeta } from '../utils/useDocumentMeta';

const FACILITY_ITEMS = [
  { icon: Building2, title: 'Spacious Classrooms', desc: 'Sunlit rooms built for active learning.' },
  { icon: MonitorPlay, title: 'Audio-Visual Rooms', desc: 'Interactive digital teaching aids.' },
  { icon: ShieldCheck, title: '24×7 CCTV & Safety', desc: 'Monitored entry and fire safety.' },
  { icon: Trophy, title: 'Sports Grounds', desc: 'Outdoor courts and open play fields.' },
];

export default function BranchPage({ onOpenVisit, onToast }) {
  const { slug, section = 'about' } = useParams();
  const navigate = useNavigate();
  const [lightbox, setLightbox] = useState(null);
  const [principalModalOpen, setPrincipalModalOpen] = useState(false);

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
      {/* 1. BRANCH HERO */}
      <section className="relative overflow-hidden bg-[#064E3B] text-white py-14 md:py-20">
        <img
          src={branch.cardImage}
          alt={branch.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#064E3B]/80 via-[#064E3B]/45 to-[#064E3B]/20"
        />

        <div className="relative container-site">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-white/80">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/50" />
            <span>Branches</span>
            <ChevronRight className="h-3.5 w-3.5 text-white/50" />
            <span className="text-[#EAB308] font-semibold">{branch.shortName}</span>
          </nav>

          <span className="inline-block rounded-full bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#064E3B]">
            {branch.board}
          </span>

          <h1 className="mt-3 text-fluid-hero text-white max-w-3xl">{branch.name}</h1>
          <p className="mt-2.5 max-w-[54ch] text-[15px] sm:text-base text-white/90">
            {branch.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/admission"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors"
            >
              <GraduationCap className="h-4 w-4" />
              Apply for Admission
            </Link>
            <button
              type="button"
              onClick={() => onOpenVisit && onOpenVisit(branch.shortName)}
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-[#064E3B]/50 px-6 py-3 text-[13.5px] font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-[#064E3B] transition-colors cursor-pointer"
            >
              Book a Visit <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. QUICK-FACTS STRIP */}
      <section className="bg-[#FAF8F2] border-b border-[#E7EAE5]">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#E7EAE5]">
            {[
              { label: 'Board', value: branch.board },
              { label: 'Affiliation', value: branch.affiliationNo },
              { label: 'Classes', value: 'Nursery – XI' },
              { label: 'Location', value: branch.city },
              { label: 'Phone', value: branch.phones[0] },
            ].map((fact) => (
              <div key={fact.label} className="py-4 md:px-5 first:pl-0">
                <p className="eyebrow text-[#59635F]">{fact.label}</p>
                <p className="mt-0.5 text-sm font-semibold text-[#172B2A]">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STICKY UNDERLINE TAB BAR */}
      <div className="sticky top-[66px] z-30 bg-[#FFFFFF] border-b border-[#E7EAE5]">
        <div className="container-site">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`shrink-0 py-3.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#C8202F] text-[#C8202F]'
                      : 'border-transparent text-[#59635F] hover:text-[#172B2A]'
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
                className="ml-auto shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#064E3B] hover:text-[#C8202F] py-3"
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
                className="space-y-12"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-6 space-y-4">
                    <span className="eyebrow text-[#EAB308] block">{branch.affiliationNo}</span>
                    <h2 className="text-fluid-h2 text-[#172B2A]">About {branch.shortName}</h2>
                    <p className="text-[15px] text-[#59635F] max-w-[54ch]">
                      {branch.aboutParagraphs[0]}
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-[12px] aspect-[4/3] bg-[#FAF8F2]">
                      <img
                        src={branch.aboutImage || branch.cardImage}
                        alt={branch.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Principal's Message Excerpt Card opening Modal */}
                <div className="rounded-[12px] bg-[#FAF8F2] p-7 border border-[#E7EAE5]">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#064E3B] text-white">
                      <UserCheck className="h-6 w-6" />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <span className="eyebrow text-[#C8202F] block">Principal’s Desk</span>
                      <h3 className="text-fluid-h3 text-[#172B2A]">Principal, {branch.shortName}</h3>
                      <p className="text-[14.5px] text-[#59635F] max-w-[60ch] line-clamp-2">
                        {branch.principalMessage[0]}
                      </p>
                      <button
                        type="button"
                        onClick={() => setPrincipalModalOpen(true)}
                        className="inline-flex items-center gap-1 pt-1 text-[13.5px] font-semibold text-[#C8202F] hover:text-[#064E3B] cursor-pointer"
                      >
                        Read full message <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {branch.disclosures.length > 0 && (
                  <div>
                    <h3 className="text-fluid-h3 text-[#172B2A] mb-4">
                      Mandatory Public Disclosure Documents
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {branch.disclosures.map((doc) => (
                        <a
                          key={doc.label}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-3 rounded-[12px] bg-[#FAF8F2] px-4 py-3 text-sm font-semibold text-[#172B2A] border border-[#E7EAE5] hover:border-[#064E3B] transition-colors"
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
                <div className="rounded-[12px] bg-[#FAF8F2] p-7 sm:p-10 border border-[#E7EAE5] space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#064E3B] text-white">
                      <UserCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="eyebrow text-[#C8202F] block">Message from the Principal</span>
                      <h2 className="text-fluid-h2 text-[#172B2A]">{branch.name}</h2>
                    </div>
                  </div>

                  <div className="space-y-4 text-[15px] text-[#172B2A] max-w-[60ch]">
                    {branch.principalMessage.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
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
                className="space-y-8"
              >
                <div>
                  <span className="eyebrow text-[#EAB308] block">Co-Curricular Life</span>
                  <h2 className="mt-1.5 text-fluid-h2 text-[#172B2A]">
                    20+ Biweekly Activity Clubs
                  </h2>
                </div>

                <div>
                  <h3 className="text-fluid-h3 text-[#172B2A] mb-3">Active Clubs</h3>
                  <div className="flex flex-wrap gap-2">
                    {COMMON_CLUBS.active.map((club) => (
                      <span
                        key={club}
                        className="rounded-full bg-[#FAF8F2] px-4 py-1.5 text-xs font-semibold text-[#172B2A] border border-[#E7EAE5]"
                      >
                        {club}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-fluid-h3 text-[#172B2A] mb-3">Upcoming Clubs</h3>
                  <div className="flex flex-wrap gap-2">
                    {COMMON_CLUBS.upcoming.map((club) => (
                      <span
                        key={club}
                        className="rounded-full bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold text-[#59635F] border border-[#E7EAE5]"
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
                className="space-y-10"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {FACILITY_ITEMS.map((fac) => (
                    <div key={fac.title} className="rounded-[12px] bg-[#FAF8F2] p-5 border border-[#E7EAE5]">
                      <fac.icon className="h-5 w-5 text-[#064E3B] mb-3" strokeWidth={1.75} />
                      <h3 className="text-fluid-h3 text-[#172B2A]">{fac.title}</h3>
                      <p className="mt-1 text-sm text-[#59635F]">{fac.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {branch.facilitiesImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setLightbox(img)}
                      className="group relative aspect-[4/3] overflow-hidden rounded-[12px] bg-[#FAF8F2] cursor-pointer"
                    >
                      <img
                        src={img}
                        alt={`${branch.shortName} facility ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#064E3B]/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="h-6 w-6 text-white" />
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
                className="space-y-6"
              >
                <div className="flex flex-wrap gap-2">
                  {branch.galleryEvents.map((ev) => (
                    <span
                      key={ev}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F2] px-4 py-1.5 text-xs font-semibold text-[#172B2A] border border-[#E7EAE5]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#C8202F]" />
                      {ev}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {branch.galleryImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setLightbox(img)}
                      className="group relative aspect-[3/2] overflow-hidden rounded-[12px] bg-[#FAF8F2] cursor-pointer block"
                    >
                      <img
                        src={img}
                        alt={`${branch.shortName} gallery ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#064E3B]/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="h-6 w-6 text-white" />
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
                    <div className="aspect-video overflow-hidden rounded-[12px] bg-[#064E3B]">
                      <iframe src={v.embedUrl} title={v.title} className="h-full w-full" allowFullScreen />
                    </div>
                    <p className="text-fluid-h3 text-[#172B2A] flex items-center gap-2">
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
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
              >
                <div className="lg:col-span-7">
                  <EnquiryForm
                    defaultBranch={branch.shortName}
                    title={`Enquire with ${branch.shortName}`}
                    onSuccess={(campus) => {
                      if (onToast) {
                        onToast({
                          type: 'success',
                          title: 'Enquiry Submitted',
                          message: `Routed to ${campus.shortName}. We will call within 1 working day.`,
                        });
                      }
                    }}
                  />
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-[12px] bg-[#064E3B] p-6 text-white space-y-4">
                    <span className="eyebrow text-[#EAB308] block">Campus Office</span>
                    <h3 className="text-fluid-h3 text-white">{branch.name}</h3>
                    <div className="space-y-2.5 text-sm text-white/85">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="h-4 w-4 text-[#EAB308] shrink-0 mt-1" />
                        <span>{branch.address}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Mail className="h-4 w-4 text-[#EAB308] shrink-0" />
                        <a href={`mailto:${branch.email}`} className="hover:underline break-all">
                          {branch.email}
                        </a>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 text-[#EAB308] shrink-0" />
                        <span>{branch.phones.join(' / ')}</span>
                      </p>
                    </div>
                    <div className="pt-2">
                      <SocialLinks variant="dark" size="sm" />
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-[12px] border border-[#E7EAE5] aspect-[4/3] bg-[#FAF8F2]">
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

      {/* Principal's Full Message Modal */}
      <Modal
        open={principalModalOpen}
        onClose={() => setPrincipalModalOpen(false)}
        title={`Principal’s Desk — ${branch.shortName}`}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4 text-[15px] text-[#59635F] leading-relaxed">
          {branch.principalMessage.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </Modal>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#064E3B]/90 p-4 backdrop-blur-sm"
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
