export type ProductCategoryKey =
  | 'all'
  | 'cutting-core'
  | 'chemical-anchors'
  | 'demolition';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  brand: string;
  category: Exclude<ProductCategoryKey, 'all'>;
  categoryLabel: string;
  image: string;
  imageMode: 'contain' | 'cover';
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  availability: string;
  badgeText?: string;
  summary: string;
  description: string;
  specs: ProductSpec[];
  inMainFive?: boolean;
  isPack?: boolean;
}

export interface CategoryCard {
  id: string;
  title: string;
  count: number;
  image: string;
  imageMode: 'contain' | 'cover';
  filterKey: ProductCategoryKey;
  queryHint?: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  secondaryLabel: string;
  productId: string;
  image: string;
  imageMode: 'contain' | 'cover';
  highlights: string[];
}

export interface PromoBanner {
  id: string;
  kicker: string;
  title: string;
  actionLabel: string;
  productId: string;
  image: string;
  imageMode: 'contain' | 'cover';
}

export interface SolutionSlide {
  id: string;
  chapter: string;
  tabTitle: string;
  title: string;
  subtitle: string;
  description: string;
  productId: string;
  image: string;
  imageMode: 'contain' | 'cover';
  metrics: { label: string; value: string }[];
  applications: string[];
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/photo_1_2026-12-19_13-51-26_6c0d0788.jpg',
  ringSaw: '/assets/products/ring-saw-ac8500.jpg',
  fischerMortar: '/assets/aistudio/photo_4_2026-12-19_13-51-26_ca81dad6.jpg',
  hiltiMortar: '/assets/products/hilti-re500-v4.jpg',
  hiltiTe70: '/assets/products/hilti-te70-clean.jpg',
  hiltiDd200: '/assets/aistudio/photo_7_2026-12-19_13-51-26_8b9056b8.jpg',
};

