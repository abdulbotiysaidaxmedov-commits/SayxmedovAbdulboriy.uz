import { useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  onOpenContact: () => void;
}

export function ContactFooter({ onOpenContact }: ContactFooterProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission blocked
    }
  };

  return (
    <footer id="murojaat" className="bg-[#0B1120] pt-16 pb-10 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-sky-400">Hamkorlik va savollar</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Murojaat uchun
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Yangi robototexnika, dasturlash loyihalari yoki tanlovlar bo'yicha takliflar uchun bemalol bog'laning.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 shadow-[0_0_28px_-6px_rgba(56,189,248,0.6)] transition-all duration-150 hover:bg-sky-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer md:self-auto"
          >
            <Send className="h-4 w-4" />
            <span>Bog'lanish</span>
          </button>
        </div>

        {/* Contact Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Phone */}
          <div className="glass-card flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-[0_0_32px_-12px_rgba(56,189,248,0.28)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 shrink-0">
                <Phone className="h-5 w-5 text-sky-400" />
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sky-400" />
                    <span>Nusxalandi</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Nusxalash</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5">
              <p className="text-xs font-medium text-slate-300">Telefon raqami</p>
              <a
                href={PROFILE.phoneHref}
                className="mt-1 block font-mono text-lg font-semibold text-white tabular-nums hover:text-sky-400 transition-colors"
              >
                {PROFILE.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Telegram */}
          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-[0_0_32px_-12px_rgba(56,189,248,0.28)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 shrink-0">
                <Send className="h-5 w-5 text-sky-400" />
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-sky-400 transition-colors shrink-0" />
            </div>

            <div className="mt-5">
              <p className="text-xs font-medium text-slate-300">Telegram</p>
              <p className="mt-1 font-mono text-lg font-semibold text-white group-hover:text-sky-400 transition-colors">
                {PROFILE.telegramHandle}
              </p>
            </div>
          </a>

          {/* Instagram */}
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-[0_0_32px_-12px_rgba(56,189,248,0.28)] sm:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 shrink-0">
                <Instagram className="h-5 w-5 text-sky-400" />
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-sky-400 transition-colors shrink-0" />
            </div>

            <div className="mt-5 min-w-0">
              <p className="text-xs font-medium text-slate-300">Instagram</p>
              <p className="mt-1 font-mono text-base font-semibold text-white break-all group-hover:text-sky-400 transition-colors">
                {PROFILE.instagramHandle}
              </p>
            </div>
          </a>
        </div>

        {/* Quiet Footer Line */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-5">
            <a href="#haqida" className="hover:text-sky-400 transition-colors">
              Haqida
            </a>
            <a href="#konikmalar" className="hover:text-sky-400 transition-colors">
              Ko'nikmalar
            </a>
            <a href="#yutuqlar" className="hover:text-sky-400 transition-colors">
              Yutuqlar
            </a>
            <a href="#loyihalar" className="hover:text-sky-400 transition-colors">
              Loyihalar
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
