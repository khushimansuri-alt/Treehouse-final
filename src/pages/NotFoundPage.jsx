import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { useDocumentMeta } from '../utils/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Tree House High School',
    description: 'The requested page could not be found on Tree House High School.',
  });

  return (
    <section className="section-pad bg-[#F7F4EE] min-h-[65vh] flex items-center">
      <div className="container-site text-center max-w-xl mx-auto space-y-5">
        <span className="eyebrow text-[#C8202F] block">Error 404</span>
        <h1 className="font-display text-fluid-hero text-[#14211B]">
          Page Not Found
        </h1>
        <p className="text-base text-[#5B6B63]">
          The page you are looking for may have moved or is unavailable. Return to the homepage or explore our 7 campuses.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#A81A27] transition-colors"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/contact-us"
            className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D6] bg-white px-6 py-3 text-[14px] font-semibold text-[#14211B] hover:border-[#0F3D2E] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Contact Campuses
          </Link>
        </div>
      </div>
    </section>
  );
}
