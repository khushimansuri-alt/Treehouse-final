import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { SITE_ASSETS } from '../data/siteData';
import { BRANCHES } from '../data/branchesData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#0F3D2E] text-white pt-14 pb-24 border-t border-white/10">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: White Logo (56px, no box) & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="Tree House High School Home">
              <img
                src={SITE_ASSETS.logo}
                alt="Tree House High School"
                className="h-[56px] w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-white/80 leading-relaxed max-w-xs">
              Managed by Mira Education Trust (Est. 1993), nurturing confident and compassionate learners across CBSE, ICSE, IGCSE &amp; GSEB campuses.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/reel/DeUiG-UIsP1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/85 hover:bg-white hover:text-[#0F3D2E] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://www.facebook.com/treehousehighschoolkarvenagar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/85 hover:bg-white hover:text-[#0F3D2E] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://www.youtube.com/watch?v=cKynYrEYNxI"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/85 hover:bg-white hover:text-[#0F3D2E] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6Z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A24B] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A24B] mb-4">
              Our Campuses
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {BRANCHES.map((b) => (
                <li key={b.slug}>
                  <Link
                    to={`/branches/${b.slug}`}
                    className="hover:text-white transition-colors flex items-center justify-between gap-2"
                  >
                    <span>{b.shortName}</span>
                    <span className="text-xs text-white/50">{b.city}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Curricula & Full Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A24B] mb-4">
              Curricula &amp; Contact
            </h3>
            <ul className="space-y-2 text-sm text-white/80 mb-5">
              <li><Link to="/curriculum/icse" className="hover:text-white transition-colors">ICSE Curriculum</Link></li>
              <li><Link to="/curriculum/igcse" className="hover:text-white transition-colors">IGCSE Curriculum</Link></li>
              <li><Link to="/curriculum/cbse" className="hover:text-white transition-colors">CBSE Curriculum</Link></li>
            </ul>
            <div className="space-y-2.5 text-sm text-white/80 border-t border-white/15 pt-4">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C9A24B] shrink-0 mt-1" />
                <span>Yashwant Nagar, Virar (W) – 401303 • Pune • Vadodara</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C9A24B] shrink-0" />
                <a href="tel:+918291116885" className="hover:text-white">+91 82911 16885</a>
                <span className="text-white/40">/</span>
                <a href="tel:+919136962700" className="hover:text-white">91369 62700</a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#C9A24B] shrink-0" />
                <a href="mailto:virarinfo@treehousehighschool.com" className="hover:text-white truncate">
                  virarinfo@treehousehighschool.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {CURRENT_YEAR} Tree House High School • Mira Education Trust. All rights reserved.</p>
          <p>Affiliated to CBSE • CISCE (ICSE) • Cambridge CAIE (IGCSE) • GSEB &amp; NIOS</p>
        </div>
      </div>
    </footer>
  );
}
