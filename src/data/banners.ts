import type { CategoryId } from './categories';

import heroShibaImg from '../assets/images/hero_shiba_loungewear_1797943573271.jpg';
import mensPajamaImg from '../assets/images/product_cotton_pajama_set_1797943573300.jpg';
import womensHomewearImg from '../assets/images/product_womens_homewear_set_1797943575832.jpg';
import fabricRollsImg from '../assets/images/product_fabric_rolls_knit_1797943575323.jpg';
import tshirtPackImg from '../assets/images/product_oversized_tshirt_pack_1797943575447.jpg';
import fleeceJoggerImg from '../assets/images/product_fleece_hoodie_jogger_1797943576084.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerHighlight {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-heritage',
    eyebrow: 'پوشاک شیبا · مجموعه فراهانی',
    title: 'تولید و پخش عمده پوشاک و پارچه',
    subtitle: 'بیش از ۳۰ سال سابقه در بافت پارچه و دوخت انواع لباس‌های راحتی و روزمره ویژه بوتیک‌ها و عمده‌فروشان',
    ctaLabel: 'مشاهده کاتالوگ عمده',
    targetCategory: 'all',
    image: heroShibaImg,
    gradientBg: 'from-[#161715] via-[#1f211e] to-[#2c2f2a]',
  },
  {
    id: 'slide-loungewear',
    eyebrow: 'تأمین مستقیم از تولیدی',
    title: 'ست‌های راحتی مردانه و زنانه',
    subtitle: 'دوخت صنعتی منظم، رنگ‌بندی خنثی و پرفروش با حداقل سفارش جین ۶ تایی از شعبه بازار بزرگ',
    ctaLabel: 'بررسی ست‌های راحتی',
    targetProductId: 'shiba-mens-cotton-set',
    image: mensPajamaImg,
    gradientBg: 'from-[#1a1a18] via-[#2b2a26] to-[#3c3a34]',
  },
  {
    id: 'slide-fabrics',
    eyebrow: 'واحد نساجی مجموعه فراهانی',
    title: 'تولید مستقیم پارچه‌های گردباف',
    subtitle: 'یکرو، اینترلاک و کشباف لاکرا‌دار همراه با خرجکار همرنگ ویژه کارگاه‌های تولید پوشاک',
    ctaLabel: 'مشاهده پارچه‌ها',
    targetCategory: 'fabrics',
    image: fabricRollsImg,
    gradientBg: 'from-[#171c19] via-[#253129] to-[#1a1a18]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-mens',
    tag: 'فروش عمده جینی',
    title: 'راحتی مردانه',
    subtitle: 'ست‌های نخ پنبه و اسلش',
    categoryId: 'mens-lounge',
    image: mensPajamaImg,
    surfaceGradient: 'from-[#1f201e] via-[#2d2e2b] to-[#3b3934]',
  },
  {
    id: 'quad-womens',
    tag: 'تأمین مستقیم بوتیک',
    title: 'راحتی زنانه',
    subtitle: 'ویسکوز لطیف و تونیک آزاد',
    categoryId: 'womens-lounge',
    image: womensHomewearImg,
    surfaceGradient: 'from-[#232b26] via-[#344239] to-[#1f2621]',
  },
  {
    id: 'quad-basics',
    tag: 'پرفروش چهارفصل',
    title: 'تیشرت و پوشاک بیسیک',
    subtitle: 'پنبه سوپر در ۵ رنگ پایه',
    categoryId: 'everyday-basics',
    image: tshirtPackImg,
    surfaceGradient: 'from-[#242320] via-[#373530] to-[#1b1b19]',
  },
  {
    id: 'quad-fabrics',
    tag: 'بخش نساجی',
    title: 'پارچه و خرجکار',
    subtitle: 'عرضه طاقه‌ای از کارخانه',
    categoryId: 'fabrics',
    image: fabricRollsImg,
    surfaceGradient: 'from-[#1c2329] via-[#27323c] to-[#181c20]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerHighlight[] = [
  { id: 'c-1', name: '۳۰+ سال سابقه', subtitle: 'فعالیت مستمر در پوشاک و نساجی' },
  { id: 'c-2', name: 'شعبه تولیدی', subtitle: 'سفارش تیراژ بالا و بافت پارچه' },
  { id: 'c-3', name: 'شعبه بازار بزرگ', subtitle: 'پخش عمده و تحویل سریع جین' },
  { id: 'c-4', name: 'بوتیک‌ها و مزون‌ها', subtitle: 'تأمین مستقیم بدون واسطه' },
  { id: 'c-5', name: 'آنلاین‌شاپ‌ها', subtitle: 'رنگ‌بندی ثابت و سایزبندی دقیق' },
  { id: 'c-6', name: 'فروشگاه‌های پوشاک', subtitle: 'موجودی چهارفصل اقلام پایه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerHighlight[] = [
  { id: 'c-7', name: 'پارچه یکرو پنبه', subtitle: 'بافت گردباف و عرض ۱۸۰' },
  { id: 'c-8', name: 'اینترلاک و دورس', subtitle: 'ضخامت مناسب فصول مختلف' },
  { id: 'c-9', name: 'کشباف و خرجکار', subtitle: 'یقه، مچ و کمر همرنگ بدنه' },
  { id: 'c-10', name: 'لباس راحتی مردانه', subtitle: 'ست کلاسیک و شلوار اسلش' },
  { id: 'c-11', name: 'لباس راحتی زنانه', subtitle: 'ویسکوز نخی و تن‌خور آزاد' },
  { id: 'c-12', name: 'پخش سراسر کشور', subtitle: 'ارسال باربری و تیپاکس عمده' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-loungewear',
    title: 'ست‌های راحتی مردانه و زنانه',
    subtitle: 'دوخت تمیز و ترکیب رنگ‌های خنثی ویژه فروشگاه‌ها',
    categoryId: 'womens-lounge',
    image: womensHomewearImg,
  },
  {
    id: 'spot-autumn',
    title: 'کالکشن پاییزه و دورس جاگر',
    subtitle: 'آماده ثبت سفارش عمده در جین‌های کامل',
    categoryId: 'autumn-winter',
    image: fleeceJoggerImg,
  },
];