export const MAIN_PRODUCTS: Product[] = [
  {
    id: 'hilti-dd200',
    sku: 'SGH-DD200',
    name: 'دستگاه کرگیر الماسه هیلتی مدل DD 200 همراه پایه',
    shortName: 'کرگیر هیلتی DD 200',
    brand: 'HILTI',
    category: 'cutting-core',
    categoryLabel: 'کرگیری و برش بتن',
    image: BRAND_ASSETS.hiltiDd200,
    imageMode: 'contain',
    price: 285000000,
    oldPrice: 312000000,
    discountPercent: 9,
    availability: 'موجود در انبار',
    badgeText: 'پرفروش',
    summary: 'مناسب حفاری دقیق و عمیق در بتن مسلح تا قطر ۴۰۰ میلی‌متر با گیربکس ۳ سرعته.',
    description:
      'دستگاه کرگیر هیلتی DD 200 یکی از قدرتمندترین سیستم‌های مغزه‌گیری و سوراخ‌کاری الماسه برای پروژه‌های عمرانی سنگین، ایجاد بازشوهای تأسیساتی و نمونه‌برداری دقیق از بتن مسلح است. طراحی مدولار پایه و موتور ۳ سرعته با نشانگر بهینه فشار، سرعت اجرا و عمر مته الماسه را به حداکثر می‌رساند.',
    specs: [
      { label: 'توان ورودی', value: '۲۶۰۰ وات' },
      { label: 'بازه قطر کرگیری', value: '۳۵ تا ۴۰۰ میلی‌متر' },
      { label: 'تعداد دنده', value: '۳ سرعته مکانیکی' },
      { label: 'سیستم خنک‌کاری', value: 'برش تر (آب‌گرد)' },
      { label: 'کشور سازنده', value: 'لیختن‌اشتاین / اتریش' },
    ],
    inMainFive: true,
  },
  {
    id: 'ac8500-ring-saw',
    sku: 'SGH-AC8500',
    name: 'اره حلقوی بتن‌بر فرکانس بالا مدل AC8500 با متعلقات',
    shortName: 'اره حلقوی AC8500',
    brand: 'AC8500',
    category: 'cutting-core',
    categoryLabel: 'کرگیری و برش بتن',
    image: BRAND_ASSETS.ringSaw,
    imageMode: 'cover',
    price: 168000000,
    oldPrice: 185000000,
    discountPercent: 9,
    availability: 'موجود در انبار',
    badgeText: 'جدید',
    summary: 'مجموعه کامل برش بتن مسلح همراه پمپ آب، شیلنگ فشار قوی و آچارهای سرویس.',
    description:
      'اره حلقوی فرکانس بالا AC8500 گزینه‌ای حرفه‌ای برای برش دقیق دیوارهای بتنی، بازشوهای درب و پنجره و تقویت سازه‌ها بدون ایجاد لرزش مخرب است. همراه با پمپ آب مجزا، فیلتر ورودی، شیلنگ‌های اتصال و ست آچارهای تخصصی عرضه می‌شود.',
    specs: [
      { label: 'نوع موتور', value: 'فرکانس بالا (High-Frequency)' },
      { label: 'حداکثر عمق برش', value: '۲۷۰ میلی‌متر' },
      { label: 'نوع خنک‌کاری', value: 'سیستم پمپ آب هوشمند' },
      { label: 'متعلقات همراه', value: 'پمپ آب، شیلنگ، فیلتر و آچار' },
      { label: 'کاربرد اصلی', value: 'برش دیوار و دال بتن مسلح' },
    ],
    inMainFive: true,
  },
  {
    id: 'hilti-te70',
    sku: 'SGH-TE70',
    name: 'بتن‌کن و چکش تخریب هیلتی مدل TE 70-AVR',
    shortName: 'بتن‌کن هیلتی TE 70',
    brand: 'HILTI',
    category: 'demolition',
    categoryLabel: 'تخریب و بتن‌کن',
    image: BRAND_ASSETS.hiltiTe70,
    imageMode: 'contain',
    price: 94500000,
    oldPrice: 108000000,
    discountPercent: 12,
    availability: 'موجود در انبار',
    badgeText: 'تخفیف ویژه',
    summary: 'دریل چکشی و تخریب‌کن ترکیبی SDS-Max با فناوری کاهش لرزش فعال AVR.',
    description:
      'هیلتی TE 70-AVR ترکیبی از قدرت ضربه فوق‌العاده برای سوراخ‌کاری سنگین و تخریب موضعی بتن همراه با سیستم ضدلرزش فعال (AVR) است. مناسب کار مداوم در کارگاه‌های مقاوم‌سازی، آماده‌سازی سوراخ‌های کاشت میلگرد و عملیات تخریب کنترل‌شده.',
    specs: [
      { label: 'توان موتور', value: '۱۸۰۰ وات' },
      { label: 'انرژی تک ضربه', value: '۱۱.۵ ژول' },
      { label: 'سه‌نظام', value: 'SDS-Max (TE-Y)' },
      { label: 'فناوری ایمنی', value: 'سیستم ضدلرزش AVR' },
      { label: 'وزن دستگاه', value: '۸.۹ کیلوگرم' },
    ],
    inMainFive: true,
  },
  {
    id: 'fischer-fis-em-plus',
    sku: 'SGH-FEM390',
    name: 'چسب کاشت میلگرد اپوکسی فیشر FIS EM Plus 390 S',
    shortName: 'چسب فیشر FIS EM Plus',
    brand: 'fischer',
    category: 'chemical-anchors',
    categoryLabel: 'چسب و انکر شیمیایی',
    image: BRAND_ASSETS.fischerMortar,
    imageMode: 'contain',
    price: 2950000,
    oldPrice: 3450000,
    discountPercent: 14,
    availability: 'موجود و آماده ارسال',
    badgeText: 'اورجینال آلمان',
    summary: 'ملات تزریقی اپوکسی خالص دو جزئی با تاییدیه لرزه‌ای برای بتن ترک‌دار.',
    description:
      'چسب کاشت میلگرد فیشر مدل FIS EM Plus 390 S ساخت آلمان، بالاترین ظرفیت باربری را در بتن‌های ترک‌دار و غیرترک‌دار حتی در محیط‌های مرطوب و حفره‌های الماسه ارائه می‌دهد. ایده‌آل برای اتصال تیرها، ستون‌ها و آرماتوربندی سازه‌های مقاوم‌سازی.',
    specs: [
      { label: 'حجم کارتریج', value: '۳۹۰ میلی‌لیتر (۵۵۰ گرم)' },
      { label: 'پایه شیمیایی', value: 'رزین اپوکسی خالص دو جزئی' },
      { label: 'استاندارد و گواهی', value: 'CE / ETA (مناسب زلزله)' },
      { label: 'محیط اجرا', value: 'بتن خشک، مرطوب و زیرآب' },
      { label: 'کشور سازنده', value: 'آلمان' },
    ],
    inMainFive: true,
  },
  {
    id: 'hilti-hit-re500-v4',
    sku: 'SGH-RE500V4',
    name: 'چسب کاشت میلگرد اپوکسی هیلتی HIT-RE 500 V4',
    shortName: 'چسب هیلتی RE 500 V4',
    brand: 'HILTI',
    category: 'chemical-anchors',
    categoryLabel: 'چسب و انکر شیمیایی',
    image: BRAND_ASSETS.hiltiMortar,
    imageMode: 'cover',
    price: 4250000,
    oldPrice: 4850000,
    discountPercent: 12,
    availability: 'موجود در انبار',
    badgeText: 'پرمصرف پروژه‌ها',
    summary: 'پک فویلی ۵۰۰ میلی‌لیتری با چسبندگی استثنایی برای کاشت میلگرد سنگین.',
    description:
      'چسب اپوکسی هیلتی HIT-RE 500 V4 (وزن ۷۰۵ گرم، کد ۲۲۸۷۵۵۴) مرجع استاندارد کاشت میلگرد و انکربولت در پروژه‌های حساس پل‌سازی، برج‌سازی و مقاوم‌سازی است. عملکرد مطمئن در سوراخ‌های کرگیری‌شده، دمای پایین و شرایط لرزه‌ای سخت.',
    specs: [
      { label: 'حجم و وزن پک', value: '۵۰۰ میلی‌لیتر (۷۰۵ گرم)' },
      { label: 'کد فنی هیلتی', value: '۲۲۸۷۵۵۴' },
      { label: 'پایه شیمیایی', value: 'اپوکسی پیشرفته V4' },
      { label: 'بازه دمای اجرا', value: '۵- تا ۴۰+ درجه سانتی‌گراد' },
      { label: 'نوع بسته‌بندی', value: 'فویل دو جزئی استاندارد هیلتی' },
    ],
    inMainFive: true,
  },
];

