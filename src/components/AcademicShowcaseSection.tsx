import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  ACADEMIC_SHOWCASE,
  ShowcaseCategory,
  ShowcaseItem,
} from '../data/portfolioData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

const CATEGORIES: ShowcaseCategory[] = [
  'All',
  'Drafting',
  'Structural',
  'Documentation',
];

interface AcademicShowcaseSectionProps {
  onInquireTopic: (topic: string) => void;
}

export const AcademicShowcaseSection: React.FC<AcademicShowcaseSectionProps> = ({
  onInquireTopic,
}) => {
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>('All');
  const [selected, setSelected] = useState<ShowcaseItem | null>(null);

  const items =
    activeCategory === 'All'
      ? ACADEMIC_SHOWCASE
      : ACADEMIC_SHOWCASE.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section
      id="work"
      className="py-20 md:py-28 border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 border-b border-black/10 dark:border-white/10">
          <div>
            <p className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-3">
              03 · Academic Focus
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F5F5F5]">
              Coursework &amp; Study Areas
            </h2>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] max-w-xl">
              As a current civil engineering student, these showcase cards highlight the core areas I am actively studying rather than finished commercial projects. Completed projects will be added here as I progress.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter study areas by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F0F0EF] dark:bg-[#141414] border border-black/8 dark:border-white/10 self-start lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808]'
                      : 'text-[#525252] dark:text-[#A3A3A3] hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {items.map((item, idx) => (
            <Reveal key={item.id} delayMs={Math.min(idx * 65, 220)}>
              <article className="group h-full flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="text-left w-full h-full flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-current cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414] border border-black/10 dark:border-white/10">
                    <ArchitecturalImage
                      src={item.image}
                      alt={item.title}
                      titleFallback={item.title}
                      cropBorder={item.cropBorder}
                    />
                    <span className="absolute top-3.5 right-3.5 w-9 h-9 inline-flex items-center justify-center bg-[#FAFAFA]/92 text-[#0A0A0A] dark:bg-[#0A0A0A]/88 dark:text-[#F5F5F5] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
                    </span>
                  </div>

                  <div className="pt-5 flex items-center justify-between gap-3 text-[11.5px] text-[#737373] dark:text-[#929292]">
                    <span>
                      {item.index} · {item.category}
                    </span>
                    <span className="font-mono">{item.status}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-[26px] leading-[1.15] font-medium text-[#0A0A0A] dark:text-[#F5F5F5] group-hover:opacity-75 transition-opacity">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] flex-1">
                    {item.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-black/8 dark:border-white/8 flex items-center justify-between gap-3 text-[12px]">
                    <span className="text-[#666666] dark:text-[#969696] truncate">
                      {item.tools.join(' · ')}
                    </span>
                    <span className="font-medium text-[#0A0A0A] dark:text-[#F5F5F5] whitespace-nowrap shrink-0 underline underline-offset-4 decoration-black/25 dark:decoration-white/25 group-hover:decoration-current transition-colors">
                      Details
                    </span>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="study-modal-title"
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAFAFA] dark:bg-[#0D0D0D] border border-black/15 dark:border-white/15">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAFAFA]/95 dark:bg-[#0D0D0D]/95 backdrop-blur-sm border-b border-black/10 dark:border-white/10">
              <span className="text-[12px] text-[#666666] dark:text-[#999999]">
                {selected.category} · {selected.status}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close detail view"
                className="w-9 h-9 inline-flex items-center justify-center bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808] hover:opacity-85 transition-opacity cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#141414] border-b border-black/10 dark:border-white/10">
              <ArchitecturalImage
                src={selected.image}
                alt={selected.title}
                titleFallback={selected.title}
                cropBorder={selected.cropBorder}
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="study-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-medium text-[#0A0A0A] dark:text-[#F5F5F5]"
                >
                  {selected.title}
                </h3>
                <p className="mt-2 text-[12px] text-[#737373] dark:text-[#929292]">
                  Tools: {selected.tools.join(' · ')}
                </p>
              </div>

              <p className="text-[15px] leading-[1.75] text-[#404040] dark:text-[#C4C4C4]">
                {selected.details}
              </p>

              <div className="pt-4 border-t border-black/10 dark:border-white/10">
                <h4 className="text-[12px] font-medium text-[#737373] dark:text-[#8F8F8F] mb-3">
                  Core Topics Covered
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[14px] text-[#262626] dark:text-[#D4D4D4]">
                  {selected.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#737373]">—</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 dark:border-white/10">
                <span className="text-[12px] text-[#737373] dark:text-[#8F8F8F]">
                  Reference photo shown while student projects are in progress.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const topic = selected.title;
                    setSelected(null);
                    onInquireTopic(topic);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808] text-[13px] font-medium hover:opacity-85 transition-opacity cursor-pointer"
                >
                  <span>Connect on This Topic</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
