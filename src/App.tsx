import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  ALL_CATALOG_PRODUCTS,
  Product,
  ProductCategoryKey,
} from './data/catalog';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { CategoryGrid } from './components/CategoryGrid';
import { PromoBanners } from './components/PromoBanners';
import { ProductGridFive } from './components/ProductGridFive';
import { BestSellersSlider } from './components/BestSellersSlider';
import { SolutionsSlider } from './components/SolutionsSlider';
import { Footer } from './components/Footer';
import {
  CartDrawer,
  CartItem,
  CompareModal,
  QuickViewModal,
  QuoteModal,
  WishlistDrawer,
} from './components/DrawersAndModals';

const STORAGE_KEYS = {
  cart: 'saghi_cart_v1',
  wishlist: 'saghi_wishlist_v1',
  compare: 'saghi_compare_v1',
};

function loadIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    const entries: { id: string; quantity: number }[] = raw
      ? JSON.parse(raw)
      : [];
    if (!Array.isArray(entries)) return [];
    return entries
      .map((entry) => {
        const product = ALL_CATALOG_PRODUCTS.find((p) => p.id === entry.id);
        return product && entry.quantity > 0
          ? { product, quantity: entry.quantity }
          : null;
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadIds(STORAGE_KEYS.wishlist)
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    loadIds(STORAGE_KEYS.compare)
  );

  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState('home');

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quoteSubject, setQuoteSubject] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.cart,
        JSON.stringify(
          cart.map((item) => ({ id: item.product.id, quantity: item.quantity }))
        )
      );
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      // ignore storage errors
    }
  }, [compareIds]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistProducts = useMemo(
    () => ALL_CATALOG_PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const compareProducts = useMemo(
    () => ALL_CATALOG_PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`«${product.shortName}» به سبد خرید اضافه شد.`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleToggleWishlist = (productId: string) => {
    const product = ALL_CATALOG_PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      if (prev.includes(productId)) {
        if (product) showToast(`«${product.shortName}» از علاقه‌مندی‌ها حذف شد.`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`«${product.shortName}» به علاقه‌مندی‌ها اضافه شد.`);
      return [...prev, productId];
    });
  };

  const handleToggleCompare = (productId: string) => {
    const product = ALL_CATALOG_PRODUCTS.find((p) => p.id === productId);
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('حداکثر ۴ محصول را می‌توان همزمان مقایسه کرد.');
        return prev;
      }
      if (product) showToast(`«${product.shortName}» به لیست مقایسه اضافه شد.`);
      return [...prev, productId];
    });
  };

  const handleSelectCategory = (
    cat: ProductCategoryKey,
    queryHint?: string
  ) => {
    setSelectedCategory(cat);
    setSearchQuery(queryHint || '');
    const target = document.getElementById('five-products-section');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavClick = (
    sectionId: string,
    navKey: string,
    category?: ProductCategoryKey
  ) => {
    setActiveNav(navKey);
    if (category !== undefined) {
      setSelectedCategory(category);
      setSearchQuery('');
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleViewProductById = (productId: string) => {
    const found = ALL_CATALOG_PRODUCTS.find((p) => p.id === productId);
    if (found) setQuickViewProduct(found);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181A1D]">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        compareCount={compareIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenQuote={(subject) => setQuoteSubject(subject || 'مشاوره فنی')}
        onQuickViewProduct={setQuickViewProduct}
        activeNav={activeNav}
        onNavClick={handleNavClick}
      />

      <main className="flex-1">
        {/* Hero Showcase Slider */}
        <HeroSlider
          onViewProduct={handleViewProductById}
          onQuoteRequest={(subject) => setQuoteSubject(subject)}
        />

        {/* Reference 4x2 Popular Categories Grid */}
        <CategoryGrid onSelectCategory={handleSelectCategory} />

        {/* Reference 3-Column Promo Banners */}
        <PromoBanners onSelectProduct={handleViewProductById} />

        {/* Main Products Section: EXACTLY 5 products side-by-side on desktop */}
        <ProductGridFive
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onCategoryChange={setSelectedCategory}
          onClearSearch={() => setSearchQuery('')}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onToggleCompare={handleToggleCompare}
          onQuickView={setQuickViewProduct}
          wishlistIds={wishlistIds}
          compareIds={compareIds}
        />

        {/* Slider Section 1: Best Sellers & Project Packs Carousel */}
        <BestSellersSlider
          onAddToCart={handleAddToCart}
          onQuickView={setQuickViewProduct}
          onToggleWishlist={handleToggleWishlist}
          wishlistIds={wishlistIds}
        />

        {/* Slider Section 2: Engineering Solutions & Applications Showcase */}
        <SolutionsSlider
          onViewProduct={handleViewProductById}
          onQuoteRequest={(subject) => setQuoteSubject(subject)}
        />
      </main>

      <Footer
        onSelectCategory={(cat) => handleSelectCategory(cat)}
        onOpenQuote={(subject) => setQuoteSubject(subject)}
      />

      {/* Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={(id) => handleToggleWishlist(id)}
        onAddToCart={(product) => {
          handleAddToCart(product);
          setWishlistOpen(false);
          setCartOpen(true);
        }}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        isCompared={
          quickViewProduct ? compareIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product) => {
          handleAddToCart(product);
          setQuickViewProduct(null);
        }}
        onToggleWishlist={handleToggleWishlist}
        onToggleCompare={handleToggleCompare}
        onQuoteRequest={(subject) => setQuoteSubject(subject)}
      />

      <CompareModal
        open={compareOpen}
        products={compareProducts}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => handleToggleCompare(id)}
        onAddToCart={(product) => {
          handleAddToCart(product);
          setCompareOpen(false);
          setCartOpen(true);
        }}
      />

      <QuoteModal
        subject={quoteSubject}
        onClose={() => setQuoteSubject(null)}
      />

      {/* Subtle transient feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 bg-[#1F2124] text-white px-4 py-3 rounded-[3px] shadow-xl border border-white/10 flex items-center gap-2.5 text-xs sm:text-sm font-medium max-w-[90vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#EB3335] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
