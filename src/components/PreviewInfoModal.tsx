import { useEffect } from 'react';
import { X, Phone, Send, Factory } from 'lucide-react';
import { BRAND } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

export function PreviewInfoModal() {
  const { isPreviewInfoOpen, setIsPreviewInfoOpen } = useStore();

  useEffect(() => {
    if (!isPreviewInfoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPreviewInfoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isPreviewInfoOpen, setIsPreviewInfoOpen]);

  if (!isPreviewInfoOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="درباره پوشاک شیبا و راه‌های همکاری"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsPreviewInfoOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-3xl shadow-2xl border border-[var(--brand-border)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 bg-[var(--brand-dark)] text-white flex items-center justify-between">
          <BrandLogo tone="light" />
          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(false)}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs sm:text-sm text-[var(--brand-text)]/85 leading-relaxed">
            {BRAND.description}
          </p>

          <div className="space-y-2.5 text-xs">
            {BRAND.branches.map((branch) => (
              <a
                key={branch.id}
                href={`tel:${branch.phone}`}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[var(--brand-surface-alt)] hover:bg-[var(--brand-primary-soft)] transition-colors"
              >
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[var(--brand-secondary)] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[var(--brand-text)]">{branch.title}</p>
                    <p className="text-[var(--brand-muted)] mt-0.5">{branch.subtitle}</p>
                  </div>
                </div>
                <bdi dir="ltr" className="text-xs font-extrabold text-[var(--brand-primary)] tabular-nums shrink-0">
                  {branch.phoneDisplay}
                </bdi>
              </a>
            ))}

            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[var(--brand-surface-alt)] hover:bg-[var(--brand-primary-soft)] transition-colors"
            >
              <div className="flex items-start gap-2.5">
                <Send className="w-4 h-4 text-[var(--brand-secondary)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[var(--brand-text)]">کانال تلگرام پخش عمده</p>
                  <p className="text-[var(--brand-muted)] mt-0.5">مشاهده مدل‌های جدید و رنگ‌بندی</p>
                </div>
              </div>
              <bdi dir="ltr" className="text-xs font-extrabold text-[var(--brand-secondary)] shrink-0">
                @{BRAND.telegramHandle}
              </bdi>
            </a>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl border border-[var(--brand-border)] text-[11px] text-[var(--brand-muted)] leading-relaxed">
              <Factory className="w-4 h-4 text-[var(--brand-secondary)] shrink-0 mt-0.5" />
              <p>{BRAND.previewNotice}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(false)}
            className="w-full py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
}
