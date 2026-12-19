import { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { BRANCHES } from '../data/branchesData';
import { submitSchoolForm } from '../services/formService';

const CLASS_OPTIONS = [
  'Nursery',
  'Jr. KG',
  'Sr. KG',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade XI - Arts',
  'Grade XI - Commerce',
  'Grade XI - Science',
  'Grade XII',
];

export default function EnquiryForm({
  defaultBranch = '',
  title = 'Admission Enquiry',
  onSuccess,
  onError,
  compact = false,
}) {
  const [form, setForm] = useState({
    childName: '',
    parentName: '',
    mobile: '',
    email: '',
    studentClass: '',
    branch: defaultBranch,
    message: '',
    consent: true,
    honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submittedCampus, setSubmittedCampus] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.childName.trim()) next.childName = 'Please enter student name.';
    if (!form.parentName.trim()) next.parentName = 'Please enter parent name.';
    const digits = form.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits.slice(-10)) || digits.length < 10) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!form.branch) next.branch = 'Please select a campus.';
    if (!form.studentClass) next.studentClass = 'Please select a class.';
    if (!form.consent) next.consent = 'Please accept the communication consent.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await submitSchoolForm({
        formType: 'admission_enquiry',
        honeypot: form.honeypot,
        payload: {
          studentName: form.childName,
          parentName: form.parentName,
          phone: form.mobile,
          email: form.email,
          campus: form.branch,
          studentClass: form.studentClass,
          message: form.message,
        },
      });
      setSubmittedCampus(res.campus);
      if (onSuccess) onSuccess(res.campus);
    } catch (err) {
      if (onError) onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (submittedCampus) {
    const waUrl = `https://wa.me/${submittedCampus.whatsapp}?text=${encodeURIComponent(
      `Hello ${submittedCampus.name}, I submitted an enquiry for ${form.childName} (${form.studentClass}). Parent: ${form.parentName}, Phone: ${form.mobile}`
    )}`;
    return (
      <div className="rounded-[12px] bg-[#FAF8F2] p-6 text-center border border-[#E7EAE5]">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#064E3B]" />
        <h3 className="mt-3 text-fluid-h3 text-[#172B2A]">Enquiry Submitted</h3>
        <p className="mt-1.5 text-sm text-[#59635F]">
          We’ll call you within 1 working day from <strong>{submittedCampus.shortName}</strong> ({submittedCampus.email}).
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#1EB856] transition-colors"
          >
            <FaWhatsapp className="h-4 w-4" />
            WhatsApp Campus
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedCampus(null);
              setForm({
                childName: '',
                parentName: '',
                mobile: '',
                email: '',
                studentClass: '',
                branch: defaultBranch,
                message: '',
                consent: true,
                honeypot: '',
              });
            }}
            className="rounded-full border border-[#E7EAE5] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#172B2A] hover:border-[#064E3B] cursor-pointer"
          >
            New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? '' : 'rounded-[12px] bg-[#FFFFFF] p-6 sm:p-7 border border-[#E7EAE5]'}>
      {!compact && (
        <div className="mb-5">
          <span className="eyebrow text-[#C8202F] block">Academic Year 2027 – 28</span>
          <h2 className="mt-1 text-fluid-h3 text-[#172B2A]">{title}</h2>
          <p className="mt-1 text-xs text-[#59635F]">We’ll call you within 1 working day.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {/* Honeypot anti-spam */}
        <input
          type="text"
          name="honeypot"
          value={form.honeypot}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div>
          <label className="block text-xs font-semibold text-[#172B2A] mb-1">
            Student Name *
          </label>
          <input
            type="text"
            name="childName"
            value={form.childName}
            onChange={handleChange}
            placeholder="Student's full name"
            className="w-full rounded-[8px] border border-[#E7EAE5] bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none"
          />
          {errors.childName && <p className="mt-1 text-xs text-[#C8202F]">{errors.childName}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#172B2A] mb-1">
            Parent Name *
          </label>
          <input
            type="text"
            name="parentName"
            value={form.parentName}
            onChange={handleChange}
            placeholder="Parent's full name"
            className="w-full rounded-[8px] border border-[#E7EAE5] bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none"
          />
          {errors.parentName && <p className="mt-1 text-xs text-[#C8202F]">{errors.parentName}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#172B2A] mb-1">
            Mobile Number *
          </label>
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className="w-full rounded-[8px] border border-[#E7EAE5] bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none"
          />
          {errors.mobile && <p className="mt-1 text-xs text-[#C8202F]">{errors.mobile}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#172B2A] mb-1">
            Email (Optional)
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@example.com"
            className="w-full rounded-[8px] border border-[#E7EAE5] bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#172B2A] mb-1">
            Campus *
          </label>
          <select
            name="branch"
            value={form.branch}
            onChange={handleChange}
            className="w-full rounded-[8px] border border-[#E7EAE5] bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none"
          >
            <option value="">Select Campus</option>
            {BRANCHES.map((b) => (
              <option key={b.slug} value={b.shortName}>
                {b.shortName} ({b.city})
              </option>
            ))}
          </select>
          {errors.branch && <p className="mt-1 text-xs text-[#C8202F]">{errors.branch}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#172B2A] mb-1">
            Class Applying For *
          </label>
          <select
            name="studentClass"
            value={form.studentClass}
            onChange={handleChange}
            className="w-full rounded-[8px] border border-[#E7EAE5] bg-[#FAF8F2] px-3.5 py-2.5 text-sm text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none"
          >
            <option value="">Select Class</option>
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          {errors.studentClass && (
            <p className="mt-1 text-xs text-[#C8202F]">{errors.studentClass}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-[#172B2A] mb-1">
            Message (Optional)
          </label>
          <textarea
            name="message"
            rows={2}
            value={form.message}
            onChange={handleChange}
            placeholder="Any questions for the campus office..."
            className="w-full rounded-[8px] border border-[#E7EAE5] bg-[#FAF8F2] px-3.5 py-2 text-sm text-[#172B2A] focus:bg-white focus:border-[#064E3B] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-2 text-xs text-[#59635F] cursor-pointer">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={handleChange}
              className="mt-0.5 rounded border-[#E7EAE5] accent-[#064E3B]"
            />
            <span>I authorise Tree House High School to contact me via phone, SMS, or WhatsApp regarding admissions.</span>
          </label>
          {errors.consent && <p className="mt-1 text-xs text-[#C8202F]">{errors.consent}</p>}
        </div>

        <div className="sm:col-span-2 pt-1">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#C8202F] px-7 py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer disabled:opacity-70"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {loading ? 'Submitting...' : 'Submit Enquiry'}
          </button>
        </div>
      </form>
    </div>
  );
}