// Slider 1: Best-selling & Ready-to-ship packs (built purely from verified real product images)
export const SLIDER_PRODUCTS: Product[] = [
  {
    ...MAIN_PRODUCTS[4],
    id: 'pack-re500-4x',
    sku: 'SGH-RE500-4P',
    name: 'پک ۴ عددی چسب کاشت میلگرد هیلتی HIT-RE 500 V4',
    shortName: 'پک ۴ عددی RE 500 V4',
    price: 16200000,
    oldPrice: 17900000,
    discountPercent: 9,
    badgeText: 'پکیج اقتصادی',
    isPack: true,
  },
  {
    ...MAIN_PRODUCTS[3],
    id: 'pack-fischer-6x',
    sku: 'SGH-FEM-6P',
    name: 'کارتن ۶ عددی چسب اپوکسی فیشر FIS EM Plus 390 S',
    shortName: 'بسته ۶ عددی فیشر ۳۹۰',
    price: 16800000,
    oldPrice: 19200000,
    discountPercent: 12,
    badgeText: 'تخفیف پروژه‌ای',
    isPack: true,
  },
  {
    ...MAIN_PRODUCTS[0],
    id: 'combo-dd200-pro',
    sku: 'SGH-DD200-PRO',
    name: 'ست کامل کرگیر هیلتی DD 200 با پایه ریل آلومینیومی',
    shortName: 'ست کرگیر هیلتی DD 200',
    price: 285000000,
    oldPrice: 312000000,
    discountPercent: 9,
    badgeText: 'ضمانت اصالت',
  },
  {
    ...MAIN_PRODUCTS[1],
    id: 'combo-ac8500-full',
    sku: 'SGH-AC8500-KIT',
    name: 'اره حلقوی فرکانس بالا AC8500 پک کامل با پمپ آب',
    shortName: 'پک کامل AC8500',
    price: 168000000,
    oldPrice: 185000000,
    discountPercent: 9,
    badgeText: 'آماده تحویل',
  },
  {
    ...MAIN_PRODUCTS[2],
    id: 'combo-te70-avr',
    sku: 'SGH-TE70-AVR',
    name: 'بتن‌کن و تخریب‌کن سنگین هیلتی TE 70-AVR اصلی',
    shortName: 'بتن‌کن هیلتی TE 70-AVR',
    price: 94500000,
    oldPrice: 108000000,
    discountPercent: 12,
    badgeText: 'پرفروش‌ترین',
  },
  {
    ...MAIN_PRODUCTS[3],
    id: 'single-fischer-390',
    sku: 'SGH-FEM-1P',
    name: 'کارتریج تکی چسب اپوکسی فیشر FIS EM Plus 390 S',
    shortName: 'چسب فیشر ۳۹۰ میل',
    price: 2950000,
    oldPrice: 3450000,
    discountPercent: 14,
    badgeText: 'ارسال فوری',
  },
];

