import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { SITE_ASSETS } from '../data/siteData';
import { BRANCHES } from '../data/branchesData';
import SocialLinks from './SocialLinks';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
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
                <a href="mailto:virarinfo@treehousehighschool.com" className="hover:text-white break-all text-[13px]">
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
