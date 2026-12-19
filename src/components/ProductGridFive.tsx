import { ArrowLeftRight, Eye, Heart, ShoppingCart } from 'lucide-react';
import {
  MAIN_PRODUCTS,
  Product,
  ProductCategoryKey,
} from '../data/catalog';
import { formatToman, toPersianDigits } from '../utils/persian';
import { SafeImage } from './SafeImage';

interface ProductGridFiveProps {
  selectedCategory: ProductCategoryKey;
  searchQuery: string;
  onCategoryChange: (cat: ProductCategoryKey) => void;
  onClearSearch: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onQuickView: (product: Product) => void;
  wishlistIds: string[];
  compareIds: string[];
}

const FILTER_TABS: { key: ProductCategoryKey; label: string }[] = [
  { key: 'all', label: 'همه ۵ محصول' },
  { key: 'cutting-core', label: 'برش و کرگیری' },
  { key: 'chemical-anchors', label: 'چسب کاشت میلگرد' },
  { key: 'demolition', label: 'تخریب و بتن‌کن' },
];

export function ProductGridFive({
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onClearSearch,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  onQuickView,
  wishlistIds,
  compareIds,
}: ProductGridFiveProps) {
  const filteredProducts = MAIN_PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.shortName.toLowerCase().includes(q) ||
      product.brand.toLowerCase().includes(q) ||
      product.categoryLabel.toLowerCase().includes(q) ||
      product.sku.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <section
      id="five-products-section"
      aria-label="محصولات منتخب کلینیک سازه ساقی"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pb-16 scroll-mt-24"
    >
      {/* Header row with short red underline on right and clean filter tabs on left */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#181A1D] section-heading-rule">
            محصولات منتخب فروشگاه
          </h2>
          {searchQuery.trim() && (
            <div className="mt-3 flex items-center gap-3 text-xs text-[#5C626B]">
              <span>نتایج جستجو برای: «{searchQuery}»</span>
              <button
                type="button"
                onClick={onClearSearch}
                className="text-[#D12426] hover:underline font-medium cursor-pointer"
              >
                حذف فیلتر جستجو
              </button>
            </div>
          )}
        </div>

        {/* Clean interactive filter tabs matching reference New Arrivals */}
        <div
          className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="فیلتر دسته‌بندی محصولات"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = selectedCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.key)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 rounded-[3px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#D12426] bg-[#FDF2F2] font-semibold'
                    : 'text-[#5C626B] hover:text-[#181A1D] hover:bg-[#F5F6F7]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exact 5-column desktop grid showcasing all 5 core products in ONE section */}
      {filteredProducts.length > 0 ? (
        <div
          className={`grid gap-4 ${
            filteredProducts.length === 5
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
          }`}
        >
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isCompared = compareIds.includes(product.id);

            return (
              <article
                key={product.id}
                className="group bg-white border border-[#E6E8EB] hover:border-[#CFD4DC] rounded-[3px] flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(24,26,29,0.16)]"
              >
                {/* Studio product image frame */}
                <div
                  className="relative aspect-square bg-white border-b border-[#F0F2F4] overflow-hidden cursor-pointer"
                  onClick={() => onQuickView(product)}
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
                      product.imageMode === 'contain'
                        ? 'object-contain p-4'
                        : 'object-cover'
                    }`}
                  />

                  {/* Quiet single unboxed metadata tag — zero pill clutter */}
                  {product.discountPercent && (
                    <span className="absolute top-2.5 right-2.5 text-[11px] font-bold text-[#D12426] bg-white/95 px-1.5 py-0.5 tabular-nums border border-[#EB3335]/20 rounded-[2px]">
                      {toPersianDigits(product.discountPercent)}٪-
                    </span>
                  )}

                  {/* Quick hover actions */}
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-white/95 border-t border-[#F0F2F4] flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(product);
                      }}
                      title="مشاهده سریع"
                      aria-label={`مشاهده سریع ${product.shortName}`}
                      className="w-8 h-8 inline-flex items-center justify-center text-[#181A1D] hover:text-white hover:bg-[#EB3335] border border-[#E6E8EB] hover:border-[#EB3335] rounded-[2px] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      title="افزودن به علاقه‌مندی"
                      aria-label={`علاقه‌مندی ${product.shortName}`}
                      className={`w-8 h-8 inline-flex items-center justify-center border rounded-[2px] transition-colors cursor-pointer ${
                        isWishlisted
                          ? 'bg-[#EB3335] border-[#EB3335] text-white'
                          : 'text-[#181A1D] border-[#E6E8EB] hover:text-white hover:bg-[#EB3335] hover:border-[#EB3335]'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        strokeWidth={1.75}
                        fill={isWishlisted ? 'currentColor' : 'none'}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCompare(product.id);
                      }}
                      title="مقایسه محصول"
                      aria-label={`مقایسه ${product.shortName}`}
                      className={`w-8 h-8 inline-flex items-center justify-center border rounded-[2px] transition-colors cursor-pointer ${
                        isCompared
                          ? 'bg-[#1F2124] border-[#1F2124] text-white'
                          : 'text-[#181A1D] border-[#E6E8EB] hover:text-white hover:bg-[#1F2124] hover:border-[#1F2124]'
                      }`}
                    >
                      <ArrowLeftRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>

                {/* Card content — identical field order & aligned price baseline */}
                <div className="p-4 flex flex-col flex-1">
                  <p className="text-[11px] font-medium text-[#5C626B] mb-1.5 flex items-center gap-1.5">
                    <span>{product.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{product.categoryLabel}</span>
                  </p>
                  <h3 className="text-[13.5px] font-semibold text-[#181A1D] leading-[1.6] line-clamp-2 min-h-[43px]">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="text-right hover:text-[#D12426] transition-colors cursor-pointer"
                    >
                      {product.shortName}
                    </button>
                  </h3>

                  <div className="mt-auto pt-3 flex flex-col gap-2.5">
                    <div className="flex flex-col">
                      {product.oldPrice && (
                        <span className="text-[11px] text-[#8A919B] line-through tabular-nums">
                          {formatToman(product.oldPrice)}
                        </span>
                      )}
                      <span className="text-[14.5px] font-bold text-[#D12426] tabular-nums">
                        {formatToman(product.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="w-full h-9 bg-[#F5F6F7] hover:bg-[#D12426] text-[#181A1D] hover:text-white border border-[#E6E8EB] hover:border-[#D12426] text-xs font-semibold rounded-[2px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" strokeWidth={1.85} />
                      <span>افزودن به سبد</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#FAFAFB] border border-[#E6E8EB] rounded-[3px] py-14 px-6 text-center">
          <p className="text-sm font-medium text-[#181A1D]">
            محصولی مطابق فیلتر انتخاب‌شده یافت نشد.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              onClearSearch();
            }}
            className="mt-4 h-10 px-5 bg-[#D12426] hover:bg-[#A5181A] text-white text-xs font-semibold rounded-[3px] transition-colors cursor-pointer"
          >
            نمایش همه ۵ محصول
          </button>
        </div>
      )}
    </section>
  );
}
