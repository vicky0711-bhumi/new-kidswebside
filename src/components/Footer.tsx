import React, { useState } from 'react';
import { Mail, ArrowRight, ShieldCheck, RefreshCw, Truck, Heart, Baby } from 'lucide-react';
import { BRAND_LOGO } from '../data/products';

interface FooterProps {
  onOpenTrackOrder: () => void;
  onSelectCategory: (cat: string) => void;
  onOpenWishlist: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenTrackOrder,
  onSelectCategory,
  onOpenWishlist
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_LOGO}
                alt="riva Kids"
                className="w-8 h-8 rounded-md object-contain"
              />
              <span className="text-xl font-bold tracking-tight text-white">
                <span className="text-orange-500">riva</span> Kids
              </span>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Consciously crafted baby, toddler, and kids clothing. 100% GOTS certified organic cotton, hypoallergenic dyes, and easy diaper-change engineering. Made for little explorers.
            </p>

            <div className="flex items-center gap-4 text-xs text-stone-500 pt-2">
              <span>Ages 0 to 8 Years</span>
              <span aria-hidden="true">·</span>
              <span>100% GOTS Organic</span>
            </div>
          </div>

          {/* Catalog Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Kids Categories
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => onSelectCategory('rompers')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Baby Rompers (0-24M)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('dresses')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Linen Dresses (2-8Y)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('overalls')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Denim Dungarees
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('knitwear')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Baby Knit Cardigans
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('sets')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Play Tee & Shorts Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Parent Support
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button
                  onClick={onOpenTrackOrder}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Track Parcel Shipment
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenWishlist}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Saved Nursery Wishlist
                </button>
              </li>
              <li>
                <span className="text-stone-400">14-Day Growth Spurt Swaps</span>
              </li>
              <li>
                <span className="text-stone-400">Hypoallergenic Safety Guarantee</span>
              </li>
              <li>
                <span className="text-stone-400">Kids Sizing by Height & Weight</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Join the riva Kids Club
            </h4>
            <p className="text-xs text-stone-400">
              Subscribe for new drop launches, baby care guides, and an instant <strong>$10 welcome voucher</strong>.
            </p>

            {subscribed ? (
              <div className="p-3 bg-stone-900 border border-stone-700 rounded-lg text-xs text-stone-200">
                <span className="text-emerald-400 font-semibold block mb-0.5">Welcome to the riva Kids Family!</span>
                Use voucher code <strong className="text-orange-400 font-mono">MOMFIRST</strong> for 15% off at checkout.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter parent email"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-stone-900 border border-stone-800 rounded-lg text-white placeholder-stone-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar: Quiet Copyright & Payment Badges */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © 2026 riva Kids. All rights reserved. Gentle clothing for growing humans.
          </div>

          <div className="flex items-center gap-3 text-stone-400 text-[11px] font-mono">
            <span>SSL SECURE</span>
            <span aria-hidden="true">·</span>
            <span>CASH ON DELIVERY</span>
            <span aria-hidden="true">·</span>
            <span>CARD & UPI</span>
            <span aria-hidden="true">·</span>
            <span>GOTS CERTIFIED</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
