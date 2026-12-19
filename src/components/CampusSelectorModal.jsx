import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Modal from './Modal';
import { BRANCHES } from '../data/branchesData';

const CITIES = ['All', 'Mumbai', 'Pune', 'Vadodara'];

export default function CampusSelectorModal({ open, onClose }) {
  const [city, setCity] = useState('All');
  const filtered = city === 'All' ? BRANCHES : BRANCHES.filter((b) => b.city === city);

  return (
    <Modal open={open} onClose={onClose} title="Find Your Nearest Campus" maxWidth="max-w-2xl">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {CITIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCity(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                city === c
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-[#FAF8F2] text-[#172B2A] border border-[#E7EAE5] hover:border-[#064E3B]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-h-[55vh] overflow-y-auto pr-1">
          {filtered.map((b) => (
            <Link
              key={b.slug}
              to={`/branches/${b.slug}`}
              onClick={onClose}
              className="group flex flex-col justify-between rounded-[12px] bg-[#FAF8F2] p-4 border border-[#E7EAE5] hover:border-[#064E3B] hover:bg-white transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-semibold text-[#C8202F] uppercase tracking-wider">
                    {b.board}
                  </span>
                  <span className="text-[11px] text-[#59635F]">{b.city}</span>
                </div>
                <p className="font-semibold text-sm text-[#172B2A] group-hover:text-[#C8202F]">
                  {b.name}
                </p>
                <p className="mt-1 flex items-start gap-1 text-xs text-[#59635F]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#C8202F]" />
                  <span className="line-clamp-2">{b.address}</span>
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] group-hover:text-[#C8202F]">
                Visit Campus <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Modal>
  );
}
