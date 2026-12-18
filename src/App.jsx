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
import EnquiryDrawer from './components/EnquiryDrawer';
import HomePage from './pages/HomePage';

const IntroductionPage = lazy(() => import('./pages/IntroductionPage'));
const OurAimPage = lazy(() => import('./pages/OurAimPage'));
const AdmissionPage = lazy(() => import('./pages/AdmissionPage'));
const CurriculumPage = lazy(() => import('./pages/CurriculumPage'));
const NewsArticlesPage = lazy(() => import('./pages/NewsArticlesPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BranchPage = lazy(() => import('./pages/BranchPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

gsap.registerPlugin(ScrollTrigger);

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F7F4EE]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#0F231C] border-t-transparent" />
    </div>
  );
}

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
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
        <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1C211E]">
          <Navbar onOpenEnquiry={() => setEnquiryOpen(true)} />
          <main className="flex-1">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage onOpenEnquiry={() => setEnquiryOpen(true)} />} />
                <Route path="/introduction" element={<IntroductionPage />} />
                <Route path="/our-aim" element={<OurAimPage />} />
                <Route path="/admission" element={<AdmissionPage />} />
                <Route path="/curriculum/:board" element={<CurriculumPage />} />
                <Route path="/news-articles" element={<NewsArticlesPage />} />
                <Route path="/testimonials" element={<TestimonialsPage />} />
                <Route path="/contact-us" element={<ContactPage />} />
                <Route path="/branches/:slug" element={<BranchPage />} />
                <Route path="/branches/:slug/:section" element={<BranchPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingActions onOpenEnquiry={() => setEnquiryOpen(true)} />
          <EnquiryDrawer open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
