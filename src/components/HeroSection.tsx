import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ImagePlus, Trash2, Upload } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenContact: () => void;
}

const PORTRAIT_STORAGE_KEY = 'abdulboriy_portrait_data_v1';

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const [portraitSrc, setPortraitSrc] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PORTRAIT_STORAGE_KEY);
      if (saved) {
        setPortraitSrc(saved);
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Iltimos, faqat rasm faylini tanlang (JPG, PNG, WebP).');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setUploadError('Rasm hajmi 3 MB dan oshmasligi kerak.');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setPortraitSrc(result);
        try {
          localStorage.setItem(PORTRAIT_STORAGE_KEY, result);
        } catch {
          // Storage full fallback: keep in session state
        }
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleRemovePortrait = () => {
    setPortraitSrc(null);
    setUploadError(null);
    try {
      localStorage.removeItem(PORTRAIT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="haqida"
      className="relative overflow-hidden border-b border-slate-800/80 bg-tech-grid pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle atmospheric sky-blue radial ambient behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-sky-400/10 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-sky-400">
              {PROFILE.roleUz}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,4.6vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              {PROFILE.fullName}
            </h1>

            <p className="mt-2 font-mono text-xs text-slate-400 sm:text-sm">
              {PROFILE.roleEn}
            </p>

            <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 shadow-[0_0_28px_-6px_rgba(56,189,248,0.65)] transition-all duration-150 hover:bg-sky-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A] cursor-pointer"
              >
                Bog'lanish
              </button>

              <a
                href="#loyihalar"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-sky-400/50 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Loyihalarni ko'rish</span>
                <ArrowDownRight className="h-4 w-4 text-sky-400" />
              </a>
            </div>
          </div>

          {/* Right Column: Glowing Portrait Frame with Upload Support */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="relative flex w-full min-h-[340px] sm:min-h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-sky-400/35 bg-slate-900/75 p-3 shadow-[0_0_48px_-14px_rgba(56,189,248,0.35)]">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Portret rasmini yuklash"
              />

              {portraitSrc ? (
                <div className="relative h-full w-full flex-1 overflow-hidden rounded-xl bg-slate-950">
                  <img
                    src={portraitSrc}
                    alt={`${PROFILE.fullName} portreti`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full min-h-[320px] object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-4 pt-10">
                    <span className="text-xs font-medium text-slate-200 truncate">
                      {PROFILE.fullName}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400/60 hover:text-sky-300 transition-colors cursor-pointer"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Almashtirish</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleRemovePortrait}
                        aria-label="Yuklangan rasmni o'chirish"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-slate-300 hover:border-rose-400/60 hover:text-rose-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-b from-slate-900/90 to-[#0B1120] p-6 text-center">
                  {/* Bespoke Geometric Tech Monogram Backdrop */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 280 280"
                    className="mb-5 h-44 w-44 text-sky-400/80"
                    fill="none"
                  >
                    <circle
                      cx="140"
                      cy="140"
                      r="112"
                      stroke="currentColor"
                      strokeOpacity="0.18"
                      strokeWidth="1.2"
                      strokeDasharray="6 6"
                    />
                    <circle
                      cx="140"
                      cy="140"
                      r="86"
                      stroke="currentColor"
                      strokeOpacity="0.32"
                      strokeWidth="1.5"
                    />
                    {/* Minimal stylized portrait silhouette + circuit nodes */}
                    <circle
                      cx="140"
                      cy="112"
                      r="28"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      fill="rgba(56, 189, 248, 0.08)"
                    />
                    <path
                      d="M90 198C94 166 114 150 140 150C166 150 186 166 190 198"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="rgba(56, 189, 248, 0.06)"
                    />
                    <path
                      d="M36 140H58M222 140H244M140 28V50M140 230V252"
                      stroke="currentColor"
                      strokeOpacity="0.4"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="58" cy="140" r="3" fill="#38BDF8" />
                    <circle cx="222" cy="140" r="3" fill="#38BDF8" />
                  </svg>

                  <p className="font-display text-base font-semibold text-white">
                    Portret surati uchun joy
                  </p>
                  <p className="mt-1.5 max-w-[26ch] text-xs leading-relaxed text-slate-400">
                    O'zingizning professional suratingizni yuklab, shu yerda ko'rishingiz mumkin.
                  </p>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-400/20 hover:border-sky-400/70 transition-colors cursor-pointer"
                  >
                    <ImagePlus className="h-4 w-4" />
                    <span>Rasm yuklash</span>
                  </button>

                  {uploadError && (
                    <p role="alert" className="mt-3 text-xs text-rose-400">
                      {uploadError}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Focus Strip Below Hero Split */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-800/70 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="bg-[#0F172A]/95 px-6 py-5 transition-colors hover:bg-slate-900/90"
            >
              <p className="font-mono text-lg font-semibold text-sky-400 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-white">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
