import React from 'react';
import {
  ArrowUpRight,
  Box,
  DraftingCompass,
  FileText,
  Layers,
  PenTool,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal } from './Reveal';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  '01': DraftingCompass,
  '02': Box,
  '03': PenTool,
  '04': Layers,
  '05': FileText,
};

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-[#F4F4F3] dark:bg-[#0C0C0C] border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-black/10 dark:border-white/10">
          <div>
            <p className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-3">
              04 · Capabilities
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F5F5F5]">
              My Services
            </h2>
          </div>
          <p className="text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] max-w-md">
            Thoughtful, dependable drafting and engineering documentation support for firms, contractors, and academic collaborations.
          </p>
        </Reveal>

        {/* Luxury Monochrome Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.index] || DraftingCompass;
            const spanLast = idx === SERVICES.length - 1;

            return (
              <Reveal
                key={service.index}
                delayMs={Math.min(idx * 55, 220)}
                className={spanLast ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <article className="group h-full p-7 sm:p-8 bg-[#FAFAFA] dark:bg-[#111111] border border-black/10 dark:border-white/10 hover:border-black/35 dark:hover:border-white/35 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] tabular-nums">
                        {service.index}.
                      </span>
                      <Icon
                        className="w-5 h-5 text-[#525252] dark:text-[#A3A3A3] group-hover:text-[#0A0A0A] dark:group-hover:text-[#FFFFFF] transition-colors"
                        strokeWidth={1.4}
                      />
                    </div>

                    <div className={spanLast ? 'mt-7 lg:flex lg:items-start lg:justify-between lg:gap-10' : 'mt-7'}>
                      <div className={spanLast ? 'lg:max-w-lg' : ''}>
                        <h3 className="font-serif text-[28px] leading-[1.15] font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] text-[#737373] dark:text-[#949494]">
                          {service.subtitle}
                        </p>
                        <p className="mt-4 text-[14px] leading-[1.7] text-[#404040] dark:text-[#B8B8B8]">
                          {service.description}
                        </p>
                      </div>

                      <div className={spanLast ? 'mt-5 lg:mt-1 lg:min-w-[200px] lg:text-right' : 'mt-5'}>
                        <p className="text-[11.5px] text-[#737373] dark:text-[#8F8F8F] mb-1.5">
                          Typical Scope
                        </p>
                        <div className="text-[12.5px] text-[#262626] dark:text-[#D4D4D4] leading-[1.7]">
                          {service.deliverables.join(' · ')}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-black/8 dark:border-white/8 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11.5px] text-[#737373] dark:text-[#8F8F8F] tabular-nums">
                      {service.turnaround}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0A0A0A] dark:text-[#F5F5F5] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-current transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
