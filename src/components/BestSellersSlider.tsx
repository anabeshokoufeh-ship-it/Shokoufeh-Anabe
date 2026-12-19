import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Heart, ShoppingCart } from 'lucide-react';
import { Product, SLIDER_PRODUCTS } from '../data/catalog';
import { formatToman, toPersianDigits } from '../utils/persian';
import { SafeImage } from './SafeImage';

interface BestSellersSliderProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  wishlistIds: string[];
}

export function BestSellersSlider({
  onAddToCart,
  onQuickView,
  onToggleWishlist,
  wishlistIds,
}: BestSellersSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const totalStops = 3;

  const scrollByDirection = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.75;
    // In RTL, scrolling toward the left moves forward (negative scrollLeft in modern Chromium)
    el.scrollBy({
      left: direction === 'next' ? -step : step,
      behavior: 'smooth',
    });
    setActiveSlide((prev) =>
      direction === 'next'
        ? Math.min(totalStops - 1, prev + 1)
        : Math.max(0, prev - 1)
    );
  };

  const scrollToStop = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = (index / (totalStops - 1)) * maxScroll;
    el.scrollTo({
      left: -target,
      behavior: 'smooth',
    });
    setActiveSlide(index);
  };

  return (
    <section
      id="bestsellers-slider-section"
      aria-label="اسلایدر پرفروش‌ترین تجهیزات و پکیج‌ها"
      className="bg-[#F5F6F7] border-y border-[#E6E8EB] py-14 sm:py-16 scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Arrow Controls */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#5C626B] mb-1.5">
              اسلایدر تجهیزات پرفروش و بسته‌های پروژه‌ای
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#181A1D] section-heading-rule">
              پیشنهادهای ویژه و آماده ارسال
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByDirection('prev')}
              aria-label="قبلی در اسلایدر پرفروش‌ها"
              className="w-10 h-10 bg-white hover:bg-[#EB3335] text-[#181A1D] hover:text-white border border-[#DCDFE4] hover:border-[#EB3335] rounded-[3px] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('next')}
              aria-label="بعدی در اسلایدر پرفروش‌ها"
              className="w-10 h-10 bg-white hover:bg-[#EB3335] text-[#181A1D] hover:text-white border border-[#DCDFE4] hover:border-[#EB3335] rounded-[3px] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {SLIDER_PRODUCTS.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="snap-start shrink-0 w-[265px] sm:w-[290px] lg:w-[300px] bg-white border border-[#E6E8EB] hover:border-[#CFD4DC] rounded-[3px] flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(24,26,29,0.16)]"
              >
                <div
                  className="relative aspect-[4/3] bg-white border-b border-[#F0F2F4] overflow-hidden cursor-pointer"
                  onClick={() => onQuickView(product)}
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full transition-transform duration-300 hover:scale-105 ${
                      product.imageMode === 'contain'
                        ? 'object-contain p-4'
                        : 'object-cover'
                    }`}
                  />
                  {product.discountPercent && (
                    <span className="absolute top-2.5 right-2.5 text-[11px] font-bold text-white bg-[#D12426] px-2 py-0.5 tabular-nums rounded-[2px]">
                      {toPersianDigits(product.discountPercent)}٪ تخفیف
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    aria-label={`افزودن ${product.shortName} به علاقه‌مندی`}
                    className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-[2px] border flex items-center justify-center transition-colors cursor-pointer ${
                      isWishlisted
                        ? 'bg-[#EB3335] border-[#EB3335] text-white'
                        : 'bg-white/95 border-[#E6E8EB] text-[#181A1D] hover:text-[#D12426]'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      strokeWidth={1.75}
                      fill={isWishlisted ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <p className="text-[11px] font-medium text-[#5C626B] mb-1 flex items-center gap-1.5">
                    <span>{product.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.badgeText || product.availability}</span>
                  </p>
                  <h3 className="text-sm font-semibold text-[#181A1D] leading-relaxed line-clamp-2 min-h-[44px]">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="text-right hover:text-[#D12426] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <div className="mt-auto pt-4 flex items-end justify-between gap-2 border-t border-[#F3F4F6]">
                    <div>
                      {product.oldPrice && (
                        <p className="text-[11px] text-[#8A919B] line-through tabular-nums">
                          {formatToman(product.oldPrice)}
                        </p>
                      )}
                      <p className="text-[15px] font-bold text-[#D12426] tabular-nums">
                        {formatToman(product.price)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`جزئیات ${product.shortName}`}
                        className="w-9 h-9 bg-[#F5F6F7] hover:bg-[#E6E8EB] text-[#181A1D] rounded-[2px] inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Eye className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        aria-label={`افزودن ${product.shortName} به سبد`}
                        className="h-9 px-3 bg-[#1F2124] hover:bg-[#D12426] text-white text-xs font-semibold rounded-[2px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" strokeWidth={1.8} />
                        <span>خرید</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Minimal pagination dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: totalStops }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollToStop(index)}
              aria-label={`صفحه ${index + 1} اسلایدر پرفروش‌ها`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeSlide === index
                  ? 'w-7 bg-[#EB3335]'
                  : 'w-2 bg-[#C8CDD3] hover:bg-[#8A919B]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
