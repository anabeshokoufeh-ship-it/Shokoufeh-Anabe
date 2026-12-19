import { useEffect, useRef, useState } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  X,
  ArrowLeftRight,
} from 'lucide-react';
import {
  ALL_CATALOG_PRODUCTS,
  BRAND_ASSETS,
  Product,
  ProductCategoryKey,
} from '../data/catalog';
import { formatToman, toPersianDigits } from '../utils/persian';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  compareCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectCategory: (cat: ProductCategoryKey) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenCompare: () => void;
  onOpenQuote: (subject?: string) => void;
  onQuickViewProduct: (product: Product) => void;
  activeNav: string;
  onNavClick: (sectionId: string, navKey: string, category?: ProductCategoryKey) => void;
}

const NAV_ITEMS: { key: string; label: string; target: string; category?: ProductCategoryKey }[] = [
  { key: 'home', label: 'صفحه اصلی', target: 'hero-section' },
  { key: 'products', label: 'محصولات منتخب', target: 'five-products-section', category: 'all' },
  { key: 'bestsellers', label: 'پرفروش‌ها', target: 'bestsellers-slider-section' },
  { key: 'cutting', label: 'برش و کرگیری', target: 'five-products-section', category: 'cutting-core' },
  { key: 'anchors', label: 'چسب کاشت میلگرد', target: 'five-products-section', category: 'chemical-anchors' },
  { key: 'solutions', label: 'راهکارهای مهندسی', target: 'solutions-slider-section' },
  { key: 'contact', label: 'تماس و مشاوره', target: 'footer-section' },
];

