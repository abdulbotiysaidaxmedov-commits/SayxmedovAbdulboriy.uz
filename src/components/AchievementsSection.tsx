import { useEffect, useState } from 'react';
import { Award, Calendar, Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { DEFAULT_ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';

const ACHIEVEMENTS_STORAGE_KEY = 'abdulboriy_achievements_v2';

const EMPTY_FORM: Omit<AchievementItem, 'id'> = {
  title: '',
  issuer: '',
  date: '',
  category: 'Sertifikat',
  description: '',
  isEditablePlaceholder: false,
};

export function AchievementsSection() {
  const [achievements, setAchievements] = useState<AchievementItem[]>(DEFAULT_ACHIEVEMENTS);
  const [hasCustomEdits, setHasCustomEdits] = useState(false);
  const [editingItem, setEditingItem] = useState<AchievementItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formState, setFormState] = useState<Omit<AchievementItem, 'id'>>(EMPTY_FORM);
  const [previewItem, setPreviewItem] = useState<AchievementItem | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AchievementItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAchievements(parsed);
          setHasCustomEdits(true);
        }
      }
    } catch {
      // Keep default placeholders
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setEditingItem(null);
        setIsAddingNew(false);
        setPreviewItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const persist = (nextList: AchievementItem[]) => {
    setAchievements(nextList);
    setHasCustomEdits(true);
    try {
      localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }
  };

  const openEditModal = (item: AchievementItem) => {
    setIsAddingNew(false);
    setEditingItem(item);
    setFormState({
      title: item.title,
      issuer: item.issuer,
      date: item.date,
      category: item.category,
      description: item.description,
      isEditablePlaceholder: false,
    });
  };

  const openAddModal = () => {
    setEditingItem(null);
    setIsAddingNew(true);
    setFormState({
      ...EMPTY_FORM,
      date: '2026-yil',
      category: 'Musobaqa · Sertifikat',
    });
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!formState.title.trim()) return;

    if (isAddingNew) {
      const newItem: AchievementItem = {
        id: `ach-${Date.now()}`,
        title: formState.title.trim(),
        issuer: formState.issuer.trim() || 'Tashkilotchi',
        date: formState.date.trim() || '2026-yil',
        category: formState.category.trim() || 'Sertifikat',
        description: formState.description.trim(),
        isEditablePlaceholder: false,
      };
      persist([newItem, ...achievements]);
      setIsAddingNew(false);
      return;
    }

    if (editingItem) {
      const updated = achievements.map((item) =>
        item.id === editingItem.id
          ? {
              ...item,
              title: formState.title.trim(),
              issuer: formState.issuer.trim() || item.issuer,
              date: formState.date.trim() || item.date,
              category: formState.category.trim() || item.category,
              description: formState.description.trim(),
              isEditablePlaceholder: false,
            }
          : item
      );
      persist(updated);
      setEditingItem(null);
    }
  };

  const handleDelete = (id: string) => {
    const remaining = achievements.filter((item) => item.id !== id);
    persist(remaining);
    setEditingItem(null);
    if (previewItem?.id === id) {
      setPreviewItem(null);
    }
  };

  const handleResetDefaults = () => {
    setAchievements(DEFAULT_ACHIEVEMENTS);
    setHasCustomEdits(false);
    try {
      localStorage.removeItem(ACHIEVEMENTS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section id="yutuqlar" className="border-b border-slate-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-400">
              Musobaqalar, sertifikatlar va mukofotlar
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Erishgan yutuqlar
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Har bir sertifikat va yutuq kartasini bevosita tahrirlashingiz yoki yangisini qo'shishingiz mumkin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {hasCustomEdits && (
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:border-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Namunalarni tiklash</span>
              </button>
            )}

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-xs font-semibold text-sky-300 whitespace-nowrap shrink-0 hover:bg-sky-400/20 hover:border-sky-400/70 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Yutuq qo'shish</span>
            </button>
          </div>
        </div>

        {achievements.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              Hozircha yutuqlar ro'yxati bo'sh
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Yangi sertifikat qo'shing yoki namuna yutuqlarni tiklang.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={openAddModal}
                className="rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300 cursor-pointer"
              >
                Yutuq qo'shish
              </button>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
              >
                Namunalarni tiklash
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item) => (
              <article
                key={item.id}
                className="glass-card group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-[0_0_32px_-12px_rgba(56,189,248,0.28)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-300">
                      <Award className="h-4 w-4 text-sky-400 shrink-0" />
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-slate-200">{item.date}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      aria-label={`${item.title} yutug'ini tahrirlash`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-sky-400/50 hover:text-sky-300 transition-colors shrink-0 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-sky-400">
                    {item.issuer}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="font-semibold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                  >
                    Batafsil ko'rish
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Tahrirlash
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Edit / Add Modal */}
      {(editingItem || isAddingNew) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <h3 id="achievement-modal-title" className="font-display text-xl font-semibold text-white">
                {isAddingNew ? "Yangi yutuq qo'shish" : 'Yutuq ma’lumotlarini tahrirlash'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setIsAddingNew(false);
                }}
                aria-label="Oynani yopish"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label htmlFor="ach-title" className="block text-xs font-medium text-slate-300">
                  Sertifikat yoki yutuq nomi
                </label>
                <input
                  id="ach-title"
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  placeholder="Masalan: Respublika Robototexnika Musobaqasi — 1-o'rin"
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ach-issuer" className="block text-xs font-medium text-slate-300">
                    Tashkilotchi / Tanlov
                  </label>
                  <input
                    id="ach-issuer"
                    type="text"
                    value={formState.issuer}
                    onChange={(e) => setFormState({ ...formState, issuer: e.target.value })}
                    placeholder="Masalan: IT Park / Yoshlar Texnoparki"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="ach-date" className="block text-xs font-medium text-slate-300">
                    Sana
                  </label>
                  <input
                    id="ach-date"
                    type="text"
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    placeholder="Masalan: May 2026"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ach-category" className="block text-xs font-medium text-slate-300">
                  Yo'nalish va turi
                </label>
                <input
                  id="ach-category"
                  type="text"
                  value={formState.category}
                  onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                  placeholder="Masalan: Robototexnika · Sertifikat"
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ach-desc" className="block text-xs font-medium text-slate-300">
                  Qisqacha tavsif
                </label>
                <textarea
                  id="ach-desc"
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  placeholder="Yutuq haqida qisqacha ma'lumot..."
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {editingItem ? (
                  <button
                    type="button"
                    onClick={() => handleDelete(editingItem.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>O'chirish</span>
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(null);
                      setIsAddingNew(false);
                    }}
                    className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    Bekor qilish
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-sky-400 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer"
                  >
                    Saqlash
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-sky-400/30 bg-[#0F172A] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
                <Award className="h-4 w-4" />
                <span>{previewItem.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Yopish"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 id="achievement-preview-title" className="mt-4 font-display text-2xl font-bold text-white">
              {previewItem.title}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span>{previewItem.issuer}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-sky-400" />
                {previewItem.date}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {previewItem.description}
            </p>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => {
                  const target = previewItem;
                  setPreviewItem(null);
                  openEditModal(target);
                }}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-sky-300 cursor-pointer"
              >
                Tahrirlash
              </button>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="rounded-xl bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300 cursor-pointer"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
