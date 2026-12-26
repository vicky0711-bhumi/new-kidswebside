import React, { useState, useEffect, useRef } from 'react';
import { Feather, ShieldCheck, RefreshCw, Star } from 'lucide-react';
import { HERO_BANNERS, BannerSlide } from '../data/products';

interface HeroProps {
  onSelectBanner: (banner: BannerSlide) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectBanner }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideCount = HERO_BANNERS.length;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Continuous auto-slide every 3 seconds (3000ms)
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 3000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slideCount]);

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

      {/* Proof & Parent Trust Bar directly beneath full-size banners */}
      <div className="bg-stone-50 border-t border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-2xs text-orange-600 shrink-0">
                <Feather className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold text-stone-900">100% Organic Yarns</div>
                <div className="text-[11px] text-stone-500">Certified gentle for baby skin</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-2xs text-orange-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold text-stone-900">Scratch-Free Tags</div>
                <div className="text-[11px] text-stone-500">Smooth flatlock seams & snaps</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-2xs text-orange-600 shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold text-stone-900">14-Day Growth Swaps</div>
                <div className="text-[11px] text-stone-500">Easy size exchange guarantee</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-2xs text-orange-600 shrink-0">
                <span className="text-base font-bold font-mono text-orange-600">4.9★</span>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold text-stone-900">25,000+ Happy Families</div>
                <div className="text-[11px] text-stone-500">Verified parent reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
