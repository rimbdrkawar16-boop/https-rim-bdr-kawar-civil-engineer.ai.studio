import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Building2,
  CalendarRange,
  Check,
  Cpu,
  DraftingCompass,
  FileSpreadsheet,
  PenTool,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
} from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import { Reveal } from './Reveal';

const STORAGE_KEY = 'rbk-skill-levels';

const SKILL_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  AutoCAD: DraftingCompass,
  ETABS: Box,
  'Civil Engineering': Building2,
  'Structural Design': Ruler,
  'Microsoft Office': FileSpreadsheet,
  'Technical Drawing': PenTool,
  'Project Planning': CalendarRange,
  'AI Tools & Learning': Cpu,
};

function getInitialLevels(): Record<string, number> {
  const defaults: Record<string, number> = {};
  SKILLS.forEach((s) => {
    defaults[s.name] = s.proficiency;
  });

  if (typeof window === 'undefined') return defaults;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    SKILLS.forEach((s) => {
      const val = parsed[s.name];
      if (typeof val === 'number' && val >= 0 && val <= 100) {
        defaults[s.name] = Math.round(val);
      }
    });
  } catch {
    // ignore storage errors
  }
  return defaults;
}

export const SkillsSection: React.FC = () => {
  const [levels, setLevels] = useState<Record<string, number>>(getInitialLevels);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(levels));
    } catch {
      // ignore storage errors
    }
  }, [levels]);

  const handleLevelChange = (name: string, nextValue: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(nextValue)));
    setLevels((prev) => ({ ...prev, [name]: clamped }));
  };

  const handleReset = () => {
    const defaults: Record<string, number> = {};
    SKILLS.forEach((s) => {
      defaults[s.name] = s.proficiency;
    });
    setLevels(defaults);
  };

  return (
    <section
      id="skills"
      className="py-20 md:py-28 bg-[#F4F4F3] dark:bg-[#0C0C0C] border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-black/10 dark:border-white/10">
          <div>
            <p className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-3">
              02 · Core Competencies
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F5F5F5]">
              My Skills
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] max-w-lg">
              Technical drafting tools, structural analysis fundamentals, AI learning, and project coordination workflows.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {editing && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[12px] font-medium border border-black/15 dark:border-white/15 text-[#525252] dark:text-[#B5B5B5] hover:text-[#0A0A0A] dark:hover:text-[#FFFFFF] hover:border-black/40 dark:hover:border-white/40 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setEditing((prev) => !prev)}
              aria-pressed={editing}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                editing
                  ? 'bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#080808]'
                  : 'border border-black/20 dark:border-white/20 text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              {editing ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Edit Skill Levels</span>
                </>
              )}
            </button>
          </div>
        </Reveal>

        {editing && (
          <p className="mt-5 text-[12.5px] text-[#525252] dark:text-[#A3A3A3]">
            Adjust any slider below to update your personal comfort level. Changes save automatically in your browser.
          </p>
        )}

        {/* Balanced 2x4 Grid for 8 Skill Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.name] || DraftingCompass;
            const currentLevel = levels[skill.name] ?? skill.proficiency;

            return (
              <Reveal key={skill.name} delayMs={Math.min(idx * 45, 220)}>
                <article className="group h-full p-6 bg-[#FAFAFA] dark:bg-[#111111] border border-black/10 dark:border-white/10 hover:border-black/35 dark:hover:border-white/35 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] tabular-nums">
                        {skill.index}.
                      </span>
                      <Icon
                        className="w-5 h-5 text-[#525252] dark:text-[#A3A3A3] group-hover:text-[#0A0A0A] dark:group-hover:text-[#FFFFFF] transition-colors"
                        strokeWidth={1.4}
                      />
                    </div>

                    <div className="mt-6">
                      <h3 className="font-serif text-[25px] leading-tight font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">
                        {skill.name}
                      </h3>
                      <p className="text-[12px] text-[#737373] dark:text-[#929292] mt-1">
                        {skill.discipline}
                      </p>
                      <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#404040] dark:text-[#B5B5B5]">
                        {skill.description}
                      </p>

                      {skill.link && (
                        <a
                          href={skill.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#0A0A0A] dark:text-[#F5F5F5] underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-current transition-colors"
                        >
                          <span>{skill.linkLabel || 'Learn More'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between text-[11px] text-[#666666] dark:text-[#949494] mb-2">
                      <span>{skill.levelLabel}</span>
                      <span className="font-mono tabular-nums text-[#0A0A0A] dark:text-[#F5F5F5]">
                        {currentLevel}%
                      </span>
                    </div>

                    {editing ? (
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={currentLevel}
                        aria-label={`Adjust proficiency level for ${skill.name}`}
                        onChange={(e) =>
                          handleLevelChange(skill.name, Number(e.target.value))
                        }
                        className="skill-slider w-full cursor-pointer"
                      />
                    ) : (
                      <div className="h-[2px] w-full bg-black/10 dark:bg-white/12 overflow-hidden">
                        <div
                          className="h-full bg-[#0A0A0A] dark:bg-[#F5F5F5] origin-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                          style={{ width: `${currentLevel}%` }}
                        />
                      </div>
                    )}

                    <div className="mt-5 pt-4 border-t border-black/8 dark:border-white/8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-[#525252] dark:text-[#9E9E9E]">
                      {skill.tools.map((tool, tIdx) => (
                        <React.Fragment key={tool}>
                          <span>{tool}</span>
                          {tIdx < skill.tools.length - 1 && (
                            <span aria-hidden="true" className="opacity-45">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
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
