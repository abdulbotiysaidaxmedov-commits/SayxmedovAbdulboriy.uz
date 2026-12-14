import { useState } from 'react';
import { Box, BrainCircuit, Code2, Cpu, Globe, Puzzle, Terminal } from 'lucide-react';
import { SKILLS, type SkillCategory, type SkillItem } from '../data/portfolioData';

const SKILL_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'hardware', label: 'Elektronika va 3D' },
  { id: 'programming', label: 'Dasturlash' },
  { id: 'ai', label: "AI va Ma'lumotlar" },
];

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  switch (iconKey) {
    case 'tinkercad':
      return <Box className="h-6 w-6 text-sky-400" strokeWidth={1.8} />;
    case 'vscode':
      return <Code2 className="h-6 w-6 text-sky-400" strokeWidth={1.8} />;
    case 'colab':
      return <BrainCircuit className="h-6 w-6 text-sky-400" strokeWidth={1.8} />;
    case 'scratch':
      return <Puzzle className="h-6 w-6 text-sky-400" strokeWidth={1.8} />;
    case 'python':
      return <Terminal className="h-6 w-6 text-sky-400" strokeWidth={1.8} />;
    case 'arduino':
      return <Cpu className="h-6 w-6 text-sky-400" strokeWidth={1.8} />;
    case 'web':
      return <Globe className="h-6 w-6 text-sky-400" strokeWidth={1.8} />;
  }
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const visibleSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="konikmalar" className="border-b border-slate-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-400">Texnologik bilimlar</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Ko'nikmalar va vositalar
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Dasturlash, 3D modellashtirish, elektron sxemalar va sun'iy intellekt bo'yicha kundalik foydalaniladigan asosiy platformalar.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Ko'nikmalar toifasi"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-1.5"
          >
            {SKILL_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-sky-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="glass-card group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-[0_0_32px_-12px_rgba(56,189,248,0.28)]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 transition-colors group-hover:border-sky-400/50 group-hover:bg-sky-400/15 shrink-0">
                    <SkillIcon iconKey={skill.iconKey} />
                  </div>
                  <span className="text-xs font-medium text-slate-300">
                    {skill.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
                  {skill.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-400">
                  {skill.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {skill.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
