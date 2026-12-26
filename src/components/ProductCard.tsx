import React, { useState } from 'react';
import { Heart, Plus, Eye, Check, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAddToCart: (product: Product, size: string, color: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  onQuickAddToCart
}) => {
  const [showSizePicker, setShowSizePicker] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '12-18M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Default');
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.sizes.length > 1 && !showSizePicker) {
      setShowSizePicker(true);
      return;
    }
    onQuickAddToCart(product, selectedSize, selectedColor);
    setAddedAnimation(true);
    setShowSizePicker(false);
    setTimeout(() => setAddedAnimation(false), 1600);
  };

  return (
    <article
      onClick={() => onSelectProduct(product)}
      className="group relative flex flex-col bg-white rounded-xl border border-stone-200/90 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
    >
      {/* Product Image */}
      <div className="relative aspect-square w-full bg-stone-100 overflow-hidden">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-stone-200 text-stone-500 p-4 text-center">
            <span className="text-sm font-semibold text-stone-700">{product.name}</span>
            <span className="text-xs text-stone-500 mt-1">{product.fabric}</span>
          </div>
        )}

        {/* Top Floating Actions: Wishlist Heart & Discount Tag */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {product.discountPercent > 0 ? (
            <span className="bg-orange-600 text-white text-[11px] font-bold px-2 py-0.5 rounded shadow-2xs uppercase tracking-wider">
              {product.discountPercent}% OFF
            </span>
          ) : product.isNew ? (
            <span className="bg-stone-900 text-white text-[11px] font-medium px-2 py-0.5 rounded shadow-2xs uppercase tracking-wider">
              New Drop
            </span>
          ) : <span />}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`p-2 rounded-full backdrop-blur-md transition-all duration-200 pointer-events-auto cursor-pointer ${
              isWishlisted
                ? 'bg-rose-50 text-rose-600 shadow-sm'
                : 'bg-white/80 text-stone-700 hover:bg-white hover:text-stone-900 shadow-2xs'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600' : ''}`} />
          </button>
        </div>

        {/* Hover Quick View Trigger */}
        <div className="absolute bottom-3 left-3 right-3 hidden group-hover:flex items-center gap-2 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="flex-1 py-2 px-3 rounded-lg bg-white/95 backdrop-blur-md text-stone-900 text-xs font-semibold hover:bg-white shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-stone-600" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between bg-white">
        <div>
          {/* Zero-Pill Metadata Discipline (§1.A) */}
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-stone-500 font-medium mb-1">
            <span className="truncate">{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-orange-700 font-semibold">{product.ageGroup}</span>
          </div>

          <h3 className="text-sm font-semibold text-stone-900 line-clamp-1 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>

          <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5 hidden sm:block">
            {product.fit}
          </p>

          {/* Star Rating */}
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-3 h-3 fill-amber-500" />
            </div>
            <span className="text-[11px] font-bold font-mono text-stone-800 tabular-nums">
              {product.rating}
            </span>
            <span className="text-[11px] text-stone-400 tabular-nums">
              ({product.reviewsCount})
            </span>
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between gap-1.5">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="text-sm sm:text-base font-bold text-stone-900 font-mono tabular-nums">
              ₹{product.price}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[11px] text-stone-400 line-through font-mono tabular-nums">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {/* Quick Add Button or Size Dropdown */}
          <div className="relative">
            {showSizePicker ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 bottom-full mb-2 p-2.5 bg-white rounded-lg shadow-xl border border-stone-200 z-30 min-w-44 flex flex-col gap-1.5 animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="text-[11px] font-semibold text-stone-600 px-1">Select Age Size:</div>
                <div className="grid grid-cols-3 gap-1">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSize(s);
                        onQuickAddToCart(product, s, selectedColor);
                        setShowSizePicker(false);
                        setAddedAnimation(true);
                        setTimeout(() => setAddedAnimation(false), 1600);
                      }}
                      className="py-1 px-1.5 text-xs font-mono font-medium rounded border border-stone-200 hover:border-orange-500 hover:bg-orange-50 text-stone-800 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <button
              onClick={handleQuickAdd}
              aria-label="Add to cart"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                addedAnimation
                  ? 'bg-emerald-600 text-white'
                  : 'bg-stone-900 text-white hover:bg-stone-800'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 text-orange-400" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
