import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Cpu, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'robotics', label: 'Robototexnika' },
  { id: 'ai', label: 'Dasturlash va AI' },
  { id: 'circuits', label: '3D va Sxema' },
];

function ProjectVisualFallback({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-[#0F172A] to-sky-950/40 p-6 text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 320 180"
        className="h-32 w-full max-w-[260px] text-sky-400/80"
        fill="none"
      >
        <rect
          x="28"
          y="26"
          width="112"
          height="52"
          rx="10"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(56, 189, 248, 0.08)"
        />
        <rect
          x="180"
          y="26"
          width="112"
          height="52"
          rx="10"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          fill="rgba(15, 23, 42, 0.8)"
        />
        <rect
          x="104"
          y="108"
          width="112"
          height="46"
          rx="10"
          stroke="#38BDF8"
          strokeWidth="1.5"
          fill="rgba(56, 189, 248, 0.12)"
        />
        <path
          d="M84 78V94H160V108M236 78V94H160"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <circle cx="84" cy="52" r="5" fill="#38BDF8" />
        <circle cx="236" cy="52" r="5" fill="#38BDF8" fillOpacity="0.55" />
        <circle cx="160" cy="131" r="5" fill="#38BDF8" />
      </svg>
      <p className="mt-2 font-mono text-xs text-slate-400 truncate max-w-full">{title}</p>
    </div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const visibleProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="loyihalar" className="border-b border-slate-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-400">Amaliy ishlar</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Elektronika va dasturlash loyihalari
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Arduino, ESP32, Tinkercad va Python asosida yaratilgan texnik prototiplar hamda dasturiy yechimlar.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Loyihalar toifasi"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-1.5"
          >
            {PROJECT_TABS.map((tab) => {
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

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const showFallback = !project.imageUrl || failedImages[project.id];
            return (
              <article
                key={project.id}
                className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-[0_0_32px_-12px_rgba(56,189,248,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-slate-950 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {showFallback ? (
                    <ProjectVisualFallback title={project.title} />
                  ) : (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                      <span className="text-sky-400">{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
                    <p className="min-w-0 font-mono text-xs text-slate-300 truncate">
                      {project.tools.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors cursor-pointer"
                    >
                      <span>Batafsil</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0F172A] shadow-2xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-slate-950">
              {!selectedProject.imageUrl || failedImages[selectedProject.id] ? (
                <ProjectVisualFallback title={selectedProject.title} />
              ) : (
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Loyiha oynasini yopish"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-950/85 text-slate-200 hover:border-sky-400/60 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-sky-400">
                  <Cpu className="h-3.5 w-3.5" />
                  {selectedProject.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
              </div>

              <h3 id="project-modal-title" className="mt-3 font-display text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.details}
              </p>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  Asosiy texnik xususiyatlar
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                <p className="font-mono text-xs text-slate-400">
                  Vositalar: {selectedProject.tools.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl bg-sky-400 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer"
                >
                  Yopish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
