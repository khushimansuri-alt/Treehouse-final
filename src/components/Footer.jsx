import { Link, useMatch } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowLeft, ExternalLink } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import { SITE_ASSETS } from '../data/siteData';
import { BRANCHES } from '../data/branchesData';
import SocialLinks from './SocialLinks';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const branchMatch = useMatch('/branches/:slug/*');
  const activeBranch = branchMatch
    ? BRANCHES.find((b) => b.slug === branchMatch.params.slug) || null
    : null;

  if (activeBranch) {
    const otherBranches = BRANCHES.filter((b) => b.slug !== activeBranch.slug);
    const primaryPhoneDigits =
      activeBranch.phones
        ?.map((p) => p.replace(/\D/g, '').slice(-10))
        .find((d) => /^[6-9]\d{9}$/.test(d)) ||
      activeBranch.phones?.[0]?.replace(/\D/g, '').slice(-10) ||
      '8291116885';
    const whatsappHref = `https://wa.me/91${primaryPhoneDigits}?text=${encodeURIComponent(
      `Hello ${activeBranch.name}, I would like to enquire about admissions.`
    )}`;

    return (
      <footer className="bg-[#064E3B] text-white pt-16 pb-24 border-t border-white/10">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Column 1: Branch Branding & Specific Social Accounts */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-block" aria-label="Tree House High School Home">
                <img
                  src={SITE_ASSETS.logo}
                  alt="Tree House High School"
                  className="h-[52px] w-auto object-contain brightness-0 invert"
                />
              </Link>
              <div>
                <p className="font-display text-lg font-bold text-white">{activeBranch.name}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB308] mt-0.5">
                  {activeBranch.affiliationNo}
                </p>
              </div>
              <p className="text-[14px] text-white/80 leading-relaxed max-w-xs">
                {activeBranch.description}
              </p>

              {/* Branch-specific social media accounts */}
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                {activeBranch.facebookUrl && (
                  <a
                    href={activeBranch.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${activeBranch.shortName} Facebook`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/90 hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white transition-all"
                  >
                    <FaFacebookF />
                  </a>
                )}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${activeBranch.shortName} WhatsApp`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/90 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all"
                >
                  <FaWhatsapp />
                </a>
                {activeBranch.board?.includes('CBSE') && (
                  <a
                    href="https://www.instagram.com/treehousehighschoolcbse/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TreeHouse CBSE Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/90 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent hover:text-white transition-all"
                  >
                    <FaInstagram />
                  </a>
                )}
                {activeBranch.videos?.length > 0 && (
                  <Link
                    to={`/branches/${activeBranch.slug}/videos`}
                    aria-label={`${activeBranch.shortName} Videos`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/90 hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white transition-all"
                  >
                    <FaYoutube />
                  </Link>
                )}
              </div>
            </div>

            {/* Column 2: Campus Sections */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB308] mb-4">
                Campus Sections
              </h3>
              <ul className="space-y-2.5 text-[14px] text-white/80">
                <li><Link to={`/branches/${activeBranch.slug}`} className="hover:text-white transition-colors">About Campus</Link></li>
                <li><Link to={`/branches/${activeBranch.slug}/principal`} className="hover:text-white transition-colors">Principal&apos;s Message</Link></li>
                <li><Link to={`/branches/${activeBranch.slug}/activities`} className="hover:text-white transition-colors">Activities &amp; Clubs</Link></li>
                <li><Link to={`/branches/${activeBranch.slug}/facilities`} className="hover:text-white transition-colors">Facilities</Link></li>
                <li><Link to={`/branches/${activeBranch.slug}/gallery`} className="hover:text-white transition-colors">Photo Gallery</Link></li>
                <li><Link to={`/branches/${activeBranch.slug}/contact`} className="hover:text-white transition-colors">Contact &amp; Map</Link></li>
              </ul>
            </div>

            {/* Column 3: Other TreeHouse Campuses + Main Site */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB308] mb-4">
                Other Campuses
              </h3>
              <ul className="space-y-2 text-[14px] text-white/80">
                {otherBranches.map((b) => (
                  <li key={b.slug}>
                    <Link
                      to={`/branches/${b.slug}`}
                      className="hover:text-white transition-colors flex items-center justify-between gap-2"
                    >
                      <span>{b.shortName}</span>
                      <span className="text-xs text-white/55">{b.city}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-3 border-t border-white/15">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#EAB308] hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Main Website
                </Link>
              </div>
            </div>

            {/* Column 4: Branch Contact Details */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB308] mb-4">
                {activeBranch.shortName} Contact
              </h3>
              <div className="space-y-3 text-[13.5px] text-white/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#EAB308] shrink-0 mt-1" />
                  <span>{activeBranch.address}</span>
                </p>
                <div className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#EAB308] shrink-0 mt-1" />
                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {activeBranch.phones.map((ph, idx) => (
                      <span key={ph}>
                        <a
                          href={`tel:${ph.replace(/[^0-9+]/g, '')}`}
                          className="hover:text-white font-medium"
                        >
                          {ph}
                        </a>
                        {idx < activeBranch.phones.length - 1 && (
                          <span className="ml-2 text-white/40">/</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#EAB308] shrink-0" />
                  <a
                    href={`mailto:${activeBranch.email}`}
                    className="hover:text-white break-words text-[12.5px]"
                  >
                    {activeBranch.email}
                  </a>
                </p>
                {activeBranch.facebookUrl && (
                  <p className="pt-1">
                    <a
                      href={activeBranch.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EAB308] hover:text-white"
                    >
                      Official Campus Page <ExternalLink className="h-3 w-3" />
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
            <p>© {CURRENT_YEAR} {activeBranch.name} • Mira Education Trust. All rights reserved.</p>
            <p className="text-center sm:text-right">
              {activeBranch.affiliationNo}{' '}
              <span className="mx-1.5 text-white/30">|</span>{' '}
              <span className="text-white/85 font-medium">Powered by eSchoolApp</span>
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[#064E3B] text-white pt-16 pb-24 border-t border-white/10">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: White Logo & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="Tree House High School Home">
              <img
                src={SITE_ASSETS.logo}
                alt="Tree House High School"
                className="h-[56px] w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-[14.5px] text-white/80 leading-relaxed max-w-xs">
              Managed by Mira Education Trust (Est. 1993), nurturing confident and compassionate learners across CBSE, ICSE, IGCSE &amp; GSEB campuses.
            </p>
            <div className="pt-1">
              <SocialLinks variant="dark" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB308] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/introduction" className="hover:text-white transition-colors">Introduction</Link></li>
              <li><Link to="/our-aim" className="hover:text-white transition-colors">Our Aim</Link></li>
              <li><Link to="/admission" className="hover:text-white transition-colors">Admission</Link></li>
              <li><Link to="/news-articles" className="hover:text-white transition-colors">News</Link></li>
              <li><Link to="/testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
              <li><Link to="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Our 7 Campuses */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB308] mb-4">
              Our Campuses
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/80">
              {BRANCHES.map((b) => (
                <li key={b.slug}>
                  <Link
                    to={`/branches/${b.slug}`}
                    className="hover:text-white transition-colors flex items-center justify-between gap-2"
                  >
                    <span>{b.shortName}</span>
                    <span className="text-xs text-white/55">{b.city}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Curricula & Full Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB308] mb-4">
              Curricula &amp; Contact
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/80 mb-5">
              <li><Link to="/curriculum/icse" className="hover:text-white transition-colors">ICSE Curriculum</Link></li>
              <li><Link to="/curriculum/igcse" className="hover:text-white transition-colors">IGCSE Curriculum</Link></li>
              <li><Link to="/curriculum/cbse" className="hover:text-white transition-colors">CBSE Curriculum</Link></li>
            </ul>
            <div className="space-y-2.5 text-[13.5px] text-white/85 border-t border-white/15 pt-4">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#EAB308] shrink-0 mt-1" />
                <span>Yashwant Nagar, Virar (W) – 401303 • Pune • Vadodara</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#EAB308] shrink-0" />
                <a href="tel:+918291116885" className="hover:text-white">+91 82911 16885</a>
                <span className="text-white/40">/</span>
                <a href="tel:+919136962700" className="hover:text-white">91369 62700</a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#EAB308] shrink-0" />
                <a href="mailto:virarinfo@treehousehighschool.com" className="hover:text-white break-words text-[12.5px]">
                  virarinfo@treehousehighschool.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>© {CURRENT_YEAR} Tree House High School • Mira Education Trust. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Affiliated to CBSE • CISCE (ICSE) • Cambridge CAIE (IGCSE) • GSEB &amp; NIOS{' '}
            <span className="mx-1.5 text-white/30">|</span>{' '}
            <span className="text-white/85 font-medium">Powered by eSchoolApp</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
