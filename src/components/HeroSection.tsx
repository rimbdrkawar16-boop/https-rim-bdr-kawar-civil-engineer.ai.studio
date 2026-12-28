import React, { useEffect, useState } from 'react';
import { ArrowDown, Download, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ThemeMode } from '../hooks/useTheme';
import { ArchitecturalImage } from './ArchitecturalImage';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
}

/**
 * Dramatic high-contrast monochrome Hero matching the reference composition:
 * - Obsidian black fading smoothly into soft silver mist at bottom
 * - Large black-and-white portrait anchored on the left
 * - Monumental stacked editorial name overlapping subtly across portrait edge
 * - Tall pill-shaped outlined down-arrow scroll button on the right
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  onToggleTheme,
  onDownloadCv,
}) => {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setParallaxY(Math.min(window.scrollY, 700));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#050505] text-[#F5F5F5] overflow-hidden"
    >
      {/* Dramatic obsidian-to-silver gradient backdrop matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 38%, rgba(255,255,255,0.09) 0%, rgba(10,10,10,0) 48%), linear-gradient(180deg, #050505 0%, #090909 42%, #232323 74%, #9a9a9a 96%, #d6d6d6 100%)',
        }}
      />

      {/* Subtle atmospheric grain feel via faint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Main Hero Stage */}
      <div className="relative flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 md:pt-28 pb-10 flex items-center">
        <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
          {/* Left Dramatic Monochrome Portrait */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start hero-enter">
            <div
              className="group relative w-[86%] sm:w-[70%] lg:w-[105%] max-w-[460px] aspect-[3/4] overflow-hidden bg-[#0E0E0E] will-change-transform"
              style={{
                transform: `translate3d(0, ${parallaxY * 0.08}px, 0)`,
              }}
            >
              <ArchitecturalImage
                src={PROFILE.heroPortrait}
                alt={`Black and white portrait of ${PROFILE.name}`}
                titleFallback={PROFILE.name}
                priority
                objectPosition="object-[50%_15%]"
                className="contrast-[1.18] brightness-[0.95]"
              />
              {/* Soft edge vignette blending portrait into obsidian stage */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/55" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
            </div>
          </div>

          {/* Center Monumental Stacked Name overlapping portrait edge */}
          <div className="lg:col-span-5 relative z-10 lg:-ml-16 xl:-ml-24 text-center lg:text-left hero-enter hero-enter-delay-1">
            <p className="font-mono text-[11px] sm:text-[12px] tracking-[0.22em] text-white/65 mb-4">
              {PROFILE.role.toUpperCase()} · {PROFILE.location.toUpperCase()}
            </p>

            <h1 className="font-serif font-medium text-[#FFFFFF] text-[clamp(3.6rem,9.2vw,7.8rem)] leading-[0.84] tracking-[-0.035em] drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
              <span className="block">Rim Bdr</span>
              <span className="block">Kawar</span>
            </h1>

            <p className="mt-6 text-[14px] sm:text-[15.5px] leading-[1.65] text-white/85 max-w-md mx-auto lg:mx-0">
              {PROFILE.headline} {PROFILE.subheadline}
            </p>

            {/* Clean inline primary actions */}
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#work"
                className="px-6 py-3 bg-[#FFFFFF] text-[#080808] text-[12.5px] font-medium tracking-[0.03em] hover:bg-white/85 transition-colors whitespace-nowrap shrink-0"
              >
                Explore My Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-white/40 text-[#FFFFFF] text-[12.5px] font-medium tracking-[0.03em] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                Contact Me
              </a>
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-[12.5px] text-white/80 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CV</span>
              </button>
            </div>
          </div>

          {/* Right Iconic Tall Pill Outlined Down-Arrow Scroll Button */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end hero-enter hero-enter-delay-2">
            <a
              href="#about"
              aria-label="Scroll to About Me section"
              className="group inline-flex items-center justify-center w-[72px] h-[160px] lg:w-[82px] lg:h-[220px] rounded-full border-[1.5px] border-white/75 text-white hover:bg-white hover:text-[#080808] transition-all duration-300"
            >
              <ArrowDown
                className="w-7 h-7 transition-transform duration-300 group-hover:translate-y-2"
                strokeWidth={1.3}
              />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Utility Bar resting over the silver mist */}
      <div className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-6 pt-4 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#0F0F0F]">
        <div className="flex items-center gap-3 font-medium">
          <span>AutoCAD</span>
          <span aria-hidden="true">·</span>
          <span>ETABS</span>
          <span aria-hidden="true">·</span>
          <span>Structural Design</span>
          <span aria-hidden="true">·</span>
          <span>AI Learning</span>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0A0A0A] text-[#FFFFFF] text-[11.5px] font-medium hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
