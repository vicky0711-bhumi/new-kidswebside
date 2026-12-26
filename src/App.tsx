/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PromoBar } from './components/PromoBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoryCraftSection } from './components/StoryCraftSection';
import { ReviewsSection } from './components/ReviewsSection';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { Footer } from './components/Footer';

import { Product, CartItem, Order } from './types';
import { INITIAL_PRODUCTS, STORE_PROMOS } from './data/products';

export default function App() {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);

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

  // Active promo code (default to 'RIVAKIDS' for a welcoming 20% discount offer)
  const [appliedPromo, setAppliedPromo] = useState<string | null>('RIVAKIDS');

  // Modal & Drawer visibility
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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

  let discountAmount = 0;
  let isFreeShippingCode = false;

  if (appliedPromo) {
    const promo = STORE_PROMOS.find(p => p.code.toUpperCase() === appliedPromo.toUpperCase());
    if (promo) {
      if (promo.discountPercent) {
        discountAmount = (subtotal * promo.discountPercent) / 100;
      }
      if (promo.freeShipping) {
        isFreeShippingCode = true;
      }
    }
  }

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

  const handleBuyNow = (product: Product, size: string, color: string, quantity = 1) => {
    handleAddToCart(product, size, color, quantity);
    setSelectedProduct(null);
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
    if (sectionId === 'catalog') {
      setSelectedCategory('all');
      setSelectedGender('all');
      setSelectedAgeGroup('all');
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'baby') {
      setSelectedCategory('all');
      setSelectedGender('all');
      setSelectedAgeGroup('0-24M');
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'girls') {
      setSelectedGender('girls');
      setSelectedAgeGroup('all');
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'boys') {
      setSelectedGender('boys');
      setSelectedAgeGroup('all');
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'deals') {
      setSelectedCategory('all');
      setSelectedAgeGroup('all');
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'craft') {
      document.getElementById('craft')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans">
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
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }}
        isSearchOpen={isSearchOpen}
        activeCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 3. Hero Section with 3 Full-Size Banner Carousel */}
        <Hero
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

        {/* 4. Product Catalog with Filters & Zero-Pill Product Cards */}
        <ProductCatalog
          products={products}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onQuickAddToCart={(p, size, color) => handleAddToCart(p, size, color, 1)}
          initialCategory={selectedCategory}
          initialGender={selectedGender}
          initialAgeGroup={selectedAgeGroup}
        />

        {/* 5. Fabric & Craft Story Section */}
        <StoryCraftSection />

        {/* 6. Verified Customer Testimonials */}
        <ReviewsSection />
      </main>

      {/* 7. Footer with Quiet Links and Newsletter */}
      <Footer
        onOpenTrackOrder={() => setIsTrackOrderOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Modals & Slide-Overs */}
      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={selectedProduct ? wishlistIds.has(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={(p, size, color, qty) => handleAddToCart(p, size, color, qty)}
        onBuyNow={handleBuyNow}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        appliedPromo={appliedPromo}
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
        appliedPromo={appliedPromo}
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