export const ALL_CATALOG_PRODUCTS: Product[] = [
  ...MAIN_PRODUCTS,
  ...SLIDER_PRODUCTS.filter((p) => !MAIN_PRODUCTS.some((m) => m.id === p.id)),
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-dd200',
    kicker: 'کلینیک سازه ساقی · تأمین تخصصی تجهیزات عمرانی',
    title: 'دستگاه کرگیر هیلتی DD 200',
    subtitle:
      'دقت مهندسی در مغزه‌گیری و سوراخ‌کاری بتن مسلح با گیربکس ۳ سرعته و ضمانت اصالت کالا برای پروژه‌های بزرگ.',
    ctaLabel: 'مشاهده و سفارش',
    secondaryLabel: 'بررسی مشخصات فنی',
    productId: 'hilti-dd200',
    image: BRAND_ASSETS.hiltiDd200,
    imageMode: 'contain',
    highlights: ['توان ۲۶۰۰ وات', 'حفاری تا قطر ۴۰۰ میلی‌متر', 'ارسال به سراسر کشور'],
  },
  {
    id: 'hero-ac8500',
    kicker: 'برش دقیق و بدون لرزش سازه‌های بتنی',
    title: 'اره حلقوی فرکانس بالا AC8500',
    subtitle:
      'پکیج کامل همراه پمپ آب، شیلنگ و ست آچار سرویس، مناسب اجرای بازشوهای عمیق در دیوار و دال بتن مسلح.',
    ctaLabel: 'خرید آنلاین پکیج',
    secondaryLabel: 'استعلام قیمت عمده',
    productId: 'ac8500-ring-saw',
    image: BRAND_ASSETS.ringSaw,
    imageMode: 'cover',
    highlights: ['عمق برش ۲۷۰ میلی‌متر', 'خنک‌کاری تر پیوسته', 'پک کامل لوازم جانبی'],
  },
  {
    id: 'hero-te70',
    kicker: 'قدرت ضربه و کنترل کامل در کارگاه',
    title: 'بتن‌کن و تخریب‌کن هیلتی TE 70',
    subtitle:
      'طراحی حرفه‌ای برای سوراخ‌کاری سنگین کاشت میلگرد و تخریب موضعی بتن با سیستم ضدلرزش فعال AVR.',
    ctaLabel: 'مشاهده و خرید',
    secondaryLabel: 'مقایسه با سایر مدل‌ها',
    productId: 'hilti-te70',
    image: BRAND_ASSETS.hiltiTe70,
    imageMode: 'contain',
    highlights: ['انرژی ضربه ۱۱.۵ ژول', 'توان ۱۸۰۰ وات', 'سیستم ضدلرزش AVR'],
  },
];

