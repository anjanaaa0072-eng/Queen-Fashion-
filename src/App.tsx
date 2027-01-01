/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useMemo, useState} from 'react';
import {ArrowRight, Heart, Package, Search, X} from 'lucide-react';
import {CartDrawer} from './components/CartDrawer';
import {Header} from './components/Header';
import {OrdersModal} from './components/OrdersModal';
import {ProductCard} from './components/ProductCard';
import {ProductDetailModal} from './components/ProductDetailModal';
import {
  CATEGORIES,
  FREE_SHIPPING_THRESHOLD,
  HERO_IMAGE,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
  TESTIMONIALS,
} from './data/products';
import type {
  CartItem,
  CustomerDetails,
  OrderRecord,
  Product,
  ProductCategory,
  SizeOption,
  SortOption,
} from './types/store';

const STORAGE_KEYS = {
  cart: 'queen_studio_cart_v1',
  wishlist: 'queen_studio_wishlist_v1',
  orders: 'queen_studio_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [utilityModal, setUtilityModal] = useState<'wishlist' | 'orders' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.orders, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToBag = (product: Product, size?: SizeOption, color?: string) => {
    const chosenSize =
      size ?? (product.sizes.includes('M') ? 'M' : product.sizes[0] ?? 'One Size');
    const chosenColor = color ?? product.colors[0]?.name ?? 'Signature';
    const itemId = `${product.id}__${chosenSize}__${chosenColor}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) =>
          i.id === itemId ? {...i, quantity: i.quantity + 1} : i
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          isAtelierCard: product.isAtelierCard,
          size: chosenSize,
          color: chosenColor,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${product.name} to your bag`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === itemId ? {...item, quantity: item.quantity + delta} : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from saved pieces' : 'Saved to your wishlist');
      return next;
    });
  };

  const handleCompleteOrder = (customer: CustomerDetails): OrderRecord => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const orderNumber = `QS-${1040 + orders.length + 1}`;
    const record: OrderRecord = {
      orderNumber,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      items: cart,
      subtotal,
      shipping,
      total: subtotal + shipping,
      customer,
      status: 'Confirmed — Preparing Shipment',
    };
    setOrders((prev) => [record, ...prev]);
    setCart([]);
    return record;
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.fabric.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'newest':
        return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
      case 'featured':
      default:
        return [...list].sort((a, b) => a.featuredRank - b.featuredRank);
    }
  }, [selectedCategory, searchQuery, sortBy]);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#171614]">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onNavigateCategory={(category) => setSelectedCategory(category)}
      />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="relative w-full border-b border-[#E6E4E0] bg-[#ECEAE4] overflow-hidden">
          <div className="relative max-w-[1440px] mx-auto min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] flex items-center">
            <img
              src={HERO_IMAGE}
              alt="Queen Studio campaign featuring a woman wearing a deep burgundy silk evening gown in a sunlit atelier"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-[72%_20%]"
            />
            {/* Measured directional scrim ensuring strong text contrast */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#ECEAE4]/95 via-[#ECEAE4]/80 to-transparent sm:via-[#ECEAE4]/65"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-16">
              <div className="max-w-[540px]">
                <p className="text-[12px] tracking-[0.18em] uppercase text-[#5A1E30] font-medium mb-4">
                  Autumn · Winter Edit
                </p>
                <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.06] font-semibold text-[#171614] text-balance">
                  Timeless dresses tailored for every occasion.
                </h1>
                <p className="mt-5 text-[16px] leading-relaxed text-[#45413C] max-w-[46ch]">
                  From liquid silk evening gowns and pleated cocktail midis to breathable
                  linen daywear, festive couture, and sculpted leather accessories.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#collection"
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#5A1E30] text-white text-[14px] font-medium hover:bg-[#461625] transition-colors rounded-sm whitespace-nowrap shrink-0"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const bespoke = PRODUCTS.find((p) => p.isAtelierCard);
                      if (bespoke) setActiveProduct(bespoke);
                    }}
                    className="px-5 py-3 text-[14px] font-medium text-[#171614] border border-[#171614]/30 hover:border-[#171614] hover:bg-white/60 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Made to Measure
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Studio Promises Strip */}
          <div className="bg-white border-t border-[#E6E4E0]">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-[13px]">
              <div className="flex flex-col">
                <span className="font-semibold text-[#171614]">Complimentary Shipping</span>
                <span className="text-[#625E58]">On orders above $250</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-[#171614]">Tailored Fit Guarantee</span>
                <span className="text-[#625E58]">Sizes XS–XL & custom cuts</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-[#171614]">Easy Cash on Delivery</span>
                <span className="text-[#625E58]">Pay securely upon arrival</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-[#171614]">14-Day Returns</span>
                <span className="text-[#625E58]">Effortless size exchanges</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection Grid */}
        <section
          id="collection"
          className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-[12px] tracking-[0.16em] uppercase text-[#625E58] mb-2">
                Curated Wardrobe
              </p>
              <h2 className="font-display text-3xl sm:text-[42px] leading-tight font-semibold text-[#171614] text-balance">
                The Collection
              </h2>
            </div>

            {/* Utility Controls: Search + Saved + Orders */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#625E58] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dresses, fabrics..."
                  aria-label="Search collection"
                  className="pl-9 pr-8 py-2 w-[210px] sm:w-[240px] text-[13px] bg-white border border-[#E6E4E0] focus:border-[#5A1E30] focus:outline-none rounded-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#625E58] hover:text-[#171614] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setUtilityModal('wishlist')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium bg-white border border-[#E6E4E0] text-[#171614] hover:border-[#171614] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">Saved ({wishlist.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setUtilityModal('orders')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium bg-white border border-[#E6E4E0] text-[#171614] hover:border-[#171614] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Package className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">Orders ({orders.length})</span>
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Bar & Sort */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E6E4E0]">
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
              role="tablist"
              aria-label="Filter by category"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#5A1E30] text-white'
                        : 'bg-transparent text-[#625E58] hover:bg-[#F3F2F0] hover:text-[#171614]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[12px] text-[#625E58] tabular-nums whitespace-nowrap">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'piece' : 'pieces'}
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="px-3 py-1.5 text-[13px] bg-white border border-[#E6E4E0] text-[#171614] focus:border-[#5A1E30] focus:outline-none rounded-sm cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* 3-column Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-white border border-[#E6E4E0]">
              <h3 className="font-display text-2xl font-medium text-[#171614] mb-2">
                No pieces match your current filter
              </h3>
              <p className="text-[14px] text-[#625E58] mb-5">
                Try clearing your search or exploring all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 bg-[#171614] text-white text-[13px] font-medium hover:bg-[#5A1E30] rounded-sm cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickAdd={(p) => handleAddToBag(p)}
                  onOpenDetail={(p) => setActiveProduct(p)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Story, Craftsmanship & Client Proof */}
        <section
          id="story"
          className="border-t border-b border-[#E6E4E0] bg-white py-16 sm:py-24"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-[12px] tracking-[0.16em] uppercase text-[#5A1E30] font-medium mb-3">
                  The Queen Studio Atelier
                </p>
                <h2 className="font-display text-3xl sm:text-[42px] leading-[1.1] font-semibold text-[#171614] text-balance">
                  Cut with quiet precision, made to be worn for years.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-[#625E58]">
                  Every dress at Queen Studio begins with natural-fiber textiles sourced
                  from heritage mills—mulberry silk satin, Belgian flax linen, and
                  hand-embroidered georgette. We produce in disciplined small batches so
                  each seam, pleat, and hem meets exacting boutique standards.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-[#E6E4E0]">
                  <div>
                    <p className="font-display text-3xl font-semibold text-[#171614] tabular-nums">
                      42 hrs
                    </p>
                    <p className="text-[13px] text-[#625E58] mt-0.5">
                      Hand embroidery per couture piece
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-semibold text-[#171614] tabular-nums">
                      XS–XL
                    </p>
                    <p className="text-[13px] text-[#625E58] mt-0.5">
                      Standard & made-to-measure sizing
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.name}
                    className="flex flex-col justify-between p-6 bg-[#FAFAFA] border border-[#E6E4E0]"
                  >
                    <p className="text-[14px] leading-relaxed text-[#171614] mb-6">
                      “{item.quote}”
                    </p>
                    <footer className="text-[12px] pt-4 border-t border-[#E6E4E0]">
                      <p className="font-semibold text-[#171614]">{item.name}</p>
                      <p className="text-[#625E58]">
                        {item.role} · {item.city}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Section 4: Footer */}
      <footer className="bg-[#171614] text-[#F4EFE8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-3xl font-semibold tracking-tight text-white">
              Queen Studio
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-[#B9B4AC] max-w-[30ch]">
              Contemporary dresses, festive couture, and refined wardrobe accessories
              crafted for modern elegance.
            </p>
          </div>

          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#B9B4AC] mb-3">
              Shop
            </p>
            <ul className="space-y-2 text-[14px] text-[#E8E4DC]">
              {(['Evening Gowns', 'Cocktail & Midi', 'Daywear', 'Festive Couture', 'Accessories'] as ProductCategory[]).map(
                (cat) => (
                  <li key={cat}>
                    <a
                      href="#collection"
                      onClick={() => setSelectedCategory(cat)}
                      className="hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {cat}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#B9B4AC] mb-3">
              Client Care
            </p>
            <ul className="space-y-2 text-[14px] text-[#E8E4DC]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    const bespoke = PRODUCTS.find((p) => p.isAtelierCard);
                    if (bespoke) setActiveProduct(bespoke);
                  }}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  Private Sizing Consultation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setUtilityModal('wishlist')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  Saved Pieces ({wishlist.length})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setUtilityModal('orders')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  Track Order History
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#B9B4AC] mb-3">
              Contact Studio
            </p>
            <p className="text-[14px] text-[#E8E4DC]">concierge@queenstudio.example</p>
            <p className="text-[13px] text-[#B9B4AC] mt-1">
              Mon – Sat · 10:00 AM – 7:00 PM
            </p>
            <p className="text-[13px] text-[#B9B4AC] mt-2">
              Worldwide courier & local studio pickup available.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#B9B4AC]">
            <p>© {new Date().getFullYear()} Queen Studio. All rights reserved.</p>
            <p>Crafted with timeless silhouettes & natural textiles.</p>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={activeProduct}
        isWishlisted={activeProduct ? wishlist.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={cart}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
      />

      <OrdersModal
        mode={utilityModal}
        wishlistedProducts={wishlistedProducts}
        orders={orders}
        onClose={() => setUtilityModal(null)}
        onRemoveWishlist={handleToggleWishlist}
        onSelectProduct={(p) => setActiveProduct(p)}
      />

      {/* Lightweight Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 bg-[#171614] text-white text-[13px] font-medium shadow-lg rounded-sm whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
