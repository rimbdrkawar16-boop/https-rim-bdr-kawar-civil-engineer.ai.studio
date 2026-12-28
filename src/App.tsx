import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AcademicShowcaseSection } from './components/AcademicShowcaseSection';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { Toast } from './components/Toast';
import { useTheme } from './hooks/useTheme';
import { downloadCv } from './utils/cvGenerator';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [prefillSubject, setPrefillSubject] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleDownloadCv = useCallback(() => {
    downloadCv();
    showToast('CV downloaded (Rim_Bdr_Kawar_CV.html — open and print to save as PDF).');
  }, [showToast]);

  const handleInquiryJump = useCallback((subject: string) => {
    setPrefillSubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A] dark:bg-[#080808] dark:text-[#F5F5F5] transition-colors duration-200">
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:bg-[#0A0A0A] focus:text-[#FAFAFA] dark:focus:bg-[#F5F5F5] dark:focus:text-[#080808] focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadCv={handleDownloadCv}
      />

      <main id="main-content">
        <HeroSection
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadCv={handleDownloadCv}
        />
        <AboutSection />
        <SkillsSection />
        <AcademicShowcaseSection onInquireTopic={handleInquiryJump} />
        <ServicesSection onSelectService={handleInquiryJump} />
        <GallerySection />
        <ContactSection
          prefillSubject={prefillSubject}
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadCv={handleDownloadCv}
          onNotify={showToast}
        />
      </main>

      <BackToTop />
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
