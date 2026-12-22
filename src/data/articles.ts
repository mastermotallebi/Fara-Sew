import heroShibaImg from '../assets/images/hero_shiba_loungewear_1797943573271.jpg';
import fabricRollsImg from '../assets/images/product_fabric_rolls_knit_1797943575323.jpg';
import tshirtPackImg from '../assets/images/product_oversized_tshirt_pack_1797943575447.jpg';
import womensHomewearImg from '../assets/images/product_womens_homewear_set_1797943575832.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-wholesale-guide',
    title: 'راهنمای خرید عمده لباس راحتی برای بوتیک‌ها و آنلاین‌شاپ‌ها',
    excerpt:
      'چطور با انتخاب رنگ‌بندی خنثی، ترکیب سایز درست و تأمین مستقیم از تولیدی، سرعت گردش سرمایه فروشگاه را بالا ببریم؟',
    content: [
      'در خرید عمده پوشاک راحتی، انتخاب مدل‌های پایه با رنگ‌بندی ثابت و کاربردی باعث می‌شود کمترین حجم از سرمایه فروشنده به‌صورت تک‌سایز باقی بماند.',
      'توجه به همخوانی پارچه، کیفیت دوخت یقه و کش کمر در کنار همکاری مستقیم با مجموعه‌ای که هم تولید پارچه و هم خط دوخت دارد، ثبات کیفیت بین سفارش‌های متوالی را تضمین می‌کند.',
      'در پوشاک شیبا (مجموعه فراهانی) سفارش‌ها به‌صورت جین‌های کامل از شعبه بازار بزرگ و تیراژ اختصاصی از شعبه تولیدی هماهنگ می‌شوند.',
    ],
    author: 'مجموعه فراهانی',
    dateLabel: 'راهنمای همکاری',
    readTime: '۵ دقیقه',
    image: heroShibaImg,
    featured: true,
  },
  {
    id: 'art-knit-fabric-types',
    title: 'تفاوت پارچه یکرو، اینترلاک و دورس در تولید لباس راحتی',
    excerpt: 'شناخت ساختار بافت و کاربرد هر پارچه در فصول گرم و سرد برای انتخاب دقیق‌تر.',
    content: [
      'پارچه یکرو پنبه با وزن سبک و تنفس بالا بهترین انتخاب برای تیشرت و ست‌های راحتی چهارفصل و تابستانه است.',
      'اینترلاک بافت دوروی متراکم‌تری دارد و ایستایی بهتری می‌دهد، در حالی که دورس دو نخ و توکرکی برای سویشرت و شلوارهای پاییز و زمستان استفاده می‌شود.',
    ],
    author: 'واحد نساجی شیبا',
    dateLabel: 'دانش پارچه',
    readTime: '۴ دقیقه',
    image: fabricRollsImg,
  },
  {
    id: 'art-basic-tee-colors',
    title: 'انتخاب رنگ‌بندی پرفروش در جین‌های تیشرت بیسیک',
    excerpt: 'چرا طیف رنگ‌های مشکی، ذغالی، کرم و زیتونی کم‌ترین ریسک فروش را دارند؟',
    content: [
      'رنگ‌های خنثی و کلاسیک در تمام فصول تقاضای پیوسته دارند و در ست‌کردن با شلوارهای خانگی و روزمره بسیار منعطف هستند.',
      'میکس رنگ استاندارد در بسته ۱۲ عددی به آنلاین‌شاپ‌ها کمک می‌کند تنوع ویترین خود را بدون خرید تیراژ سنگین حفظ کنند.',
    ],
    author: 'تحریریه پوشاک شیبا',
    dateLabel: 'نکات فروش',
    readTime: '۳ دقیقه',
    image: tshirtPackImg,
  },
  {
    id: 'art-fabric-care',
    title: 'نکات نگهداری و شستشوی لباس‌های نخ پنبه و ویسکوز',
    excerpt: 'توصیه‌های کاربردی برای ارائه به مشتریان نهایی فروشگاه پس از خرید.',
    content: [
      'شستشو با آب سرد (حداکثر ۳۰ درجه)، استفاده از شوینده ملایم و خشک‌کردن در سایه عمر الیاف پنبه و ویسکوز را افزایش داده و ظاهر رنگ را ثابت نگه می‌دارد.',
    ],
    author: 'تحریریه پوشاک شیبا',
    dateLabel: 'نگهداری محصول',
    readTime: '۳ دقیقه',
    image: womensHomewearImg,
  },
];