export function Header({
  cartCount,
  wishlistCount,
  compareCount,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onOpenCart,
  onOpenWishlist,
  onOpenCompare,
  onOpenQuote,
  onQuickViewProduct,
  activeNav,
  onNavClick,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? ALL_CATALOG_PRODUCTS.filter((item) => {
        const q = searchQuery.trim().toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.shortName.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.sku.toLowerCase().includes(q)
        );
      }).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    onSelectCategory('all');
    const el = document.getElementById('five-products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="w-full bg-white sticky top-0 z-40 shadow-[0_1px_0_0_#E6E8EB]">
      {/* Top utility strip — hidden on small screens to respect compact mobile sticky budget */}
      <div className="hidden md:block border-b border-[#E6E8EB] bg-[#FAFAFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs text-[#5C626B]">
          <p className="truncate">
            به فروشگاه تخصصی کلینیک سازه ساقی خوش آمدید · ضمانت اصالت تمامی محصولات هیلتی و فیشر
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:02188451234"
              className="hover:text-[#181A1D] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              مشاوره: ۰۲۱-۸۸۴۵۱۲۳۴
            </a>
            <span className="text-[#CBD0D6]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={onOpenCompare}
              className="inline-flex items-center gap-1.5 hover:text-[#D12426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>مقایسه ({toPersianDigits(compareCount)})</span>
            </button>
            <span className="text-[#CBD0D6]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenQuote('درخواست استعلام قیمت پروژه‌ای')}
              className="hover:text-[#D12426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              استعلام پروژه‌ای
            </button>
          </div>
        </div>
      </div>

      {/* Main header row matching reference */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex items-center justify-between gap-4 md:gap-8">
        {/* Right: Official Saghi Brand Logo */}
        <a
          href="#hero-section"
          onClick={(e) => {
            e.preventDefault();
            onNavClick('hero-section', 'home');
          }}
          className="shrink-0 flex items-center bg-[#EB3335] overflow-hidden rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EB3335] focus-visible:ring-offset-2"
          aria-label="کلینیک سازه ساقی - صفحه اصلی"
        >
          <SafeImage
            src={BRAND_ASSETS.logo}
            alt="لوگوی کلینیک سازه ساقی"
            className="h-9 sm:h-11 md:h-12 w-auto object-contain block"
            loading="eager"
          />
        </a>

        {/* Center: Search bar with red action button */}
        <div
          ref={searchBoxRef}
          className="hidden md:block flex-1 max-w-[540px] relative"
        >
          <form onSubmit={handleSearchSubmit} className="flex w-full">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              placeholder="جستجوی مدل، برند، چسب کاشت میلگرد یا ابزار..."
              aria-label="جستجو در محصولات"
              className="flex-1 h-11 px-4 text-sm bg-white text-[#181A1D] placeholder:text-[#8A919B] border border-[#E0E3E7] border-l-0 rounded-r-[3px] focus:outline-none focus:border-[#EB3335] transition-colors"
            />
            <button
              type="submit"
              aria-label="اجرای جستجو"
              className="h-11 w-12 bg-[#EB3335] hover:bg-[#D12426] text-white flex items-center justify-center rounded-l-[3px] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EB3335] focus-visible:ring-offset-1"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={2} />
            </button>
          </form>

          {/* Instant search results dropdown */}
          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute top-full inset-x-0 mt-1.5 bg-white border border-[#E6E8EB] shadow-lg rounded-[3px] overflow-hidden z-50">
              {searchResults.length > 0 ? (
                <ul className="divide-y divide-[#F0F2F4]">
                  {searchResults.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          onQuickViewProduct(item);
                        }}
                        className="w-full px-3 py-2.5 flex items-center gap-3 hover:bg-[#FAFAFB] text-right transition-colors cursor-pointer"
                      >
                        <div className="w-11 h-11 bg-white border border-[#ECEEF1] rounded-[2px] flex items-center justify-center overflow-hidden shrink-0">
                          <SafeImage
                            src={item.image}
                            alt={item.shortName}
                            className={`w-full h-full ${
                              item.imageMode === 'contain'
                                ? 'object-contain p-1'
                                : 'object-cover'
                            }`}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-[#181A1D] truncate">
                            {item.shortName}
                          </p>
                          <p className="text-xs text-[#5C626B] mt-0.5 tabular-nums">
                            {item.categoryLabel} · {formatToman(item.price)}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-4 text-sm text-[#5C626B] text-center">
                  محصولی با عبارت «{searchQuery}» یافت نشد.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Left: Wishlist, Cart, Mobile menu trigger */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="علاقه‌مندی‌ها"
            className="relative h-10 px-2.5 inline-flex items-center gap-1.5 text-[#181A1D] hover:text-[#D12426] transition-colors rounded-[3px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EB3335]"
          >
            <Heart className="w-5 h-5" strokeWidth={1.8} />
            <span className="text-xs font-semibold tabular-nums text-[#D12426]">
              {toPersianDigits(wishlistCount)}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="سبد خرید"
            className="relative h-10 px-2.5 inline-flex items-center gap-1.5 text-[#181A1D] hover:text-[#D12426] transition-colors rounded-[3px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EB3335]"
          >
            <ShoppingCart className="w-5 h-5" strokeWidth={1.8} />
            <span className="min-w-[20px] h-5 px-1 inline-flex items-center justify-center bg-[#EB3335] text-white text-[11px] font-bold rounded-full tabular-nums">
              {toPersianDigits(cartCount)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-10 w-10 inline-flex items-center justify-center text-[#181A1D] hover:text-[#D12426] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop dark charcoal navigation bar matching reference */}
      <nav
        aria-label="منوی اصلی"
        className="hidden md:block bg-[#1F2124] text-white"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-12">
          <ul className="flex items-center h-full">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <li key={item.key} className="h-full">
                  <button
                    type="button"
                    onClick={() => onNavClick(item.target, item.key, item.category)}
                    className={`h-full px-5 text-sm font-medium inline-flex items-center whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                      isActive
                        ? 'bg-[#EB3335] text-white font-semibold'
                        : 'text-[#E5E7EB] hover:bg-[#2B2E33] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => onOpenQuote('درخواست مشاوره انتخاب ابزار و چسب')}
            className="text-xs font-medium text-[#E5E7EB] hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            پشتیبانی و مشاوره فنی
          </button>
        </div>
      </nav>

      {/* Mobile slide-down drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#E6E8EB] shadow-lg">
          <div className="p-4 border-b border-[#F0F2F4]">
            <form onSubmit={(e) => { handleSearchSubmit(e); setMobileMenuOpen(false); }} className="flex">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی محصول یا برند..."
                className="flex-1 h-10 px-3 text-sm border border-[#E0E3E7] border-l-0 rounded-r-[3px] focus:outline-none focus:border-[#EB3335]"
              />
              <button
                type="submit"
                aria-label="جستجو"
                className="h-10 w-11 bg-[#EB3335] text-white flex items-center justify-center rounded-l-[3px]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
          <nav className="py-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavClick(item.target, item.key, item.category);
                  }}
                  className={`w-full px-5 py-3 text-right text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#FDF2F2] text-[#D12426] font-semibold'
                      : 'text-[#181A1D] hover:bg-[#F5F6F7]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="border-t border-[#F0F2F4] mt-2 pt-2 px-5 pb-3 flex items-center justify-between text-xs text-[#5C626B]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCompare();
                }}
                className="hover:text-[#D12426] font-medium"
              >
                مقایسه محصولات ({toPersianDigits(compareCount)})
              </button>
              <a href="tel:02188451234" className="tabular-nums hover:text-[#181A1D]">
                ۰۲۱-۸۸۴۵۱۲۳۴
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
