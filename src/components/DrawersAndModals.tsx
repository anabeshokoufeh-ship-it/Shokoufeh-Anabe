import { useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { Product } from '../data/catalog';
import { formatToman, toPersianDigits } from '../utils/persian';
import { SafeImage } from './SafeImage';

export interface CartItem {
  product: Product;
  quantity: number;
}

/* ==================== CART DRAWER ==================== */
interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [orderCode, setOrderCode] = useState('');

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalSavings = items.reduce(
    (sum, item) =>
      sum +
      ((item.product.oldPrice || item.product.price) - item.product.price) *
        item.quantity,
    0
  );
  const freeShipping = subtotal >= 20000000;

  const handleClose = () => {
    if (step === 'done') setStep('cart');
    onClose();
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) return;
    const generated = `SGH-${toPersianDigits(1405)}${toPersianDigits(
      Math.floor(1000 + Math.random() * 8999)
    )}`;
    setOrderCode(generated);
    setStep('done');
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید"
    >
      <div
        className="absolute inset-0 bg-black/45 anim-overlay-in"
        onClick={handleClose}
      />
      <aside className="relative w-full max-w-[430px] bg-white h-full flex flex-col shadow-2xl z-10 anim-drawer-in">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E6E8EB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-[#EB3335]" strokeWidth={1.85} />
            <h2 className="text-base font-bold text-[#181A1D]">
              {step === 'cart' && 'سبد خرید'}
              {step === 'checkout' && 'تکمیل سفارش / پیش‌فاکتور'}
              {step === 'done' && 'ثبت موفق سفارش'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 inline-flex items-center justify-center text-[#5C626B] hover:text-[#181A1D] rounded-[3px] hover:bg-[#F5F6F7] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'done' ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2
                className="w-14 h-14 text-emerald-600 mx-auto"
                strokeWidth={1.6}
              />
              <h3 className="text-lg font-bold text-[#181A1D]">
                سفارش شما با موفقیت ثبت شد
              </h3>
              <p className="text-sm text-[#4A5058] leading-relaxed">
                کد پیگیری شما:{' '}
                <strong className="text-[#181A1D] tabular-nums">
                  {orderCode}
                </strong>
                <br />
                کارشناسان فروش کلینیک سازه ساقی جهت هماهنگی ارسال و صدور فاکتور
                رسمی با شماره {toPersianDigits(phone)} تماس خواهند گرفت.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="h-11 px-6 bg-[#1F2124] hover:bg-[#D12426] text-white text-sm font-semibold rounded-[3px] transition-colors cursor-pointer"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form
              id="checkout-form"
              onSubmit={handleOrderSubmit}
              className="space-y-4"
            >
              <p className="text-xs text-[#5C626B] leading-relaxed bg-[#FAFAFB] border border-[#ECEEF1] p-3 rounded-[3px]">
                تسویه سفارش از طریق پیش‌فاکتور رسمی، کارت‌به‌کارت یا پرداخت در محل
                (مخصوص تهران) انجام می‌شود.
              </p>
              <div>
                <label className="block text-xs font-semibold text-[#181A1D] mb-1.5">
                  نام و نام خانوادگی / نام شرکت *
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: مهندس علیرضا محمدی"
                  className="w-full h-11 px-3 text-sm border border-[#DCDFE4] rounded-[3px] focus:outline-none focus:border-[#EB3335]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#181A1D] mb-1.5">
                    شماره تماس *
                  </label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912..."
                    className="w-full h-11 px-3 text-sm text-right border border-[#DCDFE4] rounded-[3px] focus:outline-none focus:border-[#EB3335]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#181A1D] mb-1.5">
                    شهر / استان
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="تهران"
                    className="w-full h-11 px-3 text-sm border border-[#DCDFE4] rounded-[3px] focus:outline-none focus:border-[#EB3335]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#181A1D] mb-1.5">
                  نشانی دقیق کارگاه یا محل تحویل *
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="خیابان، پلاک، واحد یا آدرس پروژه..."
                  className="w-full p-3 text-sm border border-[#DCDFE4] rounded-[3px] focus:outline-none focus:border-[#EB3335]"
                />
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingCart
                className="w-12 h-12 text-[#CBD0D6] mx-auto"
                strokeWidth={1.4}
              />
              <p className="text-sm font-medium text-[#5C626B]">
                سبد خرید شما در حال حاضر خالی است.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="h-10 px-5 bg-[#D12426] hover:bg-[#A5181A] text-white text-xs font-semibold rounded-[3px] transition-colors cursor-pointer"
              >
                مشاهده محصولات
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#ECEEF1]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-3.5">
                  <div className="w-20 h-20 bg-white border border-[#ECEEF1] rounded-[3px] flex items-center justify-center overflow-hidden shrink-0">
                    <SafeImage
                      src={product.image}
                      alt={product.shortName}
                      className={`w-full h-full ${
                        product.imageMode === 'contain'
                          ? 'object-contain p-1.5'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-[#181A1D] leading-snug line-clamp-2">
                      {product.shortName}
                    </h3>
                    <p className="text-xs text-[#D12426] font-bold mt-1 tabular-nums">
                      {formatToman(product.price * quantity)}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#DCDFE4] rounded-[2px]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="کاهش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-[#181A1D] hover:bg-[#F5F6F7] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold tabular-nums">
                          {toPersianDigits(quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="افزایش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-[#181A1D] hover:bg-[#F5F6F7] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label="حذف از سبد"
                        className="p-1.5 text-[#8A919B] hover:text-[#D12426] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer totals */}
        {step !== 'done' && items.length > 0 && (
          <div className="p-5 border-t border-[#E6E8EB] bg-[#FAFAFB] space-y-3">
            <div className="space-y-1.5 text-xs">
              {totalSavings > 0 && (
                <div className="flex items-center justify-between text-[#5C626B]">
                  <span>سود شما از تخفیف‌ها</span>
                  <span className="font-semibold text-emerald-700 tabular-nums">
                    {formatToman(totalSavings)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between text-[#5C626B]">
                <span>هزینه ارسال</span>
                <span className="font-semibold text-[#181A1D]">
                  {freeShipping ? 'رایگان (سفارش بالای ۲۰ میلیون)' : 'پس‌کرایه باربری / پیک'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-bold text-[#181A1D] pt-2 border-t border-[#E6E8EB]">
                <span>جمع کل قابل پرداخت</span>
                <span className="text-[#D12426] tabular-nums">
                  {formatToman(subtotal)}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-11 bg-[#D12426] hover:bg-[#A5181A] text-white text-sm font-semibold rounded-[3px] transition-colors cursor-pointer"
              >
                ادامه و ثبت سفارش
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="h-11 px-4 bg-white border border-[#DCDFE4] text-sm font-medium text-[#181A1D] rounded-[3px] hover:bg-[#F5F6F7] cursor-pointer"
                >
                  بازگشت
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 h-11 bg-[#D12426] hover:bg-[#A5181A] text-white text-sm font-semibold rounded-[3px] transition-colors cursor-pointer"
                >
                  تأیید نهایی سفارش
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

/* ==================== WISHLIST DRAWER ==================== */
interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  onClose,
  onRemove,
  onAddToCart,
}: WishlistDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="لیست علاقه‌مندی‌ها"
    >
      <div className="absolute inset-0 bg-black/45 anim-overlay-in" onClick={onClose} />
      <aside className="relative w-full max-w-[400px] bg-white h-full flex flex-col shadow-2xl z-10 anim-drawer-in">
        <div className="px-5 py-4 border-b border-[#E6E8EB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#EB3335]" strokeWidth={1.85} />
            <h2 className="text-base font-bold text-[#181A1D]">علاقه‌مندی‌ها</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن لیست علاقه‌مندی"
            className="w-9 h-9 inline-flex items-center justify-center text-[#5C626B] hover:text-[#181A1D] rounded-[3px] hover:bg-[#F5F6F7] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {products.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <Heart
                className="w-11 h-11 text-[#CBD0D6] mx-auto"
                strokeWidth={1.4}
              />
              <p className="text-sm text-[#5C626B]">
                هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#ECEEF1]">
              {products.map((product) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-3.5">
                  <div className="w-18 h-18 bg-white border border-[#ECEEF1] rounded-[3px] overflow-hidden shrink-0">
                    <SafeImage
                      src={product.image}
                      alt={product.shortName}
                      className={`w-full h-full ${
                        product.imageMode === 'contain'
                          ? 'object-contain p-1.5'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-[#181A1D] line-clamp-2">
                      {product.shortName}
                    </h3>
                    <p className="text-xs font-bold text-[#D12426] mt-1 tabular-nums">
                      {formatToman(product.price)}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="h-8 px-3 bg-[#1F2124] hover:bg-[#D12426] text-white text-xs font-semibold rounded-[2px] transition-colors cursor-pointer"
                      >
                        افزودن به سبد
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="text-xs text-[#5C626B] hover:text-[#D12426] cursor-pointer"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}

/* ==================== QUICK VIEW MODAL ==================== */
interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  isCompared: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onQuoteRequest: (subject: string) => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  isCompared,
  onClose,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
  onQuoteRequest,
}: QuickViewModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="absolute inset-0 bg-black/50 anim-overlay-in" onClick={onClose} />
      <div className="relative bg-white w-full max-w-[920px] max-h-[90vh] overflow-y-auto rounded-[4px] border border-[#E6E8EB] shadow-2xl z-10 anim-slide-media">
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن جزئیات محصول"
          className="absolute top-3.5 left-3.5 w-9 h-9 bg-white hover:bg-[#F5F6F7] border border-[#E6E8EB] rounded-[3px] flex items-center justify-center text-[#181A1D] z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Product Image */}
          <div className="md:col-span-5 bg-[#FAFAFB] border-b md:border-b-0 md:border-l border-[#E6E8EB] p-6 flex items-center justify-center min-h-[280px]">
            <div className="w-full aspect-square bg-white border border-[#ECEEF1] rounded-[3px] p-4 flex items-center justify-center overflow-hidden">
              <SafeImage
                src={product.image}
                alt={product.name}
                className={`w-full h-full ${
                  product.imageMode === 'contain'
                    ? 'object-contain'
                    : 'object-cover rounded-[2px]'
                }`}
              />
            </div>
          </div>

          {/* Purchase Module */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <p className="text-xs font-medium text-[#5C626B] flex items-center gap-2 mb-2">
                <span>{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">کد: {product.sku}</span>
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#181A1D] leading-snug">
                {product.name}
              </h2>
            </div>

            <p className="text-sm text-[#4A5058] leading-[1.85]">
              {product.description}
            </p>

            {/* Technical specs table */}
            <div className="border border-[#ECEEF1] rounded-[3px] overflow-hidden">
              <dl className="divide-y divide-[#ECEEF1] text-xs sm:text-[13px]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-2 px-3.5 py-2.5 bg-white even:bg-[#FAFAFB]"
                  >
                    <dt className="text-[#5C626B]">{spec.label}</dt>
                    <dd className="font-semibold text-[#181A1D] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Price & actions */}
            <div className="pt-2 border-t border-[#ECEEF1] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs text-emerald-700 font-medium mb-1">
                  {product.availability}
                </p>
                {product.oldPrice && (
                  <p className="text-xs text-[#8A919B] line-through tabular-nums">
                    {formatToman(product.oldPrice)}
                  </p>
                )}
                <p className="text-xl font-extrabold text-[#D12426] tabular-nums">
                  {formatToman(product.price)}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="h-11 px-6 bg-[#D12426] hover:bg-[#A5181A] text-white text-sm font-semibold rounded-[3px] inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>افزودن به سبد</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="علاقه‌مندی"
                  className={`w-11 h-11 border rounded-[3px] inline-flex items-center justify-center transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'bg-[#EB3335] border-[#EB3335] text-white'
                      : 'border-[#DCDFE4] text-[#181A1D] hover:border-[#EB3335] hover:text-[#EB3335]'
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    fill={isWishlisted ? 'currentColor' : 'none'}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleCompare(product.id)}
                  aria-label="مقایسه"
                  className={`w-11 h-11 border rounded-[3px] inline-flex items-center justify-center transition-colors cursor-pointer ${
                    isCompared
                      ? 'bg-[#1F2124] border-[#1F2124] text-white'
                      : 'border-[#DCDFE4] text-[#181A1D] hover:border-[#1F2124]'
                  }`}
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onQuoteRequest(`استعلام قیمت عمده و پیش‌فاکتور: ${product.name}`);
              }}
              className="text-xs font-semibold text-[#5C626B] hover:text-[#D12426] text-right underline underline-offset-4 cursor-pointer self-start"
            >
              نیاز به خرید تعداد بالا یا پیش‌فاکتور رسمی دارید؟ استعلام بگیرید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== COMPARE MODAL ==================== */
interface CompareModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function CompareModal({
  open,
  products,
  onClose,
  onRemove,
  onAddToCart,
}: CompareModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="مقایسه محصولات"
    >
      <div className="absolute inset-0 bg-black/50 anim-overlay-in" onClick={onClose} />
      <div className="relative bg-white w-full max-w-[960px] max-h-[85vh] overflow-y-auto rounded-[4px] border border-[#E6E8EB] shadow-2xl z-10 p-6 anim-slide-media">
        <div className="flex items-center justify-between pb-4 border-b border-[#E6E8EB] mb-5">
          <h2 className="text-lg font-bold text-[#181A1D]">مقایسه فنی محصولات</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن مقایسه"
            className="w-9 h-9 inline-flex items-center justify-center text-[#5C626B] hover:text-[#181A1D] rounded-[3px] hover:bg-[#F5F6F7] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {products.length === 0 ? (
          <p className="py-12 text-center text-sm text-[#5C626B]">
            هیچ محصولی برای مقایسه انتخاب نشده است. روی آیکون مقایسه هر محصول کلیک کنید.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#E6E8EB]">
                  <th className="py-3 px-3 text-right text-xs font-semibold text-[#5C626B] w-36">
                    مشخصات
                  </th>
                  {products.map((product) => (
                    <th key={product.id} className="py-3 px-3 text-center align-top">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-24 h-24 bg-[#FAFAFB] border border-[#ECEEF1] rounded-[3px] p-2">
                          <SafeImage
                            src={product.image}
                            alt={product.shortName}
                            className={`w-full h-full ${
                              product.imageMode === 'contain'
                                ? 'object-contain'
                                : 'object-cover'
                            }`}
                          />
                        </div>
                        <span className="text-xs font-bold text-[#181A1D]">
                          {product.shortName}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          className="text-[11px] text-[#8A919B] hover:text-[#D12426] cursor-pointer"
                        >
                          حذف
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEEF1]">
                <tr>
                  <td className="py-3 px-3 text-xs text-[#5C626B]">قیمت</td>
                  {products.map((p) => (
                    <td
                      key={p.id}
                      className="py-3 px-3 text-center font-bold text-[#D12426] tabular-nums"
                    >
                      {formatToman(p.price)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 text-xs text-[#5C626B]">برند</td>
                  {products.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-center text-xs font-medium">
                      {p.brand}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 text-xs text-[#5C626B]">دسته‌بندی</td>
                  {products.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-center text-xs">
                      {p.categoryLabel}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 text-xs text-[#5C626B]">وضعیت موجودی</td>
                  {products.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-center text-xs text-emerald-700 font-medium">
                      {p.availability}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 text-xs text-[#5C626B]">مشخصه کلیدی</td>
                  {products.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-center text-xs">
                      {p.specs[0]?.label}: {p.specs[0]?.value}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 text-xs text-[#5C626B]">اقدام</td>
                  {products.map((p) => (
                    <td key={p.id} className="py-3 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => onAddToCart(p)}
                        className="h-9 px-4 bg-[#1F2124] hover:bg-[#D12426] text-white text-xs font-semibold rounded-[2px] transition-colors cursor-pointer"
                      >
                        افزودن به سبد
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== QUOTE / CONSULTATION MODAL ==================== */
interface QuoteModalProps {
  subject: string | null;
  onClose: () => void;
}

export function QuoteModal({ subject, onClose }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!subject) return null;

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setMessage('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="درخواست مشاوره و استعلام قیمت"
    >
      <div className="absolute inset-0 bg-black/50 anim-overlay-in" onClick={handleClose} />
      <div className="relative bg-white w-full max-w-[480px] rounded-[4px] border border-[#E6E8EB] shadow-2xl z-10 p-6 anim-slide-media">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6E8EB] mb-5">
          <div>
            <h2 className="text-lg font-bold text-[#181A1D]">
              مشاوره مهندسی و استعلام قیمت
            </h2>
            <p className="text-xs text-[#5C626B] mt-1">{subject}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن"
            className="w-8 h-8 inline-flex items-center justify-center text-[#5C626B] hover:text-[#181A1D] rounded-[3px] hover:bg-[#F5F6F7] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2
              className="w-12 h-12 text-emerald-600 mx-auto"
              strokeWidth={1.6}
            />
            <h3 className="text-base font-bold text-[#181A1D]">
              درخواست شما ثبت شد
            </h3>
            <p className="text-sm text-[#4A5058] leading-relaxed">
              تیم فنی کلینیک سازه ساقی در کمتر از ۲ ساعت کاری با شماره{' '}
              <span className="tabular-nums font-semibold">
                {toPersianDigits(phone)}
              </span>{' '}
              تماس خواهد گرفت.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="h-10 px-6 bg-[#1F2124] hover:bg-[#D12426] text-white text-xs font-semibold rounded-[3px] cursor-pointer"
            >
              تأیید و بستن
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#181A1D] mb-1.5">
                نام و نام خانوادگی *
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: مهندس رضایی"
                className="w-full h-11 px-3 text-sm border border-[#DCDFE4] rounded-[3px] focus:outline-none focus:border-[#EB3335]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#181A1D] mb-1.5">
                شماره تماس مستقیم *
              </label>
              <input
                required
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0912..."
                className="w-full h-11 px-3 text-sm text-right border border-[#DCDFE4] rounded-[3px] focus:outline-none focus:border-[#EB3335]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#181A1D] mb-1.5">
                توضیحات پروژه یا تعداد مورد نیاز
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="تعداد کارتریج، سایز میلگرد، یا مشخصات محل پروژه..."
                className="w-full p-3 text-sm border border-[#DCDFE4] rounded-[3px] focus:outline-none focus:border-[#EB3335]"
              />
            </div>
            <button
              type="submit"
              className="w-full h-11 bg-[#D12426] hover:bg-[#A5181A] text-white text-sm font-semibold rounded-[3px] transition-colors cursor-pointer"
            >
              ثبت درخواست استعلام
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
