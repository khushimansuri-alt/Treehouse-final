import { useState } from 'react';
import { Calendar, CheckCircle2, Loader2 } from 'lucide-react';
import Modal from './Modal';
import { BRANCHES } from '../data/branchesData';
import { submitSchoolForm } from '../services/formService';

const SLOTS = ['09:30 AM', '11:00 AM', '02:00 PM', '03:30 PM'];
const TODAY = new Date().toISOString().split('T')[0];

export default function VisitModal({ open, onClose, defaultBranch = '', onToast }) {
  const [form, setForm] = useState({
    campus: defaultBranch,
    date: '',
    slot: SLOTS[0],
    name: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitSchoolForm({ formType: 'campus_visit', payload: form });
      setDone(true);
      if (onToast) {
        onToast({
          type: 'success',
          title: 'Campus Visit Requested',
          message: `Scheduled for ${form.date} at ${form.slot}.`,
        });
      }
    } catch (err) {
      if (onToast) onToast({ type: 'error', title: 'Error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Book a Campus Visit" maxWidth="max-w-md">
      {done ? (
        <div className="text-center py-4 space-y-3">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#0F3D2E]" />
          <p className="font-semibold text-base text-[#14211B]">Visit Request Confirmed</p>
          <p className="text-sm text-[#5B6B63]">
            Our campus coordinator will confirm your {form.date} ({form.slot}) visit on {form.phone}.
          </p>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              onClose();
            }}
            className="rounded-full bg-[#0F3D2E] px-6 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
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

          <div>
            <label className="block text-xs font-semibold text-[#14211B] mb-1">
              Preferred Date *
            </label>
            <input
              type="date"
              required
              min={TODAY}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full rounded-[8px] border border-[#E4E0D6] bg-[#F7F4EE] px-3.5 py-2.5 text-sm text-[#14211B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#14211B] mb-1.5">
              Time Slot *
            </label>
            <div className="grid grid-cols-2 gap-2">
              {SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setForm({ ...form, slot })}
                  className={`rounded-full py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                    form.slot === slot
                      ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                      : 'bg-[#F7F4EE] text-[#14211B] border-[#E4E0D6]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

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

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8202F] py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] cursor-pointer"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Calendar className="h-4 w-4" />}
            Request Campus Visit
          </button>
        </form>
      )}
    </Modal>
  );
}
