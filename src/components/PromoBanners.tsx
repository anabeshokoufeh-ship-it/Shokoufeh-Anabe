import { PROMO_BANNERS } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface PromoBannersProps {
  onSelectProduct: (productId: string) => void;
}

export function PromoBanners({ onSelectProduct }: PromoBannersProps) {
  return (
    <section
      aria-label="پیشنهادهای ویژه"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {PROMO_BANNERS.map((banner) => (
          <div
            key={banner.id}
            onClick={() => onSelectProduct(banner.productId)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProduct(banner.productId);
              }
            }}
            className="group promo-card-wave border border-[#E6E8EB] hover:border-[#D5D9DF] rounded-[3px] p-5 sm:p-6 min-h-[170px] flex items-center justify-between gap-4 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-16px_rgba(24,26,29,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EB3335]"
          >
            <div className="min-w-0 flex-1 space-y-2">
              <p className="text-xs sm:text-[13px] font-medium text-[#5C626B]">
                {banner.kicker}
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#181A1D] leading-snug">
                {banner.title}
              </h3>
              <span className="inline-block pt-2 text-xs sm:text-sm font-semibold text-[#181A1D] group-hover:text-[#D12426] underline underline-offset-8 decoration-[#181A1D]/30 group-hover:decoration-[#D12426] transition-colors">
                {banner.actionLabel}
              </span>
            </div>
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white border border-[#ECEEF1] rounded-[3px] flex items-center justify-center overflow-hidden shrink-0">
              <SafeImage
                src={banner.image}
                alt={banner.kicker}
                className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
                  banner.imageMode === 'contain'
                    ? 'object-contain p-2'
                    : 'object-cover'
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
