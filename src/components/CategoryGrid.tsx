import { CATEGORIES, ProductCategoryKey } from '../data/catalog';
import { toPersianDigits } from '../utils/persian';
import { SafeImage } from './SafeImage';

interface CategoryGridProps {
  onSelectCategory: (cat: ProductCategoryKey, queryHint?: string) => void;
}

export function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  return (
    <section
      id="categories-section"
      aria-label="دسته‌بندی‌های محبوب"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-6"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#181A1D] section-heading-rule">
          دسته‌بندی‌های محبوب
        </h2>
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className="text-xs sm:text-sm font-medium text-[#5C626B] hover:text-[#D12426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          نمایش همه محصولات
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.filterKey, category.queryHint)}
            className="group bg-white border border-[#E6E8EB] hover:border-[#EB3335] rounded-[3px] p-3.5 sm:p-4 flex items-center gap-3 sm:gap-4 text-right transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_rgba(24,26,29,0.14)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EB3335]"
          >
            <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] bg-[#FAFAFB] border border-[#F0F2F4] rounded-[2px] flex items-center justify-center overflow-hidden shrink-0">
              <SafeImage
                src={category.image}
                alt={category.title}
                className={`w-full h-full transition-transform duration-200 group-hover:scale-105 ${
                  category.imageMode === 'contain'
                    ? 'object-contain p-1.5'
                    : 'object-cover'
                }`}
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm sm:text-[15px] font-semibold text-[#181A1D] group-hover:text-[#D12426] transition-colors leading-snug line-clamp-2">
                {category.title}
              </h3>
              <p className="text-xs text-[#5C626B] mt-1 tabular-nums">
                ({toPersianDigits(category.count)} مدل)
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
