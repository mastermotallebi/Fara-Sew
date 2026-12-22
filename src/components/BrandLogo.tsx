import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden bg-[#fbfaf6] shrink-0 ${
            compact ? 'px-2 py-0.5 h-10' : 'px-2.5 py-1 h-11'
          } ${isLightText ? 'shadow-sm ring-1 ring-white/20' : 'border border-[var(--brand-border)]'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`${BRAND.persianName} | ${BRAND.subtitleName}`}
            className="h-full w-auto max-w-[120px] object-contain"
            referrerPolicy="no-referrer"
          />
        </span>

        {!compact && (
          <span className="flex flex-col leading-none text-right">
            <span
              className={`font-extrabold tracking-tight text-sm lg:text-base whitespace-nowrap ${
                isLightText ? 'text-white' : 'text-[var(--brand-text)]'
              }`}
            >
              {BRAND.persianName}
            </span>
            <span
              className={`text-[10px] font-medium mt-1 whitespace-nowrap ${
                isLightText ? 'text-stone-300' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.subtitleName}
            </span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 ${
              isLightText ? 'text-stone-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
