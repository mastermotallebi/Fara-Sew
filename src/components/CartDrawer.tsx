import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowLeft, Copy, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { BRAND } from '../data/brand';
import { formatPrice, toPersianDigits } from '../utils/format';

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    cart,
    totalCartItems,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isCartOpen, setIsCartOpen]);

  const handleCopyOrderSummary = async () => {
    const lines = cart
      .map((entry) => {
        const product = getProductById(entry.productId);
        const variant = product?.variants.find((v) => v.id === entry.variantId);
        if (!product || !variant) return null;
        return `- ${product.title} (${variant.label}) | تعداد: ${toPersianDigits(entry.quantity)} ${product.unitLabel} | جمع نمایشی: ${formatPrice(variant.price * entry.quantity)} تومان`;
      })
      .filter(Boolean);

    const text = [
      `پیش‌سفارش عمده ${BRAND.persianName} (${BRAND.subtitleName})`,
      ...lines,
      `جمع کل برآوردی (نمونه): ${formatPrice(cartSubtotal)} تومان`,
      `تماس شعبه بازار بزرگ: ${BRAND.branches[1].phoneDisplay}`,
      `تماس شعبه تولیدی: ${BRAND.branches[0].phoneDisplay}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      showToast('خلاصه سفارش عمده کپی شد؛ می‌توانید در تلگرام ارسال کنید.');
    } catch {
      showToast('درخواست آماده ثبت است؛ برای هماهنگی نهایی با شعب تماس بگیرید.');
    }
  };

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="سبد سفارش عمده پوشاک شیبا"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[var(--brand-surface)] text-[var(--brand-text)] h-full shadow-2xl flex flex-col border-r border-[var(--brand-border)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--brand-border)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold">سبد سفارش عمده</h2>
              <p className="text-[11px] text-[var(--brand-muted)] tabular-nums">
                {totalCartItems === 0
                  ? 'سبد سفارش شما خالی است'
                  : `${toPersianDigits(totalCartItems)} واحد کالا انتخاب شده`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="بستن سبد سفارش"
            className="w-9 h-9 rounded-xl hover:bg-[var(--brand-surface-alt)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-12">
              <div className="w-16 h-16 rounded-2xl bg-[var(--brand-surface-alt)] text-stone-400 flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-bold text-[var(--brand-text)]">
                سبد سفارش عمده خالی است
              </h3>
              <p className="text-xs text-[var(--brand-muted)] mt-1.5 leading-relaxed">
                مدل‌های مورد نظر خود را با رعایت حداقل تعداد سفارش جین یا طاقه به سبد اضافه کنید تا خلاصه سفارش برای استعلام آماده شود.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/product/shiba-mens-cotton-set');
                }}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>مشاهده ست راحتی مردانه</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          ) : (
            cart.map((entry) => {
              const product = getProductById(entry.productId);
              const variant = product?.variants.find((v) => v.id === entry.variantId);
              if (!product || !variant) return null;
              const isAtMin = entry.quantity <= product.moq;

              return (
                <div
                  key={`${entry.productId}-${entry.variantId}`}
                  className="bg-[var(--brand-background)] rounded-2xl border border-[var(--brand-border)] p-3 flex gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate(`/product/${product.id}`);
                    }}
                    className="w-20 h-20 rounded-xl bg-[#f5f4ef] overflow-hidden shrink-0 flex items-center justify-center border border-[var(--brand-border)]/70 cursor-pointer"
                  >
                    <img
                      src={variant.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsCartOpen(false);
                          navigate(`/product/${product.id}`);
                        }}
                        className="text-xs font-bold text-[var(--brand-text)] hover:text-[var(--brand-secondary)] text-right line-clamp-2 leading-snug cursor-pointer"
                      >
                        <bdi>{product.title}</bdi>
                      </button>

                      <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--brand-muted)]">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: variant.colorHex }}
                        />
                        <span className="truncate">{variant.label}</span>
                      </div>
                      <p className="text-[10px] text-[var(--brand-muted)] mt-0.5 tabular-nums">
                        حداقل سفارش: {toPersianDigits(product.moq)} {product.unitLabel}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center rounded-xl border border-[var(--brand-border)] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(entry.productId, entry.variantId, entry.quantity + 1)
                          }
                          disabled={entry.quantity >= variant.stock}
                          aria-label="افزایش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-stone-600 hover:text-[var(--brand-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold tabular-nums">
                          {toPersianDigits(entry.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              entry.productId,
                              entry.variantId,
                              isAtMin ? 0 : entry.quantity - 1
                            )
                          }
                          aria-label={isAtMin ? 'حذف کالا' : 'کاهش تعداد'}
                          className="w-7 h-7 flex items-center justify-center text-stone-600 hover:text-[var(--brand-primary)] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="text-left">
                          <bdi className="text-xs font-extrabold tabular-nums">
                            {formatPrice(variant.price * entry.quantity)}
                          </bdi>
                          <span className="text-[10px] text-[var(--brand-muted)] mr-1">
                            تومان
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(entry.productId, entry.variantId)}
                          aria-label="حذف کالا از سبد"
                          className="w-7 h-7 rounded-lg text-stone-400 hover:text-rose-700 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-[var(--brand-border)] bg-[var(--brand-surface)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--brand-muted)]">
                برآورد کل ({toPersianDigits(totalCartItems)} واحد)
              </span>
              <div>
                <bdi className="text-base font-extrabold text-[var(--brand-text)] tabular-nums">
                  {formatPrice(cartSubtotal)}
                </bdi>
                <span className="text-xs text-[var(--brand-muted)] mr-1">تومان</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyOrderSummary}
                className="flex-1 py-3 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>کپی خلاصه سفارش عمده</span>
              </button>
              <button
                type="button"
                onClick={clearCart}
                className="px-3.5 py-3 rounded-xl border border-[var(--brand-border)] hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                پاک کردن
              </button>
            </div>

            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-[var(--brand-surface-alt)] hover:bg-[var(--brand-primary-soft)] text-[var(--brand-secondary)] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>ارسال سفارش در تلگرام ({BRAND.telegramHandle})</span>
            </a>

            <p className="text-[10px] text-[var(--brand-muted)] text-center leading-relaxed">
              {BRAND.previewNotice}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
