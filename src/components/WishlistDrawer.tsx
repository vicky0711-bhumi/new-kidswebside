import React from 'react';
import { X, Heart, Trash2, ShoppingBag, Tag, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';
import { BRAND_LOGO, AUTO_BUNDLE_OFFERS } from '../data/products';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
  saleSecondsLeft: number;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onMoveToCart,
  saleSecondsLeft
}) => {
  if (!isOpen) return null;

  const mins = String(Math.floor(saleSecondsLeft / 60)).padStart(2, '0');
  const secs = String(saleSecondsLeft % 60).padStart(2, '0');

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={BRAND_LOGO} alt="Kidzzone" className="h-7 w-auto object-contain shrink-0" />
            <span aria-hidden="true" className="text-stone-300">|</span>
            <div className="flex items-center gap-1.5 min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-stone-900 whitespace-nowrap">Wishlist</h2>
              <span className="text-xs text-stone-500 font-mono tabular-nums whitespace-nowrap">
                ({wishlistProducts.length})
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-stone-100">
          {wishlistProducts.length > 0 ? (
            wishlistProducts.map((product) => (
              <div key={product.id} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                <div className="w-20 h-24 rounded-lg bg-stone-100 overflow-hidden shrink-0 border border-stone-200">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-stone-900 line-clamp-1">
                        {product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveFromWishlist(product)}
                        aria-label="Remove from wishlist"
                        className="text-stone-400 hover:text-rose-600 p-1 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-xs text-stone-500 mt-0.5">
                      {product.categoryLabel}
                    </div>

                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-sm font-bold font-mono text-stone-900 tabular-nums">
                        ₹{product.price}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-stone-400 line-through font-mono tabular-nums">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => onMoveToCart(product)}
                    className="mt-3 py-1.5 px-3 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-base font-semibold text-stone-900">Your wishlist is empty</h3>
              <p className="text-xs text-stone-500 max-w-xs mt-1 mb-6">
                Save pieces you love by tapping the heart icon on any product card.
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          )}
        </div>

        {/* Sticky Bottom Offers Section */}
        <div className="border-t border-orange-100 bg-gradient-to-b from-amber-50/60 to-white px-5 py-4 space-y-3 shrink-0">
          {/* Compact Synced Pastel Pink Countdown Header */}
          <div className="rounded-xl bg-[#ffedf7] border border-[#f9cbe3] px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-[#ff66b2] leading-tight">
                Buy 3 Get 2 Free
              </div>
              <div className="text-[11px] font-medium text-[#d85a9b] mt-0.5 truncate">
                Buy 2 Get 1 Free &amp; Buy 5 Get 3 Free
              </div>
            </div>
            <div className="flex items-center gap-1 font-sans tabular-nums shrink-0 text-[#6c5ce7] font-bold text-base">
              <span>00</span>
              <span>:</span>
              <span>{mins}</span>
              <span>:</span>
              <span>{secs}</span>
            </div>
          </div>

          {/* Automatic Offers List (no Apply button needed) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                <Tag className="w-3.5 h-3.5 text-orange-600" />
                <span>Auto-Applied Offers</span>
              </div>
              <span className="text-[10px] font-semibold text-emerald-700">All products</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {AUTO_BUNDLE_OFFERS.map((offer) => (
                <div
                  key={offer.id}
                  className="w-full px-3 py-2 rounded-lg border border-orange-100 bg-white flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-orange-600">
                      {offer.title}
                    </div>
                    <div className="text-[11px] text-stone-500 truncate">{offer.rule}</div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
