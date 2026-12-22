import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'layers'
  | 'scissors'
  | 'package'
  | 'sparkles'
  | 'snowflake'
  | 'factory'
  | 'tag';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-mens-set',
    title: 'راحتی مردانه',
    icon: 'shirt',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ست راحتی مردانه نخ پنبه دو تکه',
        caption: 'تولید مستقیم با پارچه گردباف داخلی، در جین‌های ۶ تایی با ترکیب سایز کامل M تا 2XL.',
        accentLabel: 'پخش عمده',
        targetProductId: 'shiba-mens-cotton-set',
        gradientClass: 'from-[#1a1a18] via-[#2c2b27] to-[#1a1a18]',
      },
      {
        id: 'st-1-2',
        headline: 'رنگ‌بندی ثابت ویژه بوتیک‌ها',
        caption: 'خاکستری گرم، ذغالی و سرمه‌ای در بسته‌بندی آماده ارسال از شعبه بازار بزرگ.',
        accentLabel: 'تنوع رنگ',
        targetProductId: 'shiba-mens-cotton-set',
        gradientClass: 'from-[#222320] via-[#343632] to-[#1a1a18]',
      },
    ],
  },
  {
    id: 'story-womens-set',
    title: 'راحتی زنانه',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست خانگی ویسکوز پنبه مدل آرامش',
        caption: 'تن‌خور آزاد، دکمه‌دار با پارچه خنک و رنگ‌های مریم‌گلی و استخوانی مناسب تأمین بوتیک.',
        accentLabel: 'کالکشن جدید',
        targetProductId: 'shiba-womens-viscose-set',
        gradientClass: 'from-[#1e2621] via-[#314237] to-[#1a1d1b]',
      },
    ],
  },
  {
    id: 'story-fabrics',
    title: 'تولید پارچه',
    icon: 'layers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پارچه‌های گردباف یکرو و اینترلاک',
        caption: 'تأمین مستقیم طاقه و خرجکار همرنگ برای کارگاه‌های تولید پوشاک با سابقه ۳۰ ساله.',
        accentLabel: 'واحد نساجی',
        targetProductId: 'shiba-knit-fabric-rolls',
        gradientClass: 'from-[#1d2228] via-[#2c343d] to-[#18191a]',
      },
    ],
  },
  {
    id: 'story-basics',
    title: 'تیشرت بیسیک',
    icon: 'tag',
    badge: 'عمده',
    slides: [
      {
        id: 'st-4-1',
        headline: 'تیشرت نخ پنبه سوپر یقه گرد',
        caption: 'عرضه در جین ۱۲ عددی میکس ۵ رنگ خنثی یا تک‌رنگ مشکی و زیتونی.',
        accentLabel: 'پوشاک پایه',
        targetProductId: 'shiba-basic-tshirt-pack',
        gradientClass: 'from-[#1e1d1b] via-[#35332d] to-[#1a1a18]',
      },
    ],
  },
  {
    id: 'story-autumn',
    title: 'ست پاییزه',
    icon: 'snowflake',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست دورس و شلوار جاگر توکرکی',
        caption: 'آماده همکاری فصل سرد در رنگ‌های ذغالی و اوت‌میل ملانژ.',
        accentLabel: 'فصل سرد',
        targetProductId: 'shiba-fleece-crewneck-set',
        gradientClass: 'from-[#222325] via-[#383a3d] to-[#18191b]',
      },
    ],
  },
  {
    id: 'story-jogger',
    title: 'اسلش راحتی',
    icon: 'scissors',
    slides: [
      {
        id: 'st-6-1',
        headline: 'شلوار راحتی و اسلش جیب‌دار',
        caption: 'کمر کشباف پهن با بند تنظیم، پرفروش چهارفصل در جین ۱۲ عددی.',
        accentLabel: 'خط دوخت',
        targetProductId: 'shiba-cotton-jogger',
        gradientClass: 'from-[#242320] via-[#3b3933] to-[#1a1a18]',
      },
    ],
  },
  {
    id: 'story-trim',
    title: 'کشباف و یقه',
    icon: 'package',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کشباف همرنگ بدنه برای تولیدی‌ها',
        caption: 'تأمین هم‌زمان پارچه اصلی و خرجکار یقه و مچ در یک سفارش.',
        accentLabel: 'خرجکار نساجی',
        targetProductId: 'shiba-rib-collar-trim',
        gradientClass: 'from-[#1e2420] via-[#2e3b32] to-[#181a18]',
      },
    ],
  },
  {
    id: 'story-wholesale',
    title: 'همکاری فروش',
    icon: 'factory',
    slides: [
      {
        id: 'st-8-1',
        headline: 'همکاری مستقیم با ۲ شعبه فعال',
        caption: 'شعبه تولیدی (۰۹۱۲۴۴۵۶۲۴۱) و شعبه بازار بزرگ (۰۹۱۲۵۲۱۵۴۶۵) آماده پاسخگویی به همکاران.',
        accentLabel: 'مجموعه فراهانی',
        targetProductId: 'shiba-thermal-set',
        gradientClass: 'from-[#1a1a18] via-[#2a2d2b] to-[#161715]',
      },
    ],
  },
];