export const CATEGORIES: CategoryCard[] = [
  {
    id: 'cat-core-drill',
    title: 'دستگاه کرگیر',
    count: 3,
    image: BRAND_ASSETS.hiltiDd200,
    imageMode: 'contain',
    filterKey: 'cutting-core',
    queryHint: 'کرگیر',
  },
  {
    id: 'cat-ring-saw',
    title: 'اره حلقوی بتن‌بر',
    count: 4,
    image: BRAND_ASSETS.ringSaw,
    imageMode: 'cover',
    filterKey: 'cutting-core',
    queryHint: 'اره',
  },
  {
    id: 'cat-demolition',
    title: 'چکش تخریب و بتن‌کن',
    count: 5,
    image: BRAND_ASSETS.hiltiTe70,
    imageMode: 'contain',
    filterKey: 'demolition',
    queryHint: 'TE 70',
  },
  {
    id: 'cat-hilti-epoxy',
    title: 'چسب کاشت میلگرد هیلتی',
    count: 6,
    image: BRAND_ASSETS.hiltiMortar,
    imageMode: 'cover',
    filterKey: 'chemical-anchors',
    queryHint: 'هیلتی',
  },
  {
    id: 'cat-fischer-epoxy',
    title: 'چسب اپوکسی فیشر',
    count: 4,
    image: BRAND_ASSETS.fischerMortar,
    imageMode: 'contain',
    filterKey: 'chemical-anchors',
    queryHint: 'فیشر',
  },
  {
    id: 'cat-rebar-system',
    title: 'سیستم‌های کاشت میلگرد',
    count: 9,
    image: BRAND_ASSETS.hiltiMortar,
    imageMode: 'cover',
    filterKey: 'chemical-anchors',
  },
  {
    id: 'cat-wet-cutting',
    title: 'تجهیزات برش تر بتن',
    count: 7,
    image: BRAND_ASSETS.ringSaw,
    imageMode: 'cover',
    filterKey: 'cutting-core',
  },
  {
    id: 'cat-heavy-drilling',
    title: 'ابزار حفاری و مقاوم‌سازی',
    count: 8,
    image: BRAND_ASSETS.hiltiTe70,
    imageMode: 'contain',
    filterKey: 'demolition',
  },
];

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: 'promo-fischer',
    kicker: 'چسب اپوکسی فیشر آلمان',
    title: 'تا ۱۴٪ تخفیف ویژه',
    actionLabel: 'خرید آنلاین',
    productId: 'fischer-fis-em-plus',
    image: BRAND_ASSETS.fischerMortar,
    imageMode: 'contain',
  },
  {
    id: 'promo-hilti-re500',
    kicker: 'پک هیلتی RE 500 V4',
    title: 'تأمین عمده پروژه‌ها',
    actionLabel: 'مشاهده محصول',
    productId: 'hilti-hit-re500-v4',
    image: BRAND_ASSETS.hiltiMortar,
    imageMode: 'cover',
  },
  {
    id: 'promo-dd200',
    kicker: 'کرگیر الماسه DD 200',
    title: 'ضمانت اصالت و گارانتی',
    actionLabel: 'استعلام قیمت',
    productId: 'hilti-dd200',
    image: BRAND_ASSETS.hiltiDd200,
    imageMode: 'contain',
  },
];

