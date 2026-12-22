export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandContactBranch {
  id: string;
  title: string;
  subtitle: string;
  phone: string;
  phoneDisplay: string;
  role: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  subtitleName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  heritageYears: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  telegramHandle: string;
  telegramUrl: string;
  branches: BrandContactBranch[];
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'pooshakshiba',
  persianName: 'پوشاک شیبا',
  subtitleName: 'مجموعه فراهانی',
  latinName: 'pooshakshiba · Farahani',
  domainTitle: 'تولید و پخش عمده پوشاک و پارچه',
  slogan: 'بیش از ۳۰ سال اصالت در تولید مستقیم پوشاک و پارچه',
  heritageYears: '۳۰+',
  description:
    'پوشاک شیبا (مجموعه فراهانی) با بیش از ۳۰ سال سابقه فعالیت در صنعت پوشاک و نساجی، تولیدکننده و پخش‌کننده عمده انواع لباس‌های راحتی، پوشاک روزمره و پارچه‌های گردباف برای بوتیک‌ها، فروشگاه‌ها، آنلاین‌شاپ‌ها و عمده‌فروشان سراسر کشور است.',
  previewNotice:
    'قیمت‌های همکاری، موجودی انبار و حداقل تعداد سفارش درج‌شده در این کاتالوگ نمایشی هستند؛ برای استعلام قیمت روز و ثبت سفارش عمده با شعب فروش تماس بگیرید.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/441280504_970416511384259_1555620997650012083_n_53435e71.jpg`,
  telegramHandle: 'poshakshibaa',
  telegramUrl: 'https://t.me/poshakshibaa',
  branches: [
    {
      id: 'production-branch',
      title: 'شعبه تولیدی',
      subtitle: 'سفارش تیراژ بالا و تولید پارچه',
      phone: '09124456241',
      phoneDisplay: '۰۹۱۲ ۴۴۵ ۶۲۴۱',
      role: 'هماهنگی تولید اختصاصی و سفارش عمده مستقیم',
    },
    {
      id: 'bazaar-branch',
      title: 'شعبه بازار بزرگ',
      subtitle: 'پخش عمده و تأمین سریع فروشگاه‌ها',
      phone: '09125215465',
      phoneDisplay: '۰۹۱۲ ۵۲۱ ۵۴۶۵',
      role: 'استعلام قیمت همکاری، رنگ‌بندی و ارسال جین',
    },
  ],
  palette: {
    primary: '#1f2421',
    primaryHover: '#111412',
    primarySoft: 'rgba(31, 36, 33, 0.09)',
    secondary: '#3f5a4a',
    background: '#f7f6f2',
    surface: '#ffffff',
    surfaceAlt: '#f0eee8',
    text: '#161615',
    muted: '#5f5e59',
    border: '#e4e1d8',
    dark: '#1a1a18',
    darkElevated: '#252522',
  },
  searchKeywords: [
    'ست راحتی مردانه',
    'ست خانگی زنانه',
    'تیشرت پنبه سوپر',
    'پارچه یکرو و دورس',
    'اسلش راحتی',
    'بلوز و شلوار گرم',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
