import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import { Reveal } from '../components/Reveal';
import { BRANCHES } from '../data/branchesData';
import { SITE_ASSETS } from '../data/siteData';

export default function ContactPage() {
  return (
    <div>
      <PageHero
        badge="Get in Touch"
        title="Contact Us"
        subtitle="Reach out to our admissions counsellors or connect directly with any of our 7 campuses across Mumbai, Pune, and Vadodara."
        breadcrumbs={[{ label: 'Contact Us' }]}
        image={SITE_ASSETS.vasaiHero}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-7">
              <EnquiryForm title="Send Us an Enquiry" />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-3xl bg-[#0F231C] p-8 sm:p-10 text-white space-y-5">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E6C07B]">
                  Admissions Helpdesk
                </span>
                <h2 className="font-display text-3xl font-semibold">
                  Visit Any Tree House Campus
                </h2>
                <p className="text-sm text-white/80 leading-relaxed">
                  School offices are open Monday to Saturday for prospectus collection (INR 300/-) and campus tours. Parents are welcome to meet school authorities with prior appointment.
                </p>
                <div className="pt-5 border-t border-white/10 space-y-3 text-sm">
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#E6C07B]" />
                    <span>+91 82911 16885 • +91 91369 62700</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#E6C07B]" />
                    <span>virarinfo@treehousehighschool.com</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* All 7 Branches Contact Directory — Editorial Table */}
          <div className="border-t border-[#EAE4D8] pt-14">
            <Reveal className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                Campus Directory
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                All 7 Branch Offices
              </h2>
            </Reveal>

            <div className="divide-y divide-[#EAE4D8] border-y border-[#EAE4D8]">
              {BRANCHES.map((branch, idx) => (
                <Reveal key={branch.slug} delay={idx * 0.04} className="py-7 grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
                  <div className="lg:col-span-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#B41E2D]">
                      {branch.board} • {branch.city}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#0F231C]">
                      {branch.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5B635E]">{branch.affiliationNo}</p>
                  </div>

                  <div className="lg:col-span-4 flex items-start gap-2 text-sm text-[#5B635E]">
                    <MapPin className="h-4 w-4 text-[#B41E2D] shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </div>

                  <div className="lg:col-span-2 space-y-1.5 text-sm text-[#1C211E]">
                    <p className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-[#B41E2D] shrink-0" />
                      <span>{branch.phones[0]}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-[#B41E2D] shrink-0" />
                      <a href={`mailto:${branch.email}`} className="hover:underline truncate max-w-[180px]">
                        {branch.email}
                      </a>
                    </p>
                  </div>

                  <div className="lg:col-span-2 flex lg:justify-end">
                    <Link
                      to={`/branches/${branch.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0F231C]/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0F231C] hover:bg-[#0F231C] hover:text-white transition-colors"
                    >
                      Campus <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