// Slider 2: Engineering Solutions & Application Chapters Slider
export const SOLUTION_SLIDES: SolutionSlide[] = [
  {
    id: 'sol-rebar',
    chapter: '۰۱',
    tabTitle: 'کاشت میلگرد و انکر شیمیایی',
    title: 'تأمین تخصصی رزین‌های اپوکسی تاییدشده لرزه‌ای',
    subtitle: 'کلینیک سازه ساقی · بخش مهندسی اتصالات',
    description:
      'برای اجرای ایمن اتصال تیر، ستون، دیوار برشی و الحاق سازه‌های بتنی، تأمین چسب اصلی و تاریخ‌دار کلیدی‌ترین عامل پایداری است. پک‌های هیلتی HIT-RE 500 V4 و کارتریج فیشر FIS EM Plus با بچ‌نامبر قابل استعلام تحویل داده می‌شوند.',
    productId: 'hilti-hit-re500-v4',
    image: BRAND_ASSETS.hiltiMortar,
    imageMode: 'cover',
    metrics: [
      { label: 'حجم پک هیلتی', value: '۵۰۰ میلی‌لیتر' },
      { label: 'حجم کارتریج فیشر', value: '۳۹۰ میلی‌لیتر' },
      { label: 'استاندارد طراحی', value: 'ETA / ACI 318' },
    ],
    applications: [
      'افزایش طول انتظار و تغییر کاربری سازه‌ها',
      'نصب بیس‌پلیت ستون‌های فولادی با انکربولت سنگین',
      'مقاوم‌سازی لرزه‌ای پل‌ها و پارکینگ‌های طبقاتی',
    ],
  },
  {
    id: 'sol-coring',
    chapter: '۰۲',
    tabTitle: 'کرگیری و مغزه‌گیری دقیق',
    title: 'حفاری بدون لرزش در بتن مسلح با کرگیر هیلتی DD 200',
    subtitle: 'کلینیک سازه ساقی · بخش تجهیزات حفاری',
    description:
      'اجرای بازشوهای تاسیساتی، عبور لوله‌های مکانیکی و نمونه‌برداری آزمایشگاهی بتن بدون ایجاد ترک‌های ریز در سازه نیازمند دستگاه پایدار و گیربکس چندسرعته است. ست DD 200 همراه پایه ریل دقیق و مشاوره انتخاب مته عرضه می‌شود.',
    productId: 'hilti-dd200',
    image: BRAND_ASSETS.hiltiDd200,
    imageMode: 'contain',
    metrics: [
      { label: 'توان موتور', value: '۲۶۰۰ وات' },
      { label: 'بازه قطر سوراخ', value: '۳۵ تا ۴۰۰ میلی‌متر' },
      { label: 'تعداد سرعت گیربکس', value: '۳ دنده' },
    ],
    applications: [
      'عبور رایزرهای تاسیساتی در سقف و دیوار برشی',
      'نمونه‌برداری مغزه بتن جهت تست مقاومت فشاری',
      'سوراخ‌کاری عمیق برای مهاربندی و کاشت بولت',
    ],
  },
  {
    id: 'sol-cutting',
    chapter: '۰۳',
    tabTitle: 'برش بتن مسلح و بازشو',
    title: 'برش عمیق و تمیز دیوارهای بتنی با اره حلقوی AC8500',
    subtitle: 'کلینیک سازه ساقی · بخش برش حرفه‌ای',
    description:
      'در پروژه‌های بازسازی که نیاز به حذف بخشی از دیوار برشی، باز کردن محل درب و پنجره یا اصلاح فونداسیون است، اره حلقوی فرکانس بالا AC8500 با پمپ آب مجزا برشی کاملاً صاف، سریع و کم‌صدا ایجاد می‌کند.',
    productId: 'ac8500-ring-saw',
    image: BRAND_ASSETS.ringSaw,
    imageMode: 'cover',
    metrics: [
      { label: 'حداکثر عمق برش', value: '۲۷۰ میلی‌متر' },
      { label: 'فناوری درایو', value: 'فرکانس بالا' },
      { label: 'سیستم خنک‌کاری', value: 'پمپ آب همراه' },
    ],
    applications: [
      'ایجاد بازشو درب و آسانسور در دیوارهای بتنی',
      'برش دال و سقف بدون نیاز به تخریب ضربه‌ای',
      'اصلاح و برش دقیق پی و سرشمع‌های بتنی',
    ],
  },
  {
    id: 'sol-demolition',
    chapter: '۰۴',
    tabTitle: 'تخریب و سوراخ‌کاری سنگین',
    title: 'سوراخ‌کاری پرقدرت با چکش تخریب هیلتی TE 70-AVR',
    subtitle: 'کلینیک سازه ساقی · ابزارهای کارگاهی',
    description:
      'سیستم کوبش بهینه همراه مکانیزم ضدلرزش فعال AVR در هیلتی TE 70، خستگی اپراتور را در شیفت‌های طولانی به‌طور چشمگیری کاهش می‌دهد و برای آماده‌سازی سوراخ‌های کاشت میلگرد با قطر بالا و تخریب موضعی ایده‌آل است.',
    productId: 'hilti-te70',
    image: BRAND_ASSETS.hiltiTe70,
    imageMode: 'contain',
    metrics: [
      { label: 'انرژی تک ضربه', value: '۱۱.۵ ژول' },
      { label: 'توان الکتریکی', value: '۱۸۰۰ وات' },
      { label: 'نوع ابزارگیر', value: 'SDS-Max' },
    ],
    applications: [
      'سوراخ‌کاری پرقدرت برای کاشت میلگرد سایز بالا',
      'تخریب کنترل‌شده بتن فرسوده جهت ترمیم سازه',
      'شیارزنی و آماده‌سازی بستر اتصال بتن جدید',
    ],
  },
];
