import { useState } from 'react';
import { CheckCircle2, Download, Loader2 } from 'lucide-react';
import Modal from './Modal';
import { BRANCHES } from '../data/branchesData';
import { submitSchoolForm } from '../services/formService';

export default function BrochureModal({ open, onClose, onToast }) {
  const [form, setForm] = useState({ name: '', phone: '', campus: '' });
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitSchoolForm({ formType: 'brochure_download', payload: form });
      setReady(true);
      if (onToast) {
        onToast({
          type: 'success',
          title: 'Fee Structure & Prospectus Ready',
          message: 'You can now view or download the details below.',
        });
      }
    } catch (err) {
      if (onToast) onToast({ type: 'error', title: 'Error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Download Prospectus & Fee Structure" maxWidth="max-w-md">
      {ready ? (
        <div className="text-center py-4 space-y-4">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#0F3D2E]" />
          <p className="text-sm text-[#5B6B63]">
            Thank you, <strong>{form.name}</strong>. Your campus brochure &amp; fee structure link is ready:
          </p>
          <a
            href="https://treehousehighschool.com/wp-content/uploads/2026/05/Fee-structure_compressed_compressed.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27]"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Parent Name *"
            className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B]"
          />
          <input
            type="tel"
            required
            pattern="[6-9][0-9]{9}"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="10-digit Mobile Number *"
            className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B]"
          />
          <select
            required
            value={form.campus}
            onChange={(e) => setForm({ ...form, campus: e.target.value })}
            className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B]"
          >
            <option value="">Select Campus *</option>
            {BRANCHES.map((b) => (
              <option key={b.slug} value={b.shortName}>
                {b.shortName}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8202F] py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] cursor-pointer"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Get Fee Structure &amp; Brochure
          </button>
        </form>
      )}
    </Modal>
  );
}
