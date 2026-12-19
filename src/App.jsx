import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import CookieNotice from './components/CookieNotice';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';

const IntroductionPage = lazy(() => import('./pages/IntroductionPage'));
const OurAimPage = lazy(() => import('./pages/OurAimPage'));
const AdmissionPage = lazy(() => import('./pages/AdmissionPage'));
const CurriculumPage = lazy(() => import('./pages/CurriculumPage'));
const NewsArticlesPage = lazy(() => import('./pages/NewsArticlesPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BranchPage = lazy(() => import('./pages/BranchPage'));
const ThankYouPage = lazy(() => import('./pages/ThankYouPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const EnquiryModal = lazy(() => import('./components/EnquiryModal'));
const CampusSelectorModal = lazy(() => import('./components/CampusSelectorModal'));
const BrochureModal = lazy(() => import('./components/BrochureModal'));
const VisitModal = lazy(() => import('./components/VisitModal'));

gsap.registerPlugin(ScrollTrigger);

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AutoPopupManager({ onTrigger }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === '/admission' || pathname === '/contact-us') return;
    if (sessionStorage.getItem('ths_enquiry_dismissed')) return;

    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('ths_enquiry_dismissed')) {
        onTrigger();
      }
    }, 12000);

    const onMouseLeave = (e) => {
      if (e.clientY <= 0 && !sessionStorage.getItem('ths_enquiry_dismissed')) {
        onTrigger();
      }
    };

    const onScroll = () => {
      if (window.innerWidth < 768) {
        const scrolledPct = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
        if (scrolledPct >= 0.5 && !sessionStorage.getItem('ths_enquiry_dismissed')) {
          onTrigger();
        }
      }
    };

    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname, onTrigger]);

  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF8F2]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#064E3B] border-t-transparent" />
    </div>
  );
}

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [campusSelectorOpen, setCampusSelectorOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [visitBranch, setVisitBranch] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (t) => {
    setToast(t);
    setTimeout(() => setToast(null), 5000);
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Preloader />
        <CustomCursor />
        <ScrollToTopOnRouteChange />
        <AutoPopupManager onTrigger={() => setEnquiryOpen(true)} />
        <Toast toast={toast} onDismiss={() => setToast(null)} />

        <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#172B2A]">
          <Navbar onOpenEnquiry={() => setEnquiryOpen(true)} />
          <main className="flex-1">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage
                      onOpenEnquiry={() => setEnquiryOpen(true)}
                      onOpenCampusSelector={() => setCampusSelectorOpen(true)}
                      onOpenBrochure={() => setBrochureOpen(true)}
                    />
                  }
                />
                <Route path="/introduction" element={<IntroductionPage />} />
                <Route path="/our-aim" element={<OurAimPage />} />
                <Route path="/admission" element={<AdmissionPage />} />
                <Route path="/curriculum/:board" element={<CurriculumPage />} />
                <Route path="/news-articles" element={<NewsArticlesPage />} />
                <Route path="/testimonials" element={<TestimonialsPage />} />
                <Route path="/contact-us" element={<ContactPage />} />
                <Route
                  path="/branches/:slug"
                  element={
                    <BranchPage
                      onOpenVisit={(branchName) => setVisitBranch(branchName)}
                      onToast={showToast}
                    />
                  }
                />
                <Route
                  path="/branches/:slug/:section"
                  element={
                    <BranchPage
                      onOpenVisit={(branchName) => setVisitBranch(branchName)}
                      onToast={showToast}
                    />
                  }
                />
                <Route path="/thank-you" element={<ThankYouPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingActions onOpenEnquiry={() => setEnquiryOpen(true)} />
          <CookieNotice />

          <Suspense fallback={null}>
            <EnquiryModal
              open={enquiryOpen}
              onClose={() => setEnquiryOpen(false)}
              onToast={showToast}
            />
            <CampusSelectorModal
              open={campusSelectorOpen}
              onClose={() => setCampusSelectorOpen(false)}
            />
            <BrochureModal
              open={brochureOpen}
              onClose={() => setBrochureOpen(false)}
              onToast={showToast}
            />
            <VisitModal
              open={Boolean(visitBranch)}
              defaultBranch={visitBranch || ''}
              onClose={() => setVisitBranch(null)}
              onToast={showToast}
            />
          </Suspense>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
