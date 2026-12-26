import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface PromoBarProps {
  onApplyCode?: (code: string) => void;
}

const TICKER_ITEMS = [
  { icon: '⭐', text: 'Loved by Happy Parents', highlight: false },
  { icon: '🎁', text: 'Buy 3 Get 1 FREE', highlight: true, code: 'BUY3GET1' },
  { icon: '🚚', text: 'Free Shipping Over ₹499', highlight: false },
  { icon: '💯', text: 'Easy Returns & Swaps', highlight: false },
  { icon: '⭐', text: 'Loved by Happy Parents', highlight: false },
  { icon: '🎁', text: 'Buy 3 Get 1 FREE', highlight: true, code: 'BUY3GET1' },
  { icon: '🚚', text: 'Free Shipping Over ₹499', highlight: false },
  { icon: '💯', text: 'Easy Returns & Swaps', highlight: false }
];

export const PromoBar: React.FC<PromoBarProps> = ({ onApplyCode }) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleClickOffer = (code?: string) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    if (onApplyCode) {
      onApplyCode(code);
    }
    setToastMessage(`Coupon ${code} applied at checkout!`);
    setTimeout(() => setToastMessage(null), 2500);
  };

  return (
    <aside
      aria-label="Promotions and store guarantees"
      className="relative bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 text-stone-900 text-xs py-2.5 border-b border-orange-200 overflow-hidden select-none shadow-2xs"
    >
      {/* Toast Notification when coupon clicked */}
      {toastMessage && (
        <div className="absolute inset-x-0 inset-y-0 bg-stone-900 text-white z-20 flex items-center justify-center gap-2 text-xs font-semibold animate-in fade-in duration-200">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Infinite Smooth Continuous Marquee Ticker */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee-continuous flex items-center shrink-0">
          {/* First set of items */}
          {TICKER_ITEMS.map((item, idx) => (
            <div
              key={`a-${idx}`}
              onClick={() => handleClickOffer(item.code)}
              className={`flex items-center gap-2 px-6 sm:px-8 text-xs font-medium whitespace-nowrap shrink-0 transition-opacity ${
                item.code ? 'cursor-pointer hover:opacity-80' : ''
              }`}
            >
              <span className="text-sm select-none" role="img" aria-hidden="true">
                {item.icon}
              </span>
              <span
                className={
                  item.highlight
                    ? 'font-bold text-orange-600 tracking-tight'
                    : 'text-stone-700 tracking-tight'
                }
              >
                {item.text}
              </span>
              <span aria-hidden="true" className="text-stone-300 ml-4">
                ·
              </span>
            </div>
          ))}

          {/* Duplicate set for 100% seamless, gapless infinite loop */}
          {TICKER_ITEMS.map((item, idx) => (
            <div
              key={`b-${idx}`}
              onClick={() => handleClickOffer(item.code)}
              className={`flex items-center gap-2 px-6 sm:px-8 text-xs font-medium whitespace-nowrap shrink-0 transition-opacity ${
                item.code ? 'cursor-pointer hover:opacity-80' : ''
              }`}
            >
              <span className="text-sm select-none" role="img" aria-hidden="true">
                {item.icon}
              </span>
              <span
                className={
                  item.highlight
                    ? 'font-bold text-orange-600 tracking-tight'
                    : 'text-stone-700 tracking-tight'
                }
              >
                {item.text}
              </span>
              <span aria-hidden="true" className="text-stone-300 ml-4">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
