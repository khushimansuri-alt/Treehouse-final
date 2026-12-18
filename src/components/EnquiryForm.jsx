import { useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import { BRANCHES } from '../data/branchesData';

const CLASS_OPTIONS = [
  'Nur',
  'JR',
  'SR',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'XI - Arts',
  'XI - Comm',
  'XI - Science',
];

export default function EnquiryForm({ defaultBranch = '', title = 'Admission & General Enquiry' }) {
  const [form, setForm] = useState({
    childName: '',
    parentName: '',
    mobile: '',
    email: '',
    studentClass: '',
    branch: defaultBranch,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedCampus = BRANCHES.find(
    (b) => b.shortName === form.branch || b.name === form.branch
  ) || BRANCHES[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.childName.trim()) next.childName = 'Please enter student name.';
    if (!form.parentName.trim()) next.parentName = 'Please enter parent name.';
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10) next.mobile = 'Please enter a valid 10-digit mobile number.';
    if (!form.branch) next.branch = 'Please select a campus.';
    if (!form.studentClass) next.studentClass = 'Please select a class.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 450);
  };

  const campusPhoneDigits = selectedCampus.phones[0].replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/91${campusPhoneDigits}?text=${encodeURIComponent(
    `Hello ${selectedCampus.name}, I would like to enquire for ${form.childName} (Class ${form.studentClass}). Parent: ${form.parentName}, Phone: ${form.mobile}`
  )}`;

  return (
    <div className="rounded-[12px] bg-[#FFFFFF] p-6 sm:p-8 border border-[#E4E0D6]">
      <div className="mb-6">
        <span className="eyebrow text-[#C8202F] block">Academic Year 2027 – 28</span>
        <h2 className="mt-1 font-display text-fluid-h3 text-[#14211B]">{title}</h2>
        <p className="mt-1 text-sm text-[#5B6B63]">
          We call back within 1 working day.
        </p>
      </div>

      {submitted ? (
        <div className="rounded-[12px] bg-[#F7F4EE] p-7 text-center border border-[#E4E0D6]">
          <CheckCircle2 className="mx-auto h-11 w-11 text-[#0F3D2E]" />
          <h3 className="mt-3 font-display text-fluid-h3 text-[#14211B]">
            Enquiry Submitted
          </h3>
          <p className="mt-2 text-sm text-[#5B6B63] max-w-md mx-auto">
            Thank you, <strong>{form.parentName}</strong>. Your enquiry for{' '}
            <strong>{form.childName}</strong> (Class {form.studentClass}) has been routed to{' '}
            <strong>{selectedCampus.name}</strong> ({selectedCampus.email}).
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#1EB856] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Send on Campus WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setForm({
                  childName: '',
                  parentName: '',
                  mobile: '',
                  email: '',
                  studentClass: '',
                  branch: defaultBranch,
                  message: '',
                });
              }}
              className="rounded-full border border-[#E4E0D6] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#14211B] hover:border-[#0F3D2E] cursor-pointer"
            >
              Submit Another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#14211B] mb-1.5">
              Student Name *
            </label>
            <input
              type="text"
              name="childName"
              value={form.childName}
              onChange={handleChange}
              placeholder="Enter student's name"
              className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
            />
            {errors.childName && <p className="mt-1 text-xs text-[#C8202F]">{errors.childName}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#14211B] mb-1.5">
              Parent Name *
            </label>
            <input
              type="text"
              name="parentName"
              value={form.parentName}
              onChange={handleChange}
              placeholder="Parent's full name"
              className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
            />
            {errors.parentName && <p className="mt-1 text-xs text-[#C8202F]">{errors.parentName}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#14211B] mb-1.5">
              Mobile Number *
            </label>
            <input
              type="tel"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
            />
            {errors.mobile && <p className="mt-1 text-xs text-[#C8202F]">{errors.mobile}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#14211B] mb-1.5">
              Email (Optional)
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#14211B] mb-1.5">
              Campus *
            </label>
            <select
              name="branch"
              value={form.branch}
              onChange={handleChange}
              className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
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
            <label className="block text-xs font-semibold text-[#14211B] mb-1.5">
              Class Applying For *
            </label>
            <select
              name="studentClass"
              value={form.studentClass}
              onChange={handleChange}
              className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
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
            <label className="block text-xs font-semibold text-[#14211B] mb-1.5">
              Message (Optional)
            </label>
            <textarea
              name="message"
              rows={2}
              value={form.message}
              onChange={handleChange}
              placeholder="Any questions for the campus office..."
              className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2 text-sm text-[#14211B] focus:bg-white focus:border-[#0F3D2E] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 pt-1">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#C8202F] px-7 py-3 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors cursor-pointer disabled:opacity-70"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {loading ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
