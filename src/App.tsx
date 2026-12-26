/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { PromoBar } from './components/PromoBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoryCraftSection } from './components/StoryCraftSection';
import { ReviewsSection } from './components/ReviewsSection';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { Footer } from './components/Footer';

import { Product, CartItem, Order } from './types';
import { INITIAL_PRODUCTS, STORE_PROMOS, calculatePromoDiscount } from './data/products';

const SALE_DURATION_SECONDS = 15 * 60;
const SALE_DURATION_MS = SALE_DURATION_SECONDS * 1000;
const SALE_TIMER_STORAGE_KEY = 'kidzzone_sale_end_ts';

const getOrResetSaleEndTs = (): number => {
  const now = Date.now();
  try {
    const saved = Number(localStorage.getItem(SALE_TIMER_STORAGE_KEY));
    if (saved && saved > now) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  const next = now + SALE_DURATION_MS;
  try {
    localStorage.setItem(SALE_TIMER_STORAGE_KEY, String(next));
  } catch {
    // ignore storage errors
  }
  return next;
};

export default function App() {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);

  // Single shared 15:00 looping countdown timer synced across home & all product pages
  const [saleSecondsLeft, setSaleSecondsLeft] = useState<number>(() => {
    const endTs = getOrResetSaleEndTs();
    return Math.min(SALE_DURATION_SECONDS, Math.max(1, Math.ceil((endTs - Date.now()) / 1000)));
  });

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      let endTs = getOrResetSaleEndTs();
      let remaining = Math.ceil((endTs - now) / 1000);
      if (remaining <= 0) {
        endTs = now + SALE_DURATION_MS;
        try {
          localStorage.setItem(SALE_TIMER_STORAGE_KEY, String(endTs));
        } catch {
          // ignore
        }
        remaining = SALE_DURATION_SECONDS;
      }
      setSaleSecondsLeft(Math.min(SALE_DURATION_SECONDS, remaining));
    };

    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Cart state persisted in localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('riva_cloth_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state persisted in localStorage
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('riva_cloth_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders history persisted in localStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('riva_cloth_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Optional extra promo code (bundle offers auto-apply on all products)
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  // Product navigation stack (step-by-step Back: P3 -> P2 -> P1 -> Home)
  const [productHistory, setProductHistory] = useState<Product[]>(() => {
    try {
      const saved = sessionStorage.getItem('kidzzone_product_history');
      if (saved) {
        const ids = JSON.parse(saved) as string[];
        if (Array.isArray(ids) && ids.length > 0) {
          const restored = ids
            .map((id) => INITIAL_PRODUCTS.find((p) => p.id === id))
            .filter(Boolean) as Product[];
          if (restored.length > 0) return restored;
        }
      }
      const match = window.location.hash.match(/^#product\/(.+)$/);
      if (match) {
        const found = INITIAL_PRODUCTS.find((p) => p.id === match[1]);
        if (found) return [found];
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const productHistoryRef = useRef<Product[]>(productHistory);
  productHistoryRef.current = productHistory;
  const ignoreNextPopRef = useRef<boolean>(false);
  const homeScrollYRef = useRef<number>(0);

  const selectedProduct = productHistory.length > 0 ? productHistory[productHistory.length - 1] : null;
  const previousProduct = productHistory.length > 1 ? productHistory[productHistory.length - 2] : null;
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Catalog navigation filters
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>('all');

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('riva_cloth_cart', JSON.stringify(cartItems));
    } catch {
      // storage quota or private browsing
    }
  }, [cartItems]);

  // Sync wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('riva_cloth_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  // Sync orders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('riva_cloth_orders', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  // Calculations for Checkout
  const FREE_SHIPPING_THRESHOLD = 499;
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const { discountAmount, isFreeShippingCode, autoOfferLabel } = calculatePromoDiscount(cartItems, subtotal, appliedPromo);

  const shippingFee = (subtotal >= FREE_SHIPPING_THRESHOLD || isFreeShippingCode || subtotal === 0) ? 0 : 49;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  // Cart operations
  const handleAddToCart = (product: Product, size: string, color: string, quantity = 1) => {
    const instanceId = `${product.id}-${size}-${color}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === instanceId);
      if (existing) {
        return prev.map((item) =>
          item.id === instanceId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: instanceId,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity
        }
      ];
    });
  };

  // Persist navigation stack in sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(
        'kidzzone_product_history',
        JSON.stringify(productHistory.map((p) => p.id))
      );
    } catch {
      // ignore
    }
  }, [productHistory]);

  // Seed initial history state once and sync browser Back / Forward buttons
  useEffect(() => {
    try {
      const initialIds = productHistoryRef.current.map((p) => p.id);
      window.history.replaceState(
        { productIds: initialIds },
        '',
        initialIds.length > 0
          ? `#product/${initialIds[initialIds.length - 1]}`
          : window.location.pathname + window.location.search
      );
    } catch {
      // ignore history errors in restricted iframes
    }

    const handlePopState = (event: PopStateEvent) => {
      if (ignoreNextPopRef.current) {
        ignoreNextPopRef.current = false;
        return;
      }

      const stateStack = event.state?.productIds as string[] | undefined;
      if (Array.isArray(stateStack)) {
        const restored = stateStack
          .map((id) => products.find((p) => p.id === id))
          .filter(Boolean) as Product[];
        setProductHistory(restored);
        if (restored.length === 0) {
          setTimeout(() => window.scrollTo(0, homeScrollYRef.current), 0);
        } else {
          window.scrollTo(0, 0);
        }
        return;
      }

      const match = window.location.hash.match(/^#product\/(.+)$/);
      if (match) {
        const found = products.find((p) => p.id === match[1]);
        if (found) {
          const current = productHistoryRef.current;
          const idx = current.map((p) => p.id).lastIndexOf(found.id);
          if (idx >= 0) {
            setProductHistory(current.slice(0, idx + 1));
          } else {
            setProductHistory([found]);
          }
          window.scrollTo(0, 0);
          return;
        }
      }

      setProductHistory([]);
      setTimeout(() => window.scrollTo(0, homeScrollYRef.current), 0);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [products]);

  const handleSelectProduct = (product: Product) => {
    const current = productHistoryRef.current;
    if (current.length > 0 && current[current.length - 1].id === product.id) {
      window.scrollTo(0, 0);
      return;
    }

    // Remember catalog scroll position before leaving Home
    if (current.length === 0) {
      homeScrollYRef.current = window.scrollY;
    }

    const next = [...current, product];
    productHistoryRef.current = next;
    setProductHistory(next);

    try {
      window.history.pushState(
        { productIds: next.map((p) => p.id) },
        '',
        `#product/${product.id}`
      );
    } catch {
      // ignore history errors in restricted iframes
    }

    window.scrollTo(0, 0);
  };

  const handleBackStep = () => {
    const current = productHistoryRef.current;
    if (current.length === 0) return;

    const next = current.slice(0, -1);
    productHistoryRef.current = next;
    setProductHistory(next);

    // Scroll back to previous catalog position if returning Home, otherwise top of previous product
    if (next.length === 0) {
      setTimeout(() => window.scrollTo(0, homeScrollYRef.current), 0);
    } else {
      window.scrollTo(0, 0);
    }

    // Keep browser history cleanly aligned without double-popping or stalling in iframes
    try {
      const histIds = window.history.state?.productIds as string[] | undefined;
      if (Array.isArray(histIds) && histIds.length === current.length) {
        ignoreNextPopRef.current = true;
        window.history.back();
        window.setTimeout(() => {
          ignoreNextPopRef.current = false;
        }, 150);
      } else {
        window.history.replaceState(
          { productIds: next.map((p) => p.id) },
          '',
          next.length > 0
            ? `#product/${next[next.length - 1].id}`
            : window.location.pathname + window.location.search
        );
      }
    } catch {
      // ignore
    }
  };

  const handleClearProductStack = () => {
    productHistoryRef.current = [];
    setProductHistory([]);
    try {
      window.history.replaceState(
        { productIds: [] },
        '',
        window.location.pathname + window.location.search
      );
    } catch {
      // ignore
    }
  };

  const handleBuyNow = (product: Product, size: string, color: string, quantity = 1) => {
    handleAddToCart(product, size, color, quantity);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Wishlist operations
  const wishlistIds = new Set(wishlist.map((p) => p.id));

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Default', 1);
    handleToggleWishlist(product);
    setIsCartOpen(true);
  };

  // Promo code operations
  const handleApplyPromo = (code: string) => {
    const found = STORE_PROMOS.some(p => p.code.toUpperCase() === code.toUpperCase());
    if (found) {
      setAppliedPromo(code.toUpperCase());
      return true;
    }
    return false;
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
  };

  // Order placement success
  const handleOrderSuccess = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
  };

  // Smooth scroll and section navigation
  const handleNavigateSection = (sectionId: string) => {
    handleClearProductStack();
    const scrollToTarget = (id: string) => {
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId === 'catalog') {
      setSelectedCategory('all');
      setSelectedGender('all');
      setSelectedAgeGroup('all');
      scrollToTarget('catalog');
    } else if (sectionId === 'baby') {
      setSelectedCategory('all');
      setSelectedGender('all');
      setSelectedAgeGroup('0-24M');
      scrollToTarget('catalog');
    } else if (sectionId === 'girls') {
      setSelectedCategory('all');
      setSelectedGender('girls');
      setSelectedAgeGroup('all');
      scrollToTarget('catalog');
    } else if (sectionId === 'boys') {
      setSelectedCategory('all');
      setSelectedGender('boys');
      setSelectedAgeGroup('all');
      scrollToTarget('catalog');
    } else if (sectionId === 'deals') {
      setSelectedCategory('all');
      setSelectedGender('all');
      setSelectedAgeGroup('all');
      scrollToTarget('catalog');
    } else if (sectionId === 'craft') {
      scrollToTarget('craft');
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-stone-900 flex flex-col font-sans">
      {/* 1. Slim Announcement Bar */}
      <PromoBar onApplyCode={handleApplyPromo} />

      {/* 2. Top Bar Navigation (Strict 3-zone contract) */}
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenTrackOrder={() => setIsTrackOrderOpen(true)}
        onSearchToggle={() => {
          setIsSearchOpen(!isSearchOpen);
          handleNavigateSection('catalog');
        }}
        isSearchOpen={isSearchOpen}
        activeCategory={selectedCategory}
        onSelectCategory={(cat) => {
          handleClearProductStack();
          setSelectedCategory(cat);
        }}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetailPage
            key={selectedProduct.id}
            product={selectedProduct}
            allProducts={products}
            wishlistIds={wishlistIds}
            isWishlisted={wishlistIds.has(selectedProduct.id)}
            saleSecondsLeft={saleSecondsLeft}
            backLabel={previousProduct ? `Back to ${previousProduct.name}` : 'Back to Shop'}
            onBack={handleBackStep}
            onSelectCategory={(cat) => {
              handleClearProductStack();
              setSelectedCategory(cat);
              setSelectedGender('all');
              setSelectedAgeGroup('all');
              setTimeout(() => {
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }, 60);
            }}
            onSelectProduct={handleSelectProduct}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p, size, color, qty) => handleAddToCart(p, size, color, qty)}
            onBuyNow={handleBuyNow}
          />
        ) : (
          <>
            {/* 3. Hero Section with 3 Full-Size Banner Carousel */}
            <Hero
              saleSecondsLeft={saleSecondsLeft}
              onSelectBanner={(banner) => {
                if (banner.categoryTarget) {
                  setSelectedCategory(banner.categoryTarget);
                }
                if (banner.genderTarget) {
                  setSelectedGender(banner.genderTarget);
                }
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* 4. Product Catalog with 4-Column Grid & ALL PRODUCTS button */}
            <ProductCatalog
              products={products}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={handleSelectProduct}
              onQuickAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
              initialCategory={selectedCategory}
              initialGender={selectedGender}
              initialAgeGroup={selectedAgeGroup}
            />

            {/* 5. Fabric & Craft Story Section */}
            <StoryCraftSection />

            {/* 6. Verified Customer Testimonials */}
            <ReviewsSection />
          </>
        )}
      </main>

      {/* 7. Footer with Quiet Links and Newsletter */}
      <Footer
        onOpenTrackOrder={() => setIsTrackOrderOpen(true)}
        onSelectCategory={(cat) => {
          handleClearProductStack();
          setSelectedCategory(cat);
          setTimeout(() => {
            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        }}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Slide-Overs & Checkout Modals */}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        appliedPromo={appliedPromo}
        saleSecondsLeft={saleSecondsLeft}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={handleRemovePromo}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
        saleSecondsLeft={saleSecondsLeft}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        subtotal={subtotal}
        discount={discountAmount}
        shippingFee={shippingFee}
        total={total}
        appliedPromo={autoOfferLabel || appliedPromo}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Track Order Modal */}
      <OrderTrackingModal
        isOpen={isTrackOrderOpen}
        onClose={() => setIsTrackOrderOpen(false)}
        recentOrders={orders}
      />
    </div>
  );
}
