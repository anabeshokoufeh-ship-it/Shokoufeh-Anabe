import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SOLUTION_SLIDES } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface SolutionsSliderProps {
  onViewProduct: (productId: string) => void;
  onQuoteRequest: (subject: string) => void;
}

export function SolutionsSlider({
  onViewProduct,
  onQuoteRequest,
}: SolutionsSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SOLUTION_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + SOLUTION_SLIDES.length) % SOLUTION_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SOLUTION_SLIDES.length);
  };

  return (
    <section
      id="solutions-slider-section"
      aria-label="اسلایدر راهکارهای تخصصی کلینیک سازه ساقی"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 scroll-mt-24"
    >
      {/* Header + Prev/Next */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-medium text-[#5C626B] mb-1.5">
            اسلایدر راهکارها و کاربردهای مهندسی
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-[#181A1D] section-heading-rule">
            راهنمای انتخاب تجهیزات پروژه‌های بتنی
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="راهکار قبلی"
            className="w-10 h-10 bg-white hover:bg-[#EB3335] text-[#181A1D] hover:text-white border border-[#DCDFE4] hover:border-[#EB3335] rounded-[3px] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="راهکار بعدی"
            className="w-10 h-10 bg-white hover:bg-[#EB3335] text-[#181A1D] hover:text-white border border-[#DCDFE4] hover:border-[#EB3335] rounded-[3px] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Numbered Chapter Tabs */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 border border-[#E6E8EB] border-b-0 rounded-t-[3px] overflow-hidden bg-[#FAFAFB]"
        role="tablist"
        aria-label="بخش‌های راهکارهای مهندسی"
      >
        {SOLUTION_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={`px-4 py-3.5 text-right border-l last:border-l-0 border-[#E6E8EB] transition-colors cursor-pointer flex items-center gap-2.5 ${
                isActive
                  ? 'bg-[#1F2124] text-white'
                  : 'text-[#4A5058] hover:bg-white hover:text-[#181A1D]'
              }`}
            >
              <span
                className={`text-xs font-bold tabular-nums ${
                  isActive ? 'text-[#EB3335]' : 'text-[#8A919B]'
                }`}
              >
                {slide.chapter}
              </span>
              <span className="text-xs sm:text-[13px] font-semibold truncate">
                {slide.tabTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Split Panel Showcase */}
      <div className="bg-white border border-[#E6E8EB] rounded-b-[3px] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
        {/* Right: Content & Spec Strip */}
        <div
          key={`sol-text-${current.id}`}
          className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 anim-slide-text"
        >
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#D12426]">
              {current.subtitle}
            </p>
            <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#181A1D] leading-[1.35] headline-balance">
              {current.title}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#4A5058] leading-[1.85]">
              {current.description}
            </p>

            {/* Technical Applications */}
            <ul className="space-y-2 pt-1 text-sm text-[#374151]">
              {current.applications.map((app) => (
                <li key={app} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 bg-[#EB3335] rounded-full mt-2.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            {/* Spec metrics row with subtle hairlines */}
            <div className="grid grid-cols-3 border-t border-b border-[#ECEEF1] py-4 gap-3">
              {current.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`${
                    idx > 0 ? 'border-r border-[#ECEEF1] pr-3' : ''
                  }`}
                >
                  <p className="text-[11px] sm:text-xs text-[#5C626B]">
                    {metric.label}
                  </p>
                  <p className="text-sm sm:text-[15px] font-bold text-[#181A1D] mt-1 tabular-nums">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onViewProduct(current.productId)}
                className="h-11 px-6 bg-[#D12426] hover:bg-[#A5181A] text-white text-sm font-semibold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                مشاهده محصول مرتبط
              </button>
              <button
                type="button"
                onClick={() =>
                  onQuoteRequest(`مشاوره و استعلام راهکار: ${current.tabTitle}`)
                }
                className="h-11 px-5 bg-[#F5F6F7] hover:bg-[#1F2124] text-[#181A1D] hover:text-white border border-[#E6E8EB] hover:border-[#1F2124] text-sm font-semibold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                درخواست مشاوره مهندسی
              </button>
            </div>
          </div>
        </div>

        {/* Left: Crisp Full-Height Visual Stage */}
        <div className="lg:col-span-5 bg-[#F5F6F7] border-t lg:border-t-0 lg:border-r border-[#E6E8EB] p-6 sm:p-8 flex items-center justify-center min-h-[300px] lg:min-h-full">
          <div
            key={`sol-media-${current.id}`}
            className="w-full h-full max-h-[360px] bg-white border border-[#E6E8EB] rounded-[3px] p-4 flex items-center justify-center overflow-hidden anim-slide-media"
          >
            <SafeImage
              src={current.image}
              alt={current.title}
              className={`w-full h-full max-h-[320px] ${
                current.imageMode === 'contain'
                  ? 'object-contain'
                  : 'object-cover rounded-[2px]'
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
