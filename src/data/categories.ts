export type CategoryId =
  | 'all'
  | 'mens-lounge'
  | 'womens-lounge'
  | 'everyday-basics'
  | 'fabrics'
  | 'autumn-winter';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات عمده',
    shortTitle: 'همه',
    description: 'کاتالوگ کامل لباس‌های راحتی، پوشاک روزمره و پارچه‌های تولیدی پوشاک شیبا',
  },
  {
    id: 'mens-lounge',
    title: 'راحتی مردانه',
    shortTitle: 'راحتی مردانه',
    description: 'ست‌های نخی، شلوار اسلش و لباس خانگی مردانه در جین‌های کامل',
  },
  {
    id: 'womens-lounge',
    title: 'راحتی زنانه',
    shortTitle: 'راحتی زنانه',
    description: 'ست‌های ویسکوز و پنبه، تونیک و لباس‌های خانگی سبک با تن‌خور آزاد',
  },
  {
    id: 'everyday-basics',
    title: 'پوشاک روزمره و بیسیک',
    shortTitle: 'روزمره',
    description: 'تیشرت‌های پنبه سوپر و پوشاک پایه پرفروش ویژه بوتیک‌ها و آنلاین‌شاپ‌ها',
  },
  {
    id: 'fabrics',
    title: 'تولید پارچه و خرجکار',
    shortTitle: 'پارچه',
    description: 'عرضه طاقه‌ای پارچه‌های یکرو، اینترلاک، دورس و کشباف یقه و مچ',
  },
  {
    id: 'autumn-winter',
    title: 'گرم و پاییزه',
    shortTitle: 'پاییزه',
    description: 'دورس توکرکی، سویشرت، جاگر و ست‌های حرارتی پاییز و زمستان',
  },
];
