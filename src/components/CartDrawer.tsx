import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Tag, Check, Truck } from 'lucide-react';
import { CartItem } from '../types';
import { STORE_PROMOS } from '../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
  appliedPromo: string | null;
  onApplyPromo: (code: string) => boolean;
  onRemovePromo: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  appliedPromo,
  onApplyPromo,
  onRemovePromo
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 499;
  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Discount calculation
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
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShipPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    if (!promoInput.trim()) return;

    const success = onApplyPromo(promoInput.trim());
    if (success) {
      setPromoSuccess(`Coupon "${promoInput.toUpperCase()}" applied!`);
      setPromoInput('');
    } else {
      setPromoError('Invalid coupon code. Try "RIVAKIDS" for 20% off.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Surface */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-bold text-stone-900">Your Shopping Bag</h2>
            <span className="text-xs text-stone-500 font-mono tabular-nums">
              ({items.reduce((sum, item) => sum + item.quantity, 0)} items)
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart drawer"
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-3 bg-stone-50 border-b border-stone-200 text-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-1.5 font-medium text-stone-700">
              <Truck className="w-4 h-4 text-orange-600" />
              {remainingForFreeShip > 0
                ? `Add ₹${remainingForFreeShip.toFixed(0)} more for Free Express Delivery`
                : 'Unlocked Free Express Delivery!'}
            </span>
            <span className="font-mono text-stone-500">{freeShipPercent}%</span>
          </div>
          <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-orange-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${freeShipPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-stone-100">
          {items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                {/* Thumbnail */}
                <div className="w-20 h-24 rounded-lg bg-stone-100 overflow-hidden shrink-0 border border-stone-200">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-stone-900 leading-snug">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        aria-label="Remove item"
                        className="text-stone-400 hover:text-rose-600 p-1 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-stone-500 mt-1 font-medium">
                      <span>Size: <strong className="text-stone-800 font-mono">{item.selectedSize}</strong></span>
                      <span aria-hidden="true">·</span>
                      <span>Color: <strong className="text-stone-800">{item.selectedColor}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Stepper */}
                    <div className="flex items-center border border-stone-200 rounded-md">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors text-xs font-mono font-bold"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-xs font-mono font-semibold text-stone-900 tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors text-xs font-mono font-bold"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <span className="text-sm font-bold font-mono text-stone-900 tabular-nums">
                        ₹{(item.product.price * item.quantity).toFixed(0)}
                      </span>
                      {item.product.originalPrice > item.product.price && (
                        <span className="block text-[11px] text-stone-400 line-through font-mono tabular-nums">
                          ₹{(item.product.originalPrice * item.quantity).toFixed(0)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-base font-semibold text-stone-900">Your bag is empty</h3>
              <p className="text-xs text-stone-500 max-w-xs mt-1 mb-6">
                Explore our gentle organic cotton baby rompers, summer co-ords, and dungarees.
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>

        {/* Footer / Checkout Module */}
        {items.length > 0 && (
          <div className="p-6 bg-stone-50 border-t border-stone-200 flex flex-col gap-3">
            {/* Promo Code Form */}
            {appliedPromo ? (
              <div className="flex items-center justify-between px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
                <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                  <Tag className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Promo <strong className="font-mono">{appliedPromo}</strong> active</span>
                </div>
                <button
                  onClick={onRemovePromo}
                  className="text-stone-400 hover:text-rose-600 font-medium text-[11px] cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Coupon code (e.g. RIVAKIDS)"
                  className="flex-1 px-3 py-1.5 text-xs bg-white border border-stone-200 rounded-lg uppercase placeholder-normal placeholder-stone-400 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}

            {promoError && <p className="text-[11px] text-rose-600">{promoError}</p>}
            {promoSuccess && <p className="text-[11px] text-emerald-600 flex items-center gap-1"><Check className="w-3 h-3" /> {promoSuccess}</p>}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs pt-1 border-t border-stone-200/60">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">₹{subtotal.toFixed(0)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount ({appliedPromo})</span>
                  <span className="font-mono tabular-nums">-₹{discountAmount.toFixed(0)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Shipping</span>
                <span className="font-mono tabular-nums">
                  {shippingFee === 0 ? <strong className="text-emerald-600 font-normal">Free</strong> : `₹${shippingFee.toFixed(0)}`}
                </span>
              </div>
              <div className="flex justify-between text-stone-900 text-sm font-bold pt-2 border-t border-stone-200">
                <span>Estimated Total</span>
                <span className="font-mono tabular-nums">₹{total.toFixed(0)}</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full py-3.5 px-4 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer mt-1"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
