import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCheck2, ClipboardList, Receipt, AlertCircle, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import { ADMISSION_PROCESS, FEE_GENERAL_NOTES, FEE_RULES, SITE_ASSETS } from '../data/siteData';

const TABS = [
  { id: 'enquiry', label: 'Inquiry Form', icon: ClipboardList },
  { id: 'process', label: 'Admission Process', icon: FileCheck2 },
  { id: 'fees', label: 'Fees Rules & Notes', icon: Receipt },
];

export default function AdmissionPage() {
  const [activeTab, setActiveTab] = useState('enquiry');

  return (
    <div>
      <PageHero
        badge="Admissions 2027 – 28"
        title="Admissions & Fee Guidelines"
        subtitle="A transparent, interaction-based admission process designed to welcome your family into the Tree House High School community."
        breadcrumbs={[{ label: 'Admission' }]}
        image={SITE_ASSETS.vasaiHero}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Tab Switcher */}
          <div className="flex flex-wrap gap-2 border-b border-[#EAE4D8] pb-4 mb-12">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0F231C] text-white'
                      : 'bg-white text-[#1C211E] border border-[#EAE4D8] hover:border-[#0F231C]'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'enquiry' && (
              <motion.div
                key="enquiry"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <EnquiryForm title="Admission Enquiry Form" />
              </motion.div>
            )}

            {activeTab === 'process' && (
              <motion.div
                key="process"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-12"
              >
                <div className="space-y-6">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                    Interaction-Based Admissions
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F231C]">
                    Simple, Transparent Admission Steps
                  </h2>
                  <p className="text-base text-[#5B635E] leading-relaxed max-w-3xl">
                    {ADMISSION_PROCESS.intro}
                  </p>

                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 border-t border-[#EAE4D8] pt-8">
                    {[
                      {
                        step: '01',
                        title: 'Submit Enquiry',
                        text: 'Enquiry forms are available year-round online or at the campus office.',
                      },
                      {
                        step: '02',
                        title: 'Prospectus Kit (INR 300/-)',
                        text: 'Purchase the Admission Form & Prospectus Kit from the respective school office.',
                      },
                      {
                        step: '03',
                        title: 'Campus Interaction & Docs',
                        text: 'Attend an informal student-parent interaction and submit required documents.',
                      },
                    ].map((s) => (
                      <div key={s.step} className="space-y-2">
                        <span className="font-display text-3xl font-semibold text-[#B41E2D]">
                          {s.step}
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-[#0F231C]">
                          {s.title}
                        </h3>
                        <p className="text-sm text-[#5B635E] leading-relaxed">{s.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-white p-8 sm:p-10 border border-[#EAE4D8]">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F231C] mb-6">
                    9 Required Documents for Admission
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {ADMISSION_PROCESS.documents.map((doc) => (
                      <div
                        key={doc}
                        className="flex items-start gap-2.5 rounded-xl bg-[#F7F4EE] p-4 text-sm text-[#1C211E]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#0F231C] shrink-0 mt-0.5" />
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'fees' && (
              <motion.div
                key="fees"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-10"
              >
                <div className="rounded-3xl bg-white p-8 sm:p-10 border border-[#EAE4D8]">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B41E2D]">
                    Fee Policy
                  </span>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F231C] mb-8">
                    Fees Rules &amp; Regulations
                  </h2>
                  <div className="divide-y divide-[#EAE4D8]">
                    {FEE_RULES.map((rule, idx) => (
                      <div key={idx} className="flex items-baseline gap-4 py-4">
                        <span className="font-display text-xl font-semibold text-[#B41E2D] w-8 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm sm:text-base text-[#1C211E] leading-relaxed">{rule}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-[#0F231C] p-8 sm:p-10 text-white">
                  <div className="flex items-center gap-2 text-[#E6C07B] mb-4">
                    <AlertCircle className="h-5 w-5" />
                    <h3 className="font-display text-2xl font-semibold">General Notes</h3>
                  </div>
                  <ul className="space-y-3 text-sm sm:text-base text-white/85">
                    {FEE_GENERAL_NOTES.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E6C07B] shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
