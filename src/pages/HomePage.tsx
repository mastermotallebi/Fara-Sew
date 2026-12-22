import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Factory, PhoneCall, Send, Layers } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import fabricRollsImg from '../assets/images/product_fabric_rolls_knit_1797943575323.jpg';

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory } = useStore();

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.categoryId === activeCategory);
  }, [activeCategory]);

  const womensAndFabrics = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.categoryId === 'womens-lounge' || p.categoryId === 'fabrics'
      ),
    []
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Dark Wholesale Featured Offers Section with Top Curved Notch */}
      <section
        id="special-offers-section"
        className="relative bg-[var(--brand-dark)] text-white pt-10 pb-10 sm:pb-12"
      >
        {/* Top Light-to-Dark Curved Dip */}
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[#c2d4c8] hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
              پیشنهادهای همکاری {BRAND.persianName}
            </h2>
            <p className="text-xs text-stone-300 mt-1">
              منتخب لباس‌های راحتی، پوشاک پایه و پارچه با قیمت همکاری نمایشی و حداقل سفارش جین
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-stone-200 hover:text-white transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-[#fbfaf6] text-[var(--brand-dark)] inline-flex items-center justify-center">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="dark"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards (4-col desktop, 2x2 mobile) */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} text-white text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[74%]">
                  <span className="text-[10px] sm:text-xs font-semibold text-[#c7d3cb]">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-stone-300 mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-white/90 group-hover:text-white">
                  <span>مشاهده محصولات</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#fbfaf6] overflow-hidden shadow-lg transform rotate-6 group-hover:rotate-3 transition-transform border border-black/10">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Side Promo Card & Category Tabs */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`کاتالوگ عمده ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} قلم کالا`}
            actionLabel="نمایش همه"
            onAction={() => setActiveCategory('all')}
          />

          {/* Interactive Category Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-xs'
                      : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-secondary)]/60'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          <HorizontalProductCarousel
            products={filteredCatalog}
            promoBanner={
              <button
                type="button"
                onClick={() => navigate('/product/shiba-knit-fabric-rolls')}
                className="w-full rounded-[22px] bg-gradient-to-b from-[#1f2421] via-[#2c362f] to-[#1a1a18] text-white p-5 flex flex-col justify-between text-center shadow-md hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/15 mx-auto">
                    <Layers className="w-6 h-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                    تولید مستقیم پارچه و پوشاک
                  </h3>
                  <p className="text-[11px] text-stone-200 leading-relaxed">
                    ثبت سفارش عمده از کارخانه و تحویل سریع جین از بازار بزرگ
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#fbfaf6] text-[#161615] text-xs font-bold">
                  <span>مشاهده پارچه‌ها</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </div>
              </button>
            }
          />
        </div>
      </section>

      {/* 6. Best Sellers Ranked Section */}
      <BestSellersGrid />

      {/* 7. Dedicated Production Capacity & B2B Reseller Cooperation Section */}
      <section id="cooperation-section" className="py-5 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-[#1a1a18] via-[#252825] to-[#344239] text-white p-6 sm:p-9 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#c7d3cb]">
                  <Factory className="w-4 h-4" />
                  <span>بخش ویژه همکاری با فروشندگان و عمده‌فروشان</span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold leading-snug [text-wrap:balance]">
                  بیش از ۳۰ سال تجربه تولید پوشاک و پارچه در {BRAND.subtitleName}
                </h2>

                <p className="text-xs sm:text-sm text-stone-200 leading-relaxed max-w-2xl">
                  صاحبان بوتیک‌ها، فروشگاه‌های پوشاک، آنلاین‌شاپ‌ها و توزیع‌کنندگان می‌توانند برای تأمین مستقیم لباس‌های راحتی، تیشرت‌های بیسیک و پارچه‌های گردباف با دو شعبه فعال مجموعه در ارتباط باشند.
                </p>

                {/* Branch Contact Cards (Clean hairlines, clickable tel: & Telegram) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {BRAND.branches.map((branch) => (
                    <a
                      key={branch.id}
                      href={`tel:${branch.phone}`}
                      className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 p-4 flex flex-col gap-1 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{branch.title}</span>
                        <PhoneCall className="w-4 h-4 text-[#c2d4c8]" />
                      </div>
                      <span className="text-[11px] text-stone-300">{branch.role}</span>
                      <bdi dir="ltr" className="text-base font-extrabold text-[#fbfaf6] mt-1 tabular-nums text-right">
                        {branch.phoneDisplay}
                      </bdi>
                    </a>
                  ))}
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={BRAND.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#fbfaf6] hover:bg-white text-[#161615] text-xs font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>کانال تلگرام @{BRAND.telegramHandle}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('fabrics');
                      scrollToSection('catalog-section');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    مشاهده بخش تولید پارچه
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="rounded-2xl overflow-hidden bg-[#f5f4ef] aspect-[4/3] shadow-xl">
                  <img
                    src={fabricRollsImg}
                    alt="طاقه‌های پارچه گردباف مجموعه فراهانی"
                    loading="lazy"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 text-center bg-black/25 rounded-2xl p-3 border border-white/10">
                  <div>
                    <p className="text-base sm:text-lg font-extrabold text-white tabular-nums">
                      {BRAND.heritageYears}
                    </p>
                    <p className="text-[10px] text-stone-300 mt-0.5">سال سابقه</p>
                  </div>
                  <div className="border-x border-white/10 px-1">
                    <p className="text-base sm:text-lg font-extrabold text-white tabular-nums">
                      ۲
                    </p>
                    <p className="text-[10px] text-stone-300 mt-0.5">شعبه فعال</p>
                  </div>
                  <div>
                    <p className="text-base sm:text-lg font-extrabold text-white">
                      مستقیم
                    </p>
                    <p className="text-[10px] text-stone-300 mt-0.5">تولید تا پخش</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Women's Lounge & Fabrics Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-secondary)]/60 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-secondary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-secondary)]">
                    <span>فیلتر این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#f5f4ef] overflow-hidden shrink-0 flex items-center justify-center">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="راحتی زنانه و تولید پارچه"
              subtitle="ست‌های خانگی نخی و طاقه‌های گردباف"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('womens-lounge');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={womensAndFabrics} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed (Real Tracking + Clean Empty State) */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Capabilities & Audience Marquee */}
      <BrandsMarquee />

      {/* 11. Magazine / Journal */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
