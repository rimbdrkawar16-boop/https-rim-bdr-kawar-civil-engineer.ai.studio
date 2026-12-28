import React, { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onDownloadCv,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(y / docHeight, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener('keydown', onKey);
    }
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#FAFAFA]/90 dark:bg-[#080808]/90 backdrop-blur-md border-b border-black/10 dark:border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Minimal hairline scroll progress indicator */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#0A0A0A] dark:bg-[#F5F5F5] origin-left transition-transform duration-75 ease-out pointer-events-none"
          style={{ transform: `scaleX(${scrollPct})` }}
        />

        {/* Strict 3-zone Top Bar Contract */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Minimalist RK Monogram */}
          <a
            href="#home"
            aria-label={`${PROFILE.name} — Home`}
            className={`font-serif text-[22px] sm:text-2xl font-medium tracking-[0.1em] whitespace-nowrap shrink-0 hover:opacity-70 transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-current ${
              scrolled
                ? 'text-[#0A0A0A] dark:text-[#F5F5F5]'
                : 'text-[#FFFFFF]'
            }`}
          >
            {PROFILE.shortMark}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden md:flex items-center gap-7 text-[13px] font-medium tracking-wide transition-colors ${
              scrolled
                ? 'text-[#525252] dark:text-[#A8A8A8]'
                : 'text-white/75'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-current hover:after:w-full after:transition-all after:duration-200 ${
                  scrolled
                    ? 'hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF]'
                    : 'hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-medium tracking-[0.04em] hover:opacity-85 transition-all whitespace-nowrap shrink-0 ${
                scrolled
                  ? 'bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808]'
                  : 'bg-[#FFFFFF] text-[#080808]'
              }`}
            >
              Contact Me
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors ${
                scrolled
                  ? 'text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-white/10'
                  : 'text-[#FFFFFF] hover:bg-white/10'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-[84%] max-w-xs bg-[#FAFAFA] dark:bg-[#0D0D0D] border-l border-black/10 dark:border-white/10 p-6 flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-black/10 dark:border-white/10">
              <span className="font-serif text-2xl font-medium tracking-[0.08em] text-[#0A0A0A] dark:text-[#F5F5F5]">
                {PROFILE.shortMark}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 inline-flex items-center justify-center text-[#0A0A0A] dark:text-[#F5F5F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 flex items-baseline justify-between border-b border-black/8 dark:border-white/8 text-xl font-serif text-[#0A0A0A] dark:text-[#F5F5F5] hover:opacity-70 transition-opacity"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-[#737373] dark:text-[#8A8A8A] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-5 inline-flex items-center justify-center w-full py-3.5 text-sm font-medium bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808]"
              >
                Contact Me
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-black/10 dark:border-white/10 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                onDownloadCv();
                setMobileOpen(false);
              }}
              className="w-full py-3 px-4 border border-black/15 dark:border-white/15 inline-flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#0A0A0A] dark:text-[#F5F5F5]"
            >
              <Download className="w-3.5 h-3.5" />
              Download CV
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-full py-3 px-4 border border-black/15 dark:border-white/15 inline-flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#0A0A0A] dark:text-[#F5F5F5]"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
