import React from 'react';
import { STORY_IMAGE } from '../data/products';
import { Feather, HeartHandshake, Baby, ShieldCheck } from 'lucide-react';

export const StoryCraftSection: React.FC = () => {
  return (
    <section id="craft" className="bg-stone-900 text-stone-100 py-16 sm:py-20 border-y border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Macro Gentle Cotton & Wooden Rattle Photography */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-stone-800 shadow-2xl aspect-4/3">
              <img
                src={STORY_IMAGE}
                alt="riva Kids organic cloud cotton baby fabric and natural wooden toy rattle"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-stone-300 text-xs font-mono">
                <span>100% GOTS Organic Cotton</span>
                <span className="text-orange-400">OEKO-TEX Class 1</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & 3 Core Principles */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <div className="text-xs font-semibold tracking-wider text-orange-400 uppercase mb-2">
                The riva Kids Promise
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Baby skin is five times thinner than adult skin. We treat it that way.
              </h2>
              <p className="text-sm sm:text-base text-stone-400 leading-relaxed mt-4">
                We founded riva Kids because conventional children's clothes are often coated with formaldehyde sizing and chemical brighteners that trigger rashes and eczema. We exclusively use pure, unbleached organic cotton and gentle water-based dyes.
              </p>
            </div>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-stone-800">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-stone-800 border border-stone-700 flex items-center justify-center text-orange-400">
                  <Feather className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white">Hypoallergenic Purity</h3>
                <p className="text-xs text-stone-400 leading-normal">
                  Zero toxic pesticides or heavy metal dyes. Naturally breathable and gentle on eczema-prone skin.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-stone-800 border border-stone-700 flex items-center justify-center text-orange-400">
                  <Baby className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white">Designed by Parents</h3>
                <p className="text-xs text-stone-400 leading-normal">
                  Inverted 2-way zippers, diaper snaps, and tagless collars designed for real 3 AM change times.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-stone-800 border border-stone-700 flex items-center justify-center text-orange-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white">Heirloom Durability</h3>
                <p className="text-xs text-stone-400 leading-normal">
                  Reinforced knee patches and double-needle seams meant to survive tumbling and hand-me-downs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
