import React from 'react';
import { ShoppingBag, Heart, Search, Package } from 'lucide-react';
import { BRAND_LOGO } from '../data/products';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenTrackOrder: () => void;
  onSearchToggle: () => void;
  isSearchOpen: boolean;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenTrackOrder,
  onSearchToggle,
  isSearchOpen,
  onNavigateSection
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element with logo mark) */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus:outline-none"
        >
          <img
            src={BRAND_LOGO}
            alt="riva Kids Logo"
            className="w-9 h-9 object-contain rounded-md transition-transform group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-orange-600">riva</span>{' '}
            <span className="text-stone-900">Kids</span>
          </span>
        </a>

        {/* Zone 2: 4-5 Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
          <button
            onClick={() => onNavigateSection('baby')}
            className="hover:text-stone-900 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Baby (0-24M)
          </button>
          <button
            onClick={() => onNavigateSection('girls')}
            className="hover:text-stone-900 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Girls (2-8Y)
          </button>
          <button
            onClick={() => onNavigateSection('boys')}
            className="hover:text-stone-900 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Boys (2-8Y)
          </button>
          <button
            onClick={() => onNavigateSection('deals')}
            className="hover:text-orange-600 font-semibold text-stone-800 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Bundle Deals (%)
          </button>
          <button
            onClick={() => onNavigateSection('craft')}
            className="hover:text-stone-900 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Organic Cotton
          </button>
        </nav>

        {/* Zone 3: 1 primary action area */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={onSearchToggle}
            aria-label="Toggle search"
            className={`p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer ${
              isSearchOpen ? 'bg-stone-100 text-stone-900' : ''
            }`}
            title="Search kids apparel"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenTrackOrder}
            aria-label="Track existing order"
            className="hidden sm:flex items-center gap-1.5 p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors text-xs font-medium cursor-pointer"
            title="Track my order"
          >
            <Package className="w-4 h-4 text-stone-500" />
            <span>Track Order</span>
          </button>

          <button
            onClick={onOpenWishlist}
            aria-label="Saved Wishlist"
            className="relative p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
            title="View saved favorites"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-stone-900 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenCart}
            aria-label="Open Shopping Bag"
            className="flex items-center gap-2.5 px-4 py-2 rounded-lg bg-stone-900 text-white hover:bg-stone-800 transition-colors shadow-xs cursor-pointer group"
          >
            <ShoppingBag className="w-4 h-4 text-orange-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold whitespace-nowrap">Bag</span>
            <span className="bg-orange-600 text-white text-xs font-bold px-1.5 py-0.2 rounded-full min-w-5 text-center tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
