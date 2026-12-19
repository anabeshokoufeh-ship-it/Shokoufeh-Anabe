import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroSliderProps {
  onViewProduct: (productId: string) => void;
  onQuoteRequest: (subject: string) => void;
}

export function HeroSlider({ onViewProduct, onQuoteRequest }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="hero-section"
      aria-label="معرفی محصولات شاخص کلینیک سازه ساقی"
      className="relative hero-wave-bg border-b border-[#E6E8EB] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[380px] lg:min-h-[430px]">
          {/* Right Text Column */}
          <div
            key={`text-${current.id}`}
            className="lg:col-span-6 space-y-5 text-right z-10 anim-slide-text"
          >
            <p className="text-sm font-medium text-[#5C626B]">
              {current.kicker}
            </p>
            <h1 className="text-[clamp(1.9rem,3.6vw,3.15rem)] font-extrabold leading-[1.2] text-[#181A1D] headline-balance">
              {current.title}
            </h1>
            <p className="text-[15px] sm:text-base text-[#4A5058] leading-[1.8] max-w-[540px]">
              {current.subtitle}
            </p>

            {/* Unboxed metadata highlights (zero-pill rule) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#374151] pt-1">
              {current.highlights.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span>{item}</span>
                  {idx < current.highlights.length - 1 && (
                    <span className="text-[#EB3335]" aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => onViewProduct(current.productId)}
                className="h-12 px-7 bg-[#D12426] hover:bg-[#A5181A] text-white text-sm font-semibold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EB3335] focus-visible:ring-offset-2"
              >
                {current.ctaLabel}
              </button>
              <button
                type="button"
                onClick={() => onQuoteRequest(`استعلام فنی و قیمت ${current.title}`)}
                className="h-12 px-5 text-sm font-semibold text-[#181A1D] hover:text-[#D12426] underline underline-offset-8 decoration-[#CBD0D6] hover:decoration-[#D12426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {current.secondaryLabel}
              </button>
            </div>
          </div>

          {/* Left Visual Showcase Column */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div
              key={`media-${current.id}`}
              className="w-full max-w-[520px] aspect-[4/3] sm:aspect-[16/11] bg-white rounded-[4px] border border-[#E6E8EB] p-4 sm:p-6 flex items-center justify-center shadow-[0_14px_40px_-20px_rgba(24,26,29,0.18)] anim-slide-media"
            >
              <SafeImage
                src={current.image}
                alt={current.title}
                loading="eager"
                className={`w-full h-full ${
                  current.imageMode === 'contain'
                    ? 'object-contain'
                    : 'object-cover rounded-[2px]'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Arrow controls (desktop & tablet) */}
        <div className="hidden sm:flex items-center justify-between pointer-events-none absolute inset-x-2 lg:inset-x-4 top-1/2 -translate-y-1/2 z-20">
          <button
            type="button"
            onClick={handleNext}
            aria-label="اسلاید بعدی"
            className="pointer-events-auto w-10 h-10 bg-white/95 hover:bg-[#EB3335] text-[#181A1D] hover:text-white border border-[#E6E8EB] hover:border-[#EB3335] rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="اسلاید قبلی"
            className="pointer-events-auto w-10 h-10 bg-white/95 hover:bg-[#EB3335] text-[#181A1D] hover:text-white border border-[#E6E8EB] hover:border-[#EB3335] rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Pagination dots matching reference style (active red solid, inactive dark ring) */}
        <div
          className="flex items-center justify-center gap-2.5 mt-8 lg:mt-6"
          role="tablist"
          aria-label="انتخاب اسلاید اصلی"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`اسلاید ${index + 1}: ${slide.title}`}
                onClick={() => setActiveIndex(index)}
                className={`transition-all cursor-pointer rounded-full ${
                  isActive
                    ? 'w-3 h-3 bg-[#EB3335] border-2 border-[#EB3335]'
                    : 'w-3 h-3 bg-transparent border-2 border-[#1F2124] hover:border-[#EB3335]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
