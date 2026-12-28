import React, { useEffect, useState } from 'react';
import { Home } from 'lucide-react';
import {
  EDUCATION,
  GALLERY_ITEMS,
  PROFILE,
  SERVICES,
  SKILLS,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

const AnimatedCount: React.FC<{ value: number; active: boolean }> = ({
  value,
  active,
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(value);
      return;
    }

    const start = performance.now();
    const duration = 680;
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      setDisplay(Math.round(value * eased));
      if (pct < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, value]);

  return <span className="tabular-nums">{display}</span>;
};

/**
 * Clean minimalist editorial About Me section inspired by the reference:
 * - Crisp white gallery canvas (obsidian in dark mode)
 * - Left: framed monochrome portrait with tiny quiet caption
 * - Right: refined multi-paragraph biography with quiet inline links
 * - Bottom row: 4 horizontal dark navigation buttons jumping to site sections
 */
export const AboutSection: React.FC = () => {
  const { ref: statsRef, isVisible: statsVisible } =
    useScrollReveal<HTMLDivElement>(0.2);

  const factualCounts = [
    { label: 'Core Skills Listed', value: SKILLS.length },
    { label: 'Services Offered', value: SERVICES.length },
    { label: 'Education & Training', value: EDUCATION.length },
    { label: 'Gallery Photos', value: GALLERY_ITEMS.length },
  ];

  const quickButtons = [
    { label: 'My Skills & Tools', href: '#skills' },
    { label: 'Coursework & Study', href: '#work' },
    { label: 'Engineering Services', href: '#services' },
    { label: 'Photo Gallery', href: '#gallery' },
  ];

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 bg-[#FFFFFF] dark:bg-[#0D0D0D] text-[#0A0A0A] dark:text-[#F5F5F5] border-b border-black/8 dark:border-white/10"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Top corner home anchor matching reference */}
        <div className="flex items-center justify-between mb-12 md:mb-14">
          <p className="font-mono text-[12px] tracking-[0.08em] text-[#737373] dark:text-[#8F8F8F]">
            About Me
          </p>
          <a
            href="#home"
            aria-label="Return to top home section"
            className="w-10 h-10 rounded-full bg-[#0A0A0A] text-[#FFFFFF] dark:bg-[#F5F5F5] dark:text-[#080808] inline-flex items-center justify-center hover:opacity-80 transition-opacity"
          >
            <Home className="w-4 h-4" strokeWidth={1.7} />
          </a>
        </div>

        {/* Main Editorial 2-Column Portrait + Biography */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Monochrome Portrait */}
          <Reveal className="md:col-span-5">
            <div className="group aspect-[4/5] w-full overflow-hidden bg-[#EDEDEB] dark:bg-[#161616]">
              <ArchitecturalImage
                src={PROFILE.aboutPortrait}
                alt={`Black and white portrait of ${PROFILE.name}`}
                titleFallback={PROFILE.name}
                objectPosition="object-[50%_18%]"
              />
            </div>
            <p className="mt-2.5 text-[11.5px] text-[#737373] dark:text-[#8A8A8A]">
              Portrait of {PROFILE.name} · {PROFILE.location}
            </p>
          </Reveal>

          {/* Right Editorial Biography Paragraphs */}
          <Reveal delayMs={80} className="md:col-span-7 space-y-5 text-[14.5px] sm:text-[15.5px] leading-[1.75] text-[#222222] dark:text-[#D4D4D4]">
            <p>
              I am{' '}
              <strong className="font-semibold text-[#0A0A0A] dark:text-[#FFFFFF]">
                {PROFILE.name}
              </strong>
              , a civil engineering student born on{' '}
              <span className="tabular-nums">{PROFILE.birthDate}</span> in{' '}
              {PROFILE.location}, building a strong foundation across structural
              design, technical drafting, and modern engineering software.
            </p>

            <p>
              I am currently pursuing a Bachelor of Civil Engineering, focusing
              on structural analysis, reinforced concrete fundamentals,
              geotechnical foundations, surveying, and construction planning. My
              day-to-day software practice centers on{' '}
              <span className="font-medium text-[#0A0A0A] dark:text-[#FFFFFF]">
                AutoCAD
              </span>{' '}
              for 2D technical drawings,{' '}
              <span className="font-medium text-[#0A0A0A] dark:text-[#FFFFFF]">
                ETABS
              </span>{' '}
              for 3D structural frame modeling, and Microsoft Office for
              organized reports and estimation sheets.
            </p>

            <p>
              Alongside my engineering coursework, I actively learn practical
              Artificial Intelligence and prompt engineering through{' '}
              <a
                href={PROFILE.digitalSolutionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#666666] dark:text-[#A3A3A3] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF] transition-colors"
              >
                Digital Solution Nepal
              </a>
              , integrating modern digital workflows into my academic study,
              research, and documentation.
            </p>

            <p>
              Driven by curiosity and discipline, my ambition is to grow into a
              dependable structural and infrastructure engineer capable of
              turning clear technical thinking into resilient, lasting built
              work for communities in Nepal and beyond.
            </p>

            <p className="text-[#525252] dark:text-[#A8A8A8]">
              For academic collaborations, internships, or drafting support, you
              can reach me directly at{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#0A0A0A] dark:text-[#F5F5F5] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-current transition-colors"
              >
                {PROFILE.email}
              </a>{' '}
              or via phone and WhatsApp at{' '}
              <a
                href={`tel:+${PROFILE.whatsappNumber}`}
                className="text-[#0A0A0A] dark:text-[#F5F5F5] font-mono text-[13.5px] tabular-nums underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-current transition-colors"
              >
                {PROFILE.whatsappDisplay}
              </a>
              .
            </p>
          </Reveal>
        </div>

        {/* 4 Centered Dark Pill Action Buttons matching reference */}
        <Reveal className="mt-14 md:mt-16 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {quickButtons.map((btn) => (
            <a
              key={btn.href}
              href={btn.href}
              className="px-6 py-2.5 rounded-full bg-[#0A0A0A] text-[#FFFFFF] dark:bg-[#F5F5F5] dark:text-[#080808] text-[12px] font-medium tracking-[0.01em] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
            >
              {btn.label}
            </a>
          ))}
        </Reveal>

        {/* Quiet Factual Summary Row */}
        <div
          ref={statsRef}
          className="mt-16 pt-10 border-t border-black/8 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
        >
          {factualCounts.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-serif text-4xl font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">
                <AnimatedCount value={stat.value} active={statsVisible} />
              </p>
              <p className="text-[12px] text-[#737373] dark:text-[#8F8F8F]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
