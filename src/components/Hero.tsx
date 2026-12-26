import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_BANNERS, BannerSlide } from '../data/products';

interface HeroProps {
  saleSecondsLeft: number;
  onSelectBanner: (banner: BannerSlide) => void;
}

export const Hero: React.FC<HeroProps> = ({ saleSecondsLeft, onSelectBanner }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideCount = HERO_BANNERS.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Continuous auto-slide every 3 seconds (3000ms)
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 3000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slideCount]);

  const minutes = String(Math.floor(saleSecondsLeft / 60)).padStart(2, '0');
  const seconds = String(saleSecondsLeft % 60).padStart(2, '0');

  const handleShopSale = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white border-b border-stone-200">
      {/* Full-Size Banner Container with Exact 1433x672 Aspect Ratio */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {HERO_BANNERS.map((banner, index) => (
            <div
              key={banner.id}
              onClick={() => onSelectBanner(banner)}
              className="w-full shrink-0 relative cursor-pointer block select-none bg-stone-100"
            >
              {/* Preserves exact 1433x672 banner dimension with zero cropping */}
              <div className="w-full aspect-[1433/672] relative">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-contain sm:object-cover object-center block"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summer Sale Continuous 15:00 Countdown Bar */}
      <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-t border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Offer Emblem, Title & Bundle Offers */}
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 64 64"
                  className="w-12 h-12 drop-shadow-sm"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="summerSunCore" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fde047" />
                      <stop offset="55%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#ea580c" />
                    </linearGradient>
                  </defs>
                  <g fill="#f59e0b">
                    <rect x="29" y="3" width="6" height="10" rx="3" />
                    <rect x="29" y="51" width="6" height="10" rx="3" />
                    <rect x="3" y="29" width="10" height="6" rx="3" />
                    <rect x="51" y="29" width="10" height="6" rx="3" />
                    <rect x="29" y="3" width="6" height="10" rx="3" transform="rotate(45 32 32)" />
                    <rect x="29" y="51" width="6" height="10" rx="3" transform="rotate(45 32 32)" />
                    <rect x="3" y="29" width="10" height="6" rx="3" transform="rotate(45 32 32)" />
                    <rect x="51" y="29" width="10" height="6" rx="3" transform="rotate(45 32 32)" />
                  </g>
                  <circle cx="32" cy="32" r="15.5" fill="url(#summerSunCore)" stroke="#fff7ed" strokeWidth="2.5" />
                  <circle cx="26.5" cy="26.5" r="3.5" fill="#fef9c3" fillOpacity="0.65" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-stone-900">
                  Summer Sale
                </h2>
                <p className="text-xs sm:text-sm font-medium text-stone-700 flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5 mt-0.5">
                  <span className="font-bold text-orange-600 whitespace-nowrap">Buy 2 Get 1 FREE</span>
                  <span aria-hidden="true" className="text-stone-300">·</span>
                  <span className="font-bold text-orange-600 whitespace-nowrap">Buy 3 Get 2 FREE</span>
                  <span aria-hidden="true" className="text-stone-300">·</span>
                  <span className="font-bold text-orange-600 whitespace-nowrap">Buy 5 Get 3 FREE</span>
                </p>
              </div>
            </div>

            {/* Live Continuous 15:00 Countdown Timer */}
            <div className="flex items-center gap-3 sm:gap-4" aria-live="off">
              <span className="text-xs font-semibold text-stone-600 whitespace-nowrap">
                Offer Ends In
              </span>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="flex flex-col items-center">
                  <span className="min-w-11 sm:min-w-12 h-10 sm:h-11 px-2 rounded-lg bg-stone-900 text-white font-mono text-lg sm:text-xl font-bold tabular-nums flex items-center justify-center shadow-sm">
                    {minutes}
                  </span>
                  <span className="text-[10px] font-medium text-stone-500 mt-1">min</span>
                </div>
                <span className="text-stone-900 font-mono font-bold text-xl pb-4">:</span>
                <div className="flex flex-col items-center">
                  <span className="min-w-11 sm:min-w-12 h-10 sm:h-11 px-2 rounded-lg bg-orange-600 text-white font-mono text-lg sm:text-xl font-bold tabular-nums flex items-center justify-center shadow-sm">
                    {seconds}
                  </span>
                  <span className="text-[10px] font-medium text-stone-500 mt-1">sec</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={handleShopSale}
              className="px-5 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <span>Shop Sale</span>
              <ArrowRight className="w-4 h-4 text-orange-400" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
