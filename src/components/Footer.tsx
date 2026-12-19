import { useState } from 'react';
import {
  Download,
  Headphones,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND_ASSETS, ProductCategoryKey } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onSelectCategory: (cat: ProductCategoryKey) => void;
  onOpenQuote: (subject: string) => void;
}

const GUARANTEES = [
  {
    icon: ShieldCheck,
    title: 'ضمانت اصالت کالا',
    desc: 'تأمین مستقیم برندهای هیلتی و فیشر با تاریخ تولید معتبر',
  },
  {
    icon: Truck,
    title: 'ارسال به سراسر ایران',
    desc: 'ارسال سریع روزانه از انبار تهران به تمام کارگاه‌ها و پروژه‌ها',
  },
  {
    icon: Headphones,
    title: 'مشاوره فنی مهندسی',
    desc: 'پشتیبانی انتخاب چسب و تجهیزات متناسب با نقشه سازه',
  },
  {
    icon: PackageCheck,
    title: 'صدور پیش‌فاکتور رسمی',
    desc: 'آماده همکاری و تأمین عمده برای شرکت‌های عمرانی',
  },
];

export function Footer({ onSelectCategory, onOpenQuote }: FooterProps) {
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneOrEmail.trim()) return;
    setSubscribed(true);
    setPhoneOrEmail('');
  };

  return (
    <div id="footer-section">
      {/* Service Guarantees Strip */}
      <section
        aria-label="مزیت‌های خرید از کلینیک سازه ساقی"
        className="border-t border-[#E6E8EB] bg-[#FAFAFB]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-11 h-11 bg-white border border-[#E6E8EB] rounded-[3px] flex items-center justify-center text-[#EB3335] shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#181A1D]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C626B] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Dark Charcoal Footer matching nav bar */}
      <footer className="bg-[#1F2124] text-[#D1D5DB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-block bg-[#EB3335] rounded-[2px] overflow-hidden">
                <SafeImage
                  src={BRAND_ASSETS.logo}
                  alt="کلینیک سازه ساقی"
                  className="h-11 w-auto object-contain block"
                />
              </div>
              <p className="text-sm text-[#B8BEC7] leading-[1.85] max-w-[360px]">
                کلینیک سازه ساقی مرجع تخصصی تأمین تجهیزات کاشت میلگرد، دستگاه‌های
                کرگیر الماسه، اره حلقوی برش بتن، چکش تخریب و چسب‌های اپوکسی
                اورجینال هیلتی و فیشر در ایران است.
              </p>
            </div>

            {/* Product categories */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-bold text-white">دسته‌بندی محصولات</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('cutting-core')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    کرگیر و برش بتن
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('chemical-anchors')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    چسب کاشت میلگرد
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('demolition')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    بتن‌کن و چکش تخریب
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    همه محصولات
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact info */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-sm font-bold text-white">اطلاعات تماس</h3>
              <ul className="space-y-3 text-sm text-[#B8BEC7]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#EB3335] mt-1 shrink-0" />
                  <span>تهران، خیابان امام خمینی، مجتمع ابزار تخصصی، واحد ۲۴</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#EB3335] shrink-0" />
                  <a
                    href="tel:02188451234"
                    className="hover:text-white tabular-nums"
                  >
                    ۰۲۱-۸۸۴۵۱۲۳۴
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#EB3335] shrink-0" />
                  <a
                    href="mailto:info@saghistructure.ir"
                    className="hover:text-white"
                    dir="ltr"
                  >
                    info@saghistructure.ir
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick callback / price list */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-sm font-bold text-white">دریافت لیست قیمت روز</h3>
              <p className="text-xs text-[#B8BEC7] leading-relaxed">
                شماره تماس یا ایمیل خود را وارد کنید تا آخرین موجودی و قیمت
                چسب‌های هیلتی و فیشر برای شما ارسال شود.
              </p>
              {subscribed ? (
                <p className="text-xs font-semibold text-emerald-400 bg-white/5 border border-white/10 p-3 rounded-[3px]">
                  ثبت شد؛ لیست قیمت روز به‌زودی ارسال می‌شود.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex">
                  <input
                    required
                    type="text"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="شماره همراه یا ایمیل"
                    className="flex-1 min-w-0 h-10 px-3 text-xs bg-[#2B2E33] text-white placeholder:text-[#9CA3AF] border border-[#3B3F46] border-l-0 rounded-r-[3px] focus:outline-none focus:border-[#EB3335]"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 bg-[#D12426] hover:bg-[#EB3335] text-white text-xs font-semibold rounded-l-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    ارسال
                  </button>
                </form>
              )}
              <button
                type="button"
                onClick={() => onOpenQuote('درخواست تماس مشاور فروش')}
                className="text-xs font-medium text-[#E5E7EB] hover:text-white underline underline-offset-4 cursor-pointer"
              >
                ثبت درخواست مشاوره پروژه‌ای
              </button>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9CA3AF]">
            <p>© ۱۴۰۵ کلینیک سازه ساقی — تمامی حقوق محفوظ است.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <p>ساعت پاسخگویی: شنبه تا چهارشنبه ۸:۳۰ تا ۱۸ · پنج‌شنبه تا ۱۴</p>
              <a
                href="/downloads/saghi-clinic.html"
                download="saghi-clinic.html"
                data-download-standalone="true"
                className="inline-flex items-center gap-1.5 text-[#E5E7EB] hover:text-white border border-white/15 hover:border-[#EB3335] hover:bg-[#EB3335]/15 px-3 py-1.5 rounded-[3px] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.85} />
                <span>دانلود فایل HTML</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
