import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Heart, RefreshCw, Feather } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroProps {
  onShopNow: () => void;
  onExploreDeals: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow, onExploreDeals }) => {
  return (
    <section className="relative overflow-hidden bg-stone-100 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Brand Headline & Value Props */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            <div className="text-xs font-semibold tracking-wider text-orange-600 uppercase mb-3 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Pure & Organic Kids Collection 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 leading-[1.1] mb-6 text-balance">
              Pure, gentle clothes made for big adventures.
            </h1>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl mb-8">
              At <strong className="text-stone-900 font-semibold">riva Kids</strong>, we craft skin-loving baby rompers, breezy linen dresses, and playground-tough overalls from 100% GOTS certified organic cotton. Completely free from scratchy tags and harsh chemicals.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <button
                onClick={onShopNow}
                className="px-6 py-3.5 rounded-lg bg-stone-900 text-white font-medium text-sm hover:bg-stone-800 transition-all flex items-center gap-2.5 shadow-sm hover:shadow group cursor-pointer"
              >
                <span>Shop Kids Collection</span>
                <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreDeals}
                className="px-6 py-3.5 rounded-lg bg-orange-600 text-white font-medium text-sm hover:bg-orange-700 transition-all flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <span>Explore Bundle Deals (20% Off)</span>
              </button>
            </div>

            {/* Zero-Pill Parental Trust Points */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-stone-500 font-medium">
              <span>Hypoallergenic Organic Cotton</span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span>Nickel-Free Snaps</span>
              <span aria-hidden="true" className="text-stone-300">·</span>
              <span>Machine Wash & Tumble Safe</span>
            </div>
          </div>

          {/* Right Column: Joyful Kids Photography */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-16/9 lg:aspect-4/3 bg-stone-200">
              <img
                src={HERO_IMAGE}
                alt="Happy toddlers and young children wearing riva Kids organic cotton clothing playing with wooden toys"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                <span className="font-medium drop-shadow-sm">Spring / Summer Play Series</span>
                <span className="bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-mono tabular-nums">
                  Ages 0 to 8 Years
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Claim-to-Proof Row for Parents */}
        <div className="mt-12 pt-8 border-t border-stone-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-2xs text-orange-600 shrink-0">
              <Feather className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-stone-900">100% Organic Yarns</div>
              <div className="text-xs text-stone-500">Certified gentle for newborn skin</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-2xs text-orange-600 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-stone-900">Scratch-Free Design</div>
              <div className="text-xs text-stone-500">Tagless necks & smooth flat seams</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-2xs text-orange-600 shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-stone-900">Growth Spurt Guarantee</div>
              <div className="text-xs text-stone-500">Hassle-free 14-day size swaps</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-white border border-stone-200 shadow-2xs text-orange-600 shrink-0">
              <span className="text-base font-bold font-mono text-orange-600">4.9★</span>
            </div>
            <div>
              <div className="text-sm font-semibold text-stone-900">25,000+ Happy Families</div>
              <div className="text-xs text-stone-500">Verified parents reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
