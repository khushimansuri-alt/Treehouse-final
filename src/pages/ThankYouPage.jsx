import { Link } from 'react-router-dom';
import { CheckCircle2, Home } from 'lucide-react';
import { useDocumentMeta } from '../utils/useDocumentMeta';

export default function ThankYouPage() {
  useDocumentMeta({
    title: 'Thank You | Tree House High School',
    description: 'Thank you for submitting your admission enquiry to Tree House High School.',
  });

  return (
    <section className="section-pad bg-[#F7F4EE] min-h-[60vh] flex items-center">
      <div className="container-site text-center max-w-xl mx-auto space-y-5">
        <CheckCircle2 className="mx-auto h-14 w-14 text-[#0F3D2E]" />
        <h1 className="text-fluid-hero text-[#14211B]">Thank You!</h1>
        <p className="text-base text-[#5B6B63]">
          Your admission enquiry has been received. Our campus admissions counsellor will call you within 1 working day.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#C8202F] px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-[#A81A27] transition-colors"
          >
            <Home className="h-4 w-4" />
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
