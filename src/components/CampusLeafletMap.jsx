import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { BRANCHES } from '../data/branchesData';
import { CAMPUS_CONFIG } from '../config/campuses';

const CITIES = ['All', 'Mumbai', 'Pune', 'Vadodara'];

export default function CampusLeafletMap() {
  const mapRef = useRef(null);
  const instanceRef = useRef(null);
  const markersRef = useRef([]);
  const [cityFilter, setCityFilter] = useState('All');
  const [selectedSlug, setSelectedSlug] = useState('virar');

  const filtered =
    cityFilter === 'All' ? BRANCHES : BRANCHES.filter((b) => b.city === cityFilter);
  const activeBranch = BRANCHES.find((b) => b.slug === selectedSlug) || filtered[0] || BRANCHES[0];

  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [19.8, 73.2],
      zoom: 6,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    instanceRef.current = map;

    return () => {
      map.remove();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = instanceRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const bounds = [];
    filtered.forEach((b) => {
      const cfg = CAMPUS_CONFIG[b.slug];
      if (!cfg) return;
      const isSelected = b.slug === activeBranch.slug;
      const marker = L.circleMarker([cfg.lat, cfg.lng], {
        radius: isSelected ? 10 : 8,
        fillColor: isSelected ? '#C8202F' : '#064E3B',
        color: '#FFFFFF',
        weight: 2.5,
        fillOpacity: 0.95,
      })
        .addTo(map)
        .bindTooltip(`${b.shortName} (${b.board})`, { direction: 'top' })
        .on('click', () => setSelectedSlug(b.slug));

      markersRef.current.push(marker);
      bounds.push([cfg.lat, cfg.lng]);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 11 });
    }
  }, [cityFilter, activeBranch.slug, filtered]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow text-[#C8202F] block">Regional Presence</span>
          <h2 className="mt-1 text-fluid-h2 text-[#172B2A]">Interactive Campus Locator</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {CITIES.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => {
                setCityFilter(city);
                const first = city === 'All' ? BRANCHES[0] : BRANCHES.find((b) => b.city === city);
                if (first) setSelectedSlug(first.slug);
              }}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                cityFilter === city
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-white text-[#172B2A] border border-[#E7EAE5] hover:border-[#064E3B]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 overflow-hidden rounded-[12px] border border-[#E7EAE5] bg-[#E7EAE5] min-h-[340px] z-10">
          <div ref={mapRef} className="h-full w-full min-h-[340px]" />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-[12px] bg-[#FFFFFF] p-6 border border-[#E7EAE5]">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {filtered.map((b) => (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => setSelectedSlug(b.slug)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    b.slug === activeBranch.slug
                      ? 'bg-[#C8202F] text-white'
                      : 'bg-[#FAF8F2] text-[#172B2A] hover:border-[#064E3B]'
                  }`}
                >
                  {b.shortName}
                </button>
              ))}
            </div>

            <div className="pt-2">
              <span className="eyebrow text-[#C8202F] block">{activeBranch.board}</span>
              <h3 className="mt-1 text-fluid-h3 text-[#172B2A]">{activeBranch.name}</h3>
              <p className="mt-2 text-sm text-[#59635F]">{activeBranch.address}</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#172B2A]">
                <Phone className="h-4 w-4 text-[#C8202F]" />
                {activeBranch.phones.join(' / ')}
              </p>
            </div>
          </div>

          <div className="pt-5 flex flex-wrap gap-3">
            <Link
              to={`/branches/${activeBranch.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#064E3B] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#16845B] transition-colors"
            >
              View Campus <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                activeBranch.mapQuery
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E7EAE5] px-5 py-2.5 text-[13.5px] font-semibold text-[#172B2A] hover:border-[#064E3B]"
            >
              Get directions <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
