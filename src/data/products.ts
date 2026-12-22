import type { CategoryId } from './categories';

import mensPajamaImg from '../assets/images/product_cotton_pajama_set_1797943573300.jpg';
import womensHomewearImg from '../assets/images/product_womens_homewear_set_1797943575832.jpg';
import fabricRollsImg from '../assets/images/product_fabric_rolls_knit_1797943575323.jpg';
import tshirtPackImg from '../assets/images/product_oversized_tshirt_pack_1797943575447.jpg';
import fleeceJoggerImg from '../assets/images/product_fleece_hoodie_jogger_1797943576084.jpg';
import cottonJoggerSvg from '../assets/images/product_cotton_jogger.svg';
import viscoseTunicSvg from '../assets/images/product_viscose_tunic.svg';
import ribCollarSvg from '../assets/images/product_rib_collar_fabric.svg';
import thermalSetSvg from '../assets/images/product_mens_thermal_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  moq: number;
  unitLabel: string;
  packNote: string;
  sizeRange: string;
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'shiba-mens-cotton-set',
    title: 'ست راحتی مردانه نخ پنبه مدل کلاسیک دو تکه',
    englishModel: 'SH-104 · Cotton Lounge Set',
    brandName: 'پوشاک شیبا',
    categoryId: 'mens-lounge',
    categoryLabel: 'راحتی مردانه',
    image: mensPajamaImg,
    gallery: [mensPajamaImg, cottonJoggerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پخش عمده',
    bestSellerRank: 1,
    moq: 6,
    unitLabel: 'ست',
    packNote: 'بسته‌بندی جین ۶ تایی (ترکیب سایز M تا 2XL)',
    sizeRange: 'M · L · XL · 2XL',
    shortDescription:
      'ست تیشرت و شلوار راحتی مردانه با پارچه گردباف نخ پنبه یکرو، دوخت صنعتی دقیق و رنگ‌بندی ثابت ویژه فروش عمده.',
    fullDescription:
      'این مدل یکی از اقلام پایه و پرفروش بخش راحتی مردانه مجموعه فراهانی است. استفاده از نخ پنبه تنفس‌پذیر با بافت لطیف، برش آزاد و کمری کش‌بند دار باعث شده برای بوتیک‌ها، فروشگاه‌های پوشاک و آنلاین‌شاپ‌ها انتخابی مناسب در تمام فصول باشد. اطلاعات و قیمت همکاری درج‌شده در این صفحه نمایشی است.',
    variants: [
      {
        id: 'sh104-taupe-lxl',
        label: 'خاکستری گرم / ذغالی · سری M تا XL',
        colorName: 'خاکستری گرم / ذغالی',
        colorHex: '#6c665f',
        optionGroupLabel: 'سری سایزبندی',
        optionValue: 'M · L · XL (جین ۶ تایی)',
        price: 485000,
        originalPrice: 540000,
        stock: 60,
        image: mensPajamaImg,
      },
      {
        id: 'sh104-charcoal-2xl',
        label: 'ذغالی مات · سری L تا 2XL',
        colorName: 'ذغالی مات',
        colorHex: '#2f3130',
        optionGroupLabel: 'سری سایزبندی',
        optionValue: 'L · XL · 2XL (جین ۶ تایی)',
        price: 498000,
        originalPrice: 550000,
        stock: 48,
        image: mensPajamaImg,
      },
      {
        id: 'sh104-navy-all',
        label: 'سرمه‌ای تیره · سری کامل',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#243242',
        optionGroupLabel: 'سری سایزبندی',
        optionValue: 'M · L · XL · 2XL',
        price: 510000,
        stock: 0,
        image: mensPajamaImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه یکرو سوپر ۳۰ (تولید داخلی مجموعه)' },
      { label: 'حداقل سفارش عمده', value: '۶ ست (۱ جین کامل سایزبندی)' },
      { label: 'بازه سایزبندی', value: 'M، L، XL و 2XL (به‌صورت سری)' },
      { label: 'نوع یقه و دوخت', value: 'یقه گرد کشباف ضدتغییر فرم · دوخت میاندوز' },
      { label: 'واحد قیمت‌گذاری', value: 'قیمت همکاری نمایشی برای هر ست' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب تک‌سایز در سفارش عمده وجود دارد؟',
        answer: 'در سفارش‌های بالای تیراژ جین، هماهنگی تک‌سایز یا رنگ‌بندی دلخواه از طریق تماس با شعبه تولیدی (09124456241) امکان‌پذیر است.',
      },
      {
        question: 'زمان آماده‌سازی سفارش‌های عمده چقدر است؟',
        answer: 'برای اقلام موجود در انبار شعبه بازار بزرگ ارسال سریع انجام می‌شود و برای سفارش‌های تولید اختصاصی زمان‌بندی با شعبه تولیدی هماهنگ می‌گردد.',
      },
    ],
  },
  {
    id: 'shiba-womens-viscose-set',
    title: 'ست خانگی زنانه ویسکوز پنبه دکمه‌دار مدل آرامش',
    englishModel: 'SH-208 · Viscose Homewear',
    brandName: 'پوشاک شیبا',
    categoryId: 'womens-lounge',
    categoryLabel: 'راحتی زنانه',
    image: womensHomewearImg,
    gallery: [womensHomewearImg, viscoseTunicSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'جدید',
    bestSellerRank: 2,
    moq: 6,
    unitLabel: 'ست',
    packNote: 'بسته ۶ تایی با ترکیب رنگ‌بندی پرفروش',
    sizeRange: '38 · 40 · 42 · 44',
    shortDescription:
      'پیراهن یقه برگردان دکمه‌دار همراه با شلوار آزاد نخی، لطیف، سبک و مناسب تأمین مستقیم بوتیک‌های پوشاک زنانه.',
    fullDescription:
      'ست خانگی زنانه مدل آرامش با الهام از طراحی‌های مینیمال و رنگ‌های خنثی، ترکیب لطافت ویسکوز و ایستایی پنبه را ارائه می‌دهد. جزئیات دوخت تمیز، جیب کاربردی سینه و کش راحت کمر برای مشتریان خانگی جذابیت بالایی ایجاد می‌کند. مشخصات و قیمت‌ها نمونه هستند.',
    variants: [
      {
        id: 'sh208-sage-3844',
        label: 'سبز مریم‌گلی / کرم · ۳۸ تا ۴۴',
        colorName: 'سبز مریم‌گلی و کرم',
        colorHex: '#7d9387',
        optionGroupLabel: 'سایزبندی جین',
        optionValue: '38 تا 44 (بسته ۶ ست)',
        price: 560000,
        originalPrice: 620000,
        stock: 42,
        image: womensHomewearImg,
      },
      {
        id: 'sh208-ivory-free',
        label: 'شیری / استخوانی · فری‌سایز آزاد',
        colorName: 'شیری و استخوانی',
        colorHex: '#dfd9cb',
        optionGroupLabel: 'سایزبندی جین',
        optionValue: 'Free Size (مناسب 38 تا 46)',
        price: 545000,
        stock: 36,
        image: womensHomewearImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب ویسکوز پنبه تنفس‌پذیر با بافت لطیف' },
      { label: 'حداقل سفارش عمده', value: '۶ ست (۱ بسته کامل)' },
      { label: 'سایزبندی', value: 'سایز ۳۸ تا ۴۴ یا فری‌سایز آزاد' },
      { label: 'تعداد رنگ‌بندی', value: '۲ پالت رنگ خنثی در کاتالوگ نمونه' },
    ],
    faqs: [
      {
        question: 'آیا پارچه این ست بعد از شستشو تغییر رنگ یا آبرفت دارد؟',
        answer: 'در فرآیند تولید، نکات مراقبت شستشو با آب سرد به فروشندگان اعلام می‌شود. برای دریافت مشخصات دقیق گرماژ و آزمایش بافت با شعبه تولیدی تماس بگیرید.',
      },
    ],
  },
  {
    id: 'shiba-basic-tshirt-pack',
    title: 'تیشرت روزمره و بیسیک نخ پنبه سوپر یقه گرد',
    englishModel: 'SH-301 · Combed Cotton Tee',
    brandName: 'پوشاک شیبا',
    categoryId: 'everyday-basics',
    categoryLabel: 'پوشاک روزمره و بیسیک',
    image: tshirtPackImg,
    gallery: [tshirtPackImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد همکاری',
    bestSellerRank: 3,
    moq: 12,
    unitLabel: 'عدد',
    packNote: 'جین ۱۲ عددی (ترکیب رنگ و سایز استاندارد)',
    sizeRange: 'S · M · L · XL · 2XL',
    shortDescription:
      'تیشرت پایه با گرماژ مناسب، یقه کشباف متراکم و بافت نرم برای چاپ اختصاصی، بوتیک‌ها و آنلاین‌شاپ‌ها.',
    fullDescription:
      'تیشرت‌های بیسیک پوشاک شیبا با الگوی استاندارد و تن‌خور منظم در رنگ‌های کاربردی مشکی، ذغالی، کرم، خاکی و زیتونی عرضه می‌شوند. این مدل به دلیل مصرف بالای بازار و قیمت همکاری مستقیم از تولیدی، گزینه اصلی برای تکمیل ویترین فروشگاه‌ها است. قیمت‌ها نمایشی هستند.',
    variants: [
      {
        id: 'sh301-mix-12',
        label: 'میکس ۵ رنگ خنثی · جین ۱۲ تایی',
        colorName: 'میکس ۵ رنگ خنثی',
        colorHex: '#4f514b',
        optionGroupLabel: 'نوع بسته‌بندی',
        optionValue: 'S تا 2XL (میکس ۵ رنگ)',
        price: 215000,
        originalPrice: 245000,
        stock: 180,
        image: tshirtPackImg,
      },
      {
        id: 'sh301-black-12',
        label: 'مشکی پرکلاغی · تک‌رنگ عمده',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#181817',
        optionGroupLabel: 'نوع بسته‌بندی',
        optionValue: 'M تا 2XL (تک‌رنگ)',
        price: 205000,
        stock: 120,
        image: tshirtPackImg,
      },
      {
        id: 'sh301-olive-12',
        label: 'زیتونی مات · تک‌رنگ عمده',
        colorName: 'زیتونی مات',
        colorHex: '#636d53',
        optionGroupLabel: 'نوع بسته‌بندی',
        optionValue: 'M تا XL (تک‌رنگ)',
        price: 215000,
        stock: 96,
        image: tshirtPackImg,
      },
    ],
    specs: [
      { label: 'بافت و نخ (نمونه)', value: 'نخ پنبه سوپر کامپکت (یقه کشباف ضخیم)' },
      { label: 'حداقل سفارش عمده', value: '۱۲ عدد (۱ جین کامل)' },
      { label: 'کاربرد پیشنهادی', value: 'فروش روزمره بوتیک، آنلاین‌شاپ و سفارش خام' },
      { label: 'بازه سایزبندی', value: 'S تا 2XL' },
    ],
    faqs: [
      {
        question: 'آیا امکان سفارش تیشرت خام برای چاپ برند خودمان وجود دارد؟',
        answer: 'بله، برای تیراژ عمده و تولید اختصاصی با رنگ یا لیبل سفارشی می‌توانید با شعبه تولیدی هماهنگ کنید.',
      },
    ],
  },
  {
    id: 'shiba-knit-fabric-rolls',
    title: 'پارچه گردباف یکرو و اینترلاک پنبه (فروش طاقه‌ای)',
    englishModel: 'TX-501 · Circular Knit Fabric',
    brandName: 'مجموعه فراهانی',
    categoryId: 'fabrics',
    categoryLabel: 'تولید پارچه و خرجکار',
    image: fabricRollsImg,
    gallery: [fabricRollsImg, ribCollarSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    moq: 10,
    unitLabel: 'کیلوگرم',
    packNote: 'حداقل سفارش ۱ طاقه (حدود ۲۰ تا ۲۵ کیلوگرم نمونه)',
    sizeRange: 'عرض ۱۸۰ سانتی‌متر (لوله‌ای / طاقه)',
    shortDescription:
      'تولید مستقیم پارچه گردباف نخ پنبه یکرو، اینترلاک و لاکرا‌دار ویژه تولیدکنندگان پوشاک و کارگاه‌های دوخت.',
    fullDescription:
      'بخش نساجی مجموعه فراهانی با بیش از سه دهه تجربه، انواع پارچه‌های پایه پوشاک راحتی و روزمره را در رنگ‌بندی‌های فصلی و ثابت تولید و عرضه می‌کند. قیمت درج‌شده به‌ازای هر کیلوگرم و صرفاً جهت نمایش ساختار سفارش است.',
    variants: [
      {
        id: 'tx501-charcoal',
        label: 'ذغالی ملانژ · عرض ۱۸۰ سانت',
        colorName: 'ذغالی ملانژ',
        colorHex: '#3c3e40',
        optionGroupLabel: 'نوع بافت',
        optionValue: 'یکرو پنبه ۳۰ (عرض ۱۸۰)',
        price: 385000,
        originalPrice: 410000,
        stock: 250,
        image: fabricRollsImg,
      },
      {
        id: 'tx501-olive',
        label: 'سبز زیتونی · عرض ۱۸۰ سانت',
        colorName: 'سبز زیتونی',
        colorHex: '#6c7a5f',
        optionGroupLabel: 'نوع بافت',
        optionValue: 'اینترلاک ۲ رو (عرض ۱۸۰)',
        price: 420000,
        stock: 160,
        image: fabricRollsImg,
      },
      {
        id: 'tx501-sand',
        label: 'کرمی شنی · عرض ۱۸۰ سانت',
        colorName: 'کرمی شنی',
        colorHex: '#cfc2ad',
        optionGroupLabel: 'نوع بافت',
        optionValue: 'ریب / کشباف لاکرادار',
        price: 405000,
        stock: 140,
        image: fabricRollsImg,
      },
    ],
    specs: [
      { label: 'نوع بافت (نمونه)', value: 'گردباف یکرو، اینترلاک و کشباف لاکرا‌دار' },
      { label: 'حداقل مقدار سفارش', value: '۱۰ کیلوگرم (تکمیل طاقه با هماهنگی تولیدی)' },
      { label: 'عرض طاقه', value: '۱۸۰ سانتی‌متر استاندارد خط برش' },
      { label: 'مناسب برای', value: 'کارگاه‌های تولید پوشاک، تیشرت و ست راحتی' },
    ],
    faqs: [
      {
        question: 'آیا امکان رنگرزی اختصاصی بر اساس کالیته مشتری وجود دارد؟',
        answer: 'برای سفارش‌های تیراژ بالا، شرایط بافت و رنگرزی اختصاصی از طریق شعبه تولیدی (09124456241) بررسی می‌شود.',
      },
    ],
  },
  {
    id: 'shiba-fleece-crewneck-set',
    title: 'ست دورس و شلوار جاگر پاییزه توکرکی',
    englishModel: 'SH-402 · Brushed Fleece Set',
    brandName: 'پوشاک شیبا',
    categoryId: 'autumn-winter',
    categoryLabel: 'گرم و پاییزه',
    image: fleeceJoggerImg,
    gallery: [fleeceJoggerImg, thermalSetSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    moq: 6,
    unitLabel: 'ست',
    packNote: 'بسته ۶ تایی با مچ و کمر کشباف همرنگ',
    sizeRange: 'M · L · XL · 2XL',
    shortDescription:
      'سویشرت یقه گرد و شلوار جاگر ضخیم دو نخ پنبه با بافت داخلی نرم و مناسب کالکشن پاییز و زمستان.',
    fullDescription:
      'مدل پاییزه دورس و جاگر پوشاک شیبا برای روزهای سرد سال و استفاده روزمره بیرونی و خانگی طراحی شده است. مچ‌های کشباف، بند کمر هم‌رنگ و رنگ‌های پاییزی ذغالی و طوسی اوت‌میل، فروش سریع در بوتیک‌ها را تضمین می‌کند. قیمت‌ها نمونه هستند.',
    variants: [
      {
        id: 'sh402-charcoal',
        label: 'ذغالی سیر · جین ۶ تایی',
        colorName: 'ذغالی سیر',
        colorHex: '#3f4042',
        optionGroupLabel: 'بازه سایز',
        optionValue: 'M · L · XL · 2XL',
        price: 790000,
        originalPrice: 860000,
        stock: 36,
        image: fleeceJoggerImg,
      },
      {
        id: 'sh402-oatmeal',
        label: 'اوت‌میل روشن (ملانژ) · جین ۶ تایی',
        colorName: 'اوت‌میل ملانژ',
        colorHex: '#d5d0c5',
        optionGroupLabel: 'بازه سایز',
        optionValue: 'M · L · XL',
        price: 790000,
        stock: 24,
        image: fleeceJoggerImg,
      },
    ],
    specs: [
      { label: 'نوع پارچه (نمونه)', value: 'دورس توکرکی پنبه ضخیم فصل سرد' },
      { label: 'حداقل سفارش عمده', value: '۶ ست (۱ جین)' },
      { label: 'جزئیات طراحی', value: 'یقه، سرآستین و دم‌پای کشباف یک‌دست' },
      { label: 'سایزبندی', value: 'M تا 2XL' },
    ],
    faqs: [
      {
        question: 'آیا امکان خرید تکی فقط بلوز یا فقط شلوار جاگر هست؟',
        answer: 'در بخش فروش عمده شعبه بازار بزرگ (09125215465) می‌توانید موجودی سری تک‌تکه را استعلام کنید.',
      },
    ],
  },
  {
    id: 'shiba-cotton-jogger',
    title: 'شلوار راحتی و اسلش مردانه نخ پنبه یکرو',
    englishModel: 'SH-112 · Everyday Cotton Jogger',
    brandName: 'پوشاک شیبا',
    categoryId: 'mens-lounge',
    categoryLabel: 'راحتی مردانه',
    image: cottonJoggerSvg,
    gallery: [cottonJoggerSvg],
    hasVariants: true,
    bestSellerRank: 6,
    moq: 12,
    unitLabel: 'عدد',
    packNote: 'جین ۱۲ عددی در رنگ‌های مشکی، ذغالی و طوسی',
    sizeRange: 'M · L · XL · 2XL',
    shortDescription:
      'شلوار راحتی جیب‌دار با کمر کشباف پهن، بند تنظیم و دم‌پای مچ‌دار برای استفاده روزمره و خانگی.',
    fullDescription:
      'مدل SH-112 یک شلوار راحتی پرگردش در بازار عمده است که با دوخت مستحکم و الگوی استاندارد برای مشتریان با سلیقه کلاسیک عرضه می‌شود. مشخصات و قیمت نمایشی است.',
    variants: [
      {
        id: 'sh112-charcoal',
        label: 'ذغالی مات · جین ۱۲ تایی',
        colorName: 'ذغالی مات',
        colorHex: '#2b2d2c',
        optionGroupLabel: 'سری سایز',
        optionValue: 'M تا 2XL',
        price: 295000,
        stock: 96,
        image: cottonJoggerSvg,
      },
      {
        id: 'sh112-khaki',
        label: 'خاکی گرم · جین ۱۲ تایی',
        colorName: 'خاکی گرم',
        colorHex: '#8d877a',
        optionGroupLabel: 'سری سایز',
        optionValue: 'M تا XL',
        price: 295000,
        stock: 60,
        image: cottonJoggerSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'نخ پنبه گردباف با ضخامت چهارفصل' },
      { label: 'حداقل سفارش', value: '۱۲ عدد (۱ جین)' },
      { label: 'جزئیات', value: 'جیب بغل عمیق · کمر کش و بند پنبه‌ای' },
    ],
    faqs: [],
  },
  {
    id: 'shiba-viscose-tunic',
    title: 'تونیک راحتی خانگی زنانه ویسکوز یقه دکمه‌دار',
    englishModel: 'SH-214 · Relaxed Home Tunic',
    brandName: 'پوشاک شیبا',
    categoryId: 'womens-lounge',
    categoryLabel: 'راحتی زنانه',
    image: viscoseTunicSvg,
    gallery: [viscoseTunicSvg],
    hasVariants: false,
    bestSellerRank: 7,
    moq: 6,
    unitLabel: 'عدد',
    packNote: 'بسته ۶ عددی سری سایز یا فری‌سایز',
    sizeRange: '38 · 40 · 42 · 44',
    shortDescription:
      'تونیک آستین کوتاه با دکمه‌های چوبی نما و تن‌خور خنک و آزاد مناسب فصل بهار و تابستان.',
    fullDescription:
      'طراحی ساده و همه‌پسند در رنگ‌های سبز مریم‌گلی و کرم استخوانی که برای آنلاین‌شاپ‌ها و فروشگاه‌های لباس خانگی انتخابی پرفروش و کم‌ریسک است.',
    variants: [
      {
        id: 'sh214-sage',
        label: 'سبز مریم‌گلی · بسته ۶ تایی',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#596e60',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'Free Size (38 تا 44)',
        price: 310000,
        originalPrice: 345000,
        stock: 72,
        image: viscoseTunicSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'ویسکوز سبک و لطیف' },
      { label: 'حداقل سفارش', value: '۶ عدد' },
      { label: 'فصل پیشنهادی', value: 'بهار و تابستان (قابل استفاده خانگی چهارفصل)' },
    ],
    faqs: [],
  },
  {
    id: 'shiba-rib-collar-trim',
    title: 'پارچه کشباف و خرجکار یقه و مچ (عرضه‌ طاقه‌ای)',
    englishModel: 'TX-510 · Ribbed Knit Trim',
    brandName: 'مجموعه فراهانی',
    categoryId: 'fabrics',
    categoryLabel: 'تولید پارچه و خرجکار',
    image: ribCollarSvg,
    gallery: [ribCollarSvg],
    hasVariants: false,
    bestSellerRank: 8,
    moq: 10,
    unitLabel: 'کیلوگرم',
    packNote: 'تکمیل طاقه و همرنگ‌سازی با پارچه بدنه',
    sizeRange: 'عرض ۱۲۰ سانتی‌متر لوله‌ای',
    shortDescription:
      'کشباف یک‌در‌یک و دو‌در‌دو با خاصیت برگشت‌پذیری بالا ویژه یقه تیشرت، سرآستین و دم‌پای دورس.',
    fullDescription:
      'تأمین هم‌زمان پارچه اصلی و خرجکار همرنگ یکی از مزیت‌های مستقیم کار با مجموعه تولیدی پوشاک شیبا برای کارگاه‌های پوشاک است.',
    variants: [
      {
        id: 'tx510-set',
        label: 'مجموعه رنگ‌های اصلی تولیدی',
        colorName: 'ذغالی / شنی / زیتونی / سرمه‌ای',
        colorHex: '#2c2e2c',
        optionGroupLabel: 'نوع بافت',
        optionValue: 'کشباف 1x1 و 2x2 لاکرادار',
        price: 365000,
        stock: 150,
        image: ribCollarSvg,
      },
    ],
    specs: [
      { label: 'کاربرد', value: 'یقه تیشرت، کمر شلوار، مچ سویشرت و دورس' },
      { label: 'حداقل سفارش', value: '۱۰ کیلوگرم' },
      { label: 'ویژگی', value: 'قابلیت همرنگ‌سازی با پارچه‌های بدنه مجموعه' },
    ],
    faqs: [],
  },
  {
    id: 'shiba-thermal-set',
    title: 'ست بلوز و شلوار گرم خانگی و زیرپوش پاییزه',
    englishModel: 'SH-415 · Thermal Lounge Set',
    brandName: 'پوشاک شیبا',
    categoryId: 'autumn-winter',
    categoryLabel: 'گرم و پاییزه',
    image: thermalSetSvg,
    gallery: [thermalSetSvg],
    hasVariants: true,
    bestSellerRank: 9,
    moq: 6,
    unitLabel: 'ست',
    packNote: 'بسته ۶ ست با سایزبندی کامل',
    sizeRange: 'M · L · XL · 2XL',
    shortDescription:
      'ست آستین بلند و شلوار گرم با بافت وافل حرارتی برای حفظ گرما در روزهای سرد بدون ایجاد ضخامت اضافه.',
    fullDescription:
      'یک گزینه کلاسیک و بادوام برای فروش عمده در نیمه دوم سال، تولید شده با مچ‌های کشباف منظم و دوخت راحت درزها.',
    variants: [
      {
        id: 'sh415-slate',
        label: 'سرمه‌ای دودی · سری کامل',
        colorName: 'سرمه‌ای دودی',
        colorHex: '#2c3743',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'M · L · XL · 2XL',
        price: 540000,
        originalPrice: 590000,
        stock: 48,
        image: thermalSetSvg,
      },
      {
        id: 'sh415-black',
        label: 'مشکی مات · سری کامل',
        colorName: 'مشکی مات',
        colorHex: '#1c1d1f',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'M · L · XL · 2XL',
        price: 540000,
        stock: 30,
        image: thermalSetSvg,
      },
    ],
    specs: [
      { label: 'نوع بافت (نمونه)', value: 'بافت حرارتی لطیف مناسب فصل سرد' },
      { label: 'حداقل سفارش', value: '۶ ست' },
      { label: 'رنگ‌بندی', value: 'سرمه‌ای دودی و مشکی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
