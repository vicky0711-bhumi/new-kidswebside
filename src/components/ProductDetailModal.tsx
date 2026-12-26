import React, { useState } from 'react';
import { X, Heart, Star, Check, ShieldCheck, Truck, RefreshCw, Ruler, ShoppingBag, Baby, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { BRAND_LOGO } from '../data/products';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  onBuyNow: (product: Product, size: string, color: string, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || '12-18M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Default');
  const [quantity, setQuantity] = useState<number>(1);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const [addedToast, setAddedToast] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'details' | 'care' | 'safety'>('details');

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleBuyNow = () => {
    onBuyNow(product, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-10 my-8 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50 shrink-0">
          <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
            <img src={BRAND_LOGO} alt="Kidzzone" className="h-6 w-auto object-contain shrink-0" />
            <span aria-hidden="true">/</span>
            <span className="capitalize">{product.categoryLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="text-orange-600 font-semibold">{product.ageGroup}</span>
            <span aria-hidden="true">/</span>
            <span className="text-stone-900 font-semibold truncate max-w-xs">{product.name}</span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content: 2-Column Split */}
        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Column: Visual Showcase Gallery */}
          <div className="md:col-span-6 space-y-4">
            <div className="relative aspect-4/3 w-full bg-stone-100 rounded-xl overflow-hidden border border-stone-200">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {product.discountPercent > 0 && (
                <div className="absolute top-3 left-3 bg-orange-600 text-white text-xs font-bold px-2.5 py-1 rounded shadow-xs uppercase tracking-wider">
                  Save {product.discountPercent}%
                </div>
              )}
            </div>

            {/* Quick Garment Features List */}
            <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/80 text-xs space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-stone-900 uppercase tracking-wider text-[11px]">
                <Baby className="w-3.5 h-3.5 text-orange-600" />
                <span>Parent-Approved Details</span>
              </div>
              <ul className="space-y-1.5 text-stone-600">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              {/* Unboxed Metadata Header */}
              <div className="flex items-center gap-2 text-xs text-stone-500 font-medium mb-1">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-orange-600">Age: {product.ageGroup}</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{product.gender}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-medium">Ready to ship</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight leading-tight">
                {product.name}
              </h1>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-amber-500 text-amber-500'
                          : 'fill-stone-200 text-stone-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold font-mono text-stone-800 tabular-nums">
                  {product.rating}
                </span>
                <span className="text-xs text-stone-400">
                  ({product.reviewsCount} parent reviews)
                </span>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-3xl font-bold font-mono text-stone-900 tabular-nums">
                  ₹{product.price}
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-base text-stone-400 line-through font-mono tabular-nums">
                      ₹{product.originalPrice}
                    </span>
                    <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 font-mono">
                      -{product.discountPercent}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="text-xs text-stone-600 leading-relaxed mt-4">
                {product.description}
              </p>
            </div>

            {/* Variant Selectors */}
            <div className="space-y-4 pt-4 border-t border-stone-200">
              {/* Color Swatches */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-2">
                  Color Shade: <span className="text-stone-500 font-normal">{selectedColor}</span>
                </label>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      className={`w-7 h-7 rounded-full transition-all cursor-pointer relative flex items-center justify-center ${
                        selectedColor === c.name
                          ? 'ring-2 ring-stone-900 ring-offset-2 scale-110'
                          : 'border border-stone-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {selectedColor === c.name && (
                        <div
                          className={`w-2 h-2 rounded-full ${
                            c.hex === '#fafaf9' || c.hex === '#f5f0e8' || c.hex === '#fdfbf7' || c.hex === '#f7f6f2'
                              ? 'bg-stone-900'
                              : 'bg-white'
                          }`}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector with Kids Size Guide */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-stone-800">
                    Age Size: <span className="text-stone-500 font-mono font-normal">{selectedSize}</span>
                  </label>
                  <button
                    onClick={() => setShowSizeGuide(!showSizeGuide)}
                    className="text-xs text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{showSizeGuide ? 'Hide Kids Size Chart' : 'Kids Size Chart'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-2 text-xs font-mono font-semibold rounded-lg border transition-all cursor-pointer ${
                        selectedSize === s
                          ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                          : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100 hover:border-stone-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {/* Kids Sizing Chart Dropdown Table */}
                {showSizeGuide && (
                  <div className="mt-3 p-3 bg-stone-50 rounded-lg border border-stone-200 text-xs animate-in fade-in duration-150">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                        Child Age & Measurement Guide
                      </span>
                      <span className="text-[10px] text-orange-600 font-medium">Growth Tip: Size up if between sizes</span>
                    </div>
                    <table className="w-full text-stone-600 font-mono text-[11px]">
                      <thead>
                        <tr className="border-b border-stone-200 text-stone-900 text-left">
                          <th className="py-1">Size</th>
                          <th className="py-1">Weight</th>
                          <th className="py-1">Height</th>
                          <th className="py-1">Chest</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        <tr>
                          <td className="py-1 font-semibold text-stone-900">0-3M</td>
                          <td className="py-1">7–12 lbs</td>
                          <td className="py-1">21–24"</td>
                          <td className="py-1">16"</td>
                        </tr>
                        <tr>
                          <td className="py-1 font-semibold text-stone-900">3-6M</td>
                          <td className="py-1">12–17 lbs</td>
                          <td className="py-1">24–27"</td>
                          <td className="py-1">17"</td>
                        </tr>
                        <tr>
                          <td className="py-1 font-semibold text-stone-900">6-12M</td>
                          <td className="py-1">17–22 lbs</td>
                          <td className="py-1">27–30"</td>
                          <td className="py-1">18"</td>
                        </tr>
                        <tr>
                          <td className="py-1 font-semibold text-stone-900">12-18M</td>
                          <td className="py-1">22–27 lbs</td>
                          <td className="py-1">30–33"</td>
                          <td className="py-1">19"</td>
                        </tr>
                        <tr>
                          <td className="py-1 font-semibold text-stone-900">2T - 3T</td>
                          <td className="py-1">28–34 lbs</td>
                          <td className="py-1">34–38"</td>
                          <td className="py-1">21"</td>
                        </tr>
                        <tr>
                          <td className="py-1 font-semibold text-stone-900">4T - 5Y</td>
                          <td className="py-1">35–42 lbs</td>
                          <td className="py-1">39–43"</td>
                          <td className="py-1">23"</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Quantity Stepper */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-2">
                  Quantity
                </label>
                <div className="flex items-center border border-stone-200 rounded-lg w-32 bg-stone-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-9 flex items-center justify-center text-stone-700 hover:bg-stone-200 rounded-l-lg transition-colors font-mono font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-mono font-bold text-stone-900 text-sm tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-9 flex items-center justify-center text-stone-700 hover:bg-stone-200 rounded-r-lg transition-colors font-mono font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons: Add to Bag & Buy Now & Wishlist */}
            <div className="space-y-2.5 pt-4 border-t border-stone-200">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3.5 px-4 rounded-xl font-semibold text-sm transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer ${
                    addedToast
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-900 hover:bg-stone-800 text-white'
                  }`}
                >
                  {addedToast ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Shopping Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-orange-400" />
                      <span>Add to Bag · ₹{(product.price * quantity).toFixed(0)}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onToggleWishlist(product)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'border-rose-300 bg-rose-50 text-rose-600'
                      : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-all shadow-sm cursor-pointer"
              >
                Instant Buy with 1-Click
              </button>
            </div>

            {/* Tabs for Fabric, Care & Safety */}
            <div className="pt-4 border-t border-stone-200">
              <div className="flex border-b border-stone-200 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 pr-4 transition-colors cursor-pointer ${
                    activeTab === 'details'
                      ? 'border-b-2 border-stone-900 text-stone-900 font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Fabric & Cut
                </button>
                <button
                  onClick={() => setActiveTab('safety')}
                  className={`pb-2 px-4 transition-colors cursor-pointer ${
                    activeTab === 'safety'
                      ? 'border-b-2 border-stone-900 text-stone-900 font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Baby Skin Safety
                </button>
                <button
                  onClick={() => setActiveTab('care')}
                  className={`pb-2 px-4 transition-colors cursor-pointer ${
                    activeTab === 'care'
                      ? 'border-b-2 border-stone-900 text-stone-900 font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Laundry & Washing
                </button>
              </div>

              <div className="py-3 text-xs text-stone-600">
                {activeTab === 'details' && (
                  <div className="space-y-1">
                    <p><strong className="text-stone-900">Composition:</strong> {product.fabric}</p>
                    <p><strong className="text-stone-900">Room to Grow:</strong> {product.fit}</p>
                  </div>
                )}
                {activeTab === 'safety' && (
                  <div className="space-y-1">
                    <p><strong className="text-stone-900">OEKO-TEX & GOTS:</strong> Tested free from 100+ harmful chemicals, heavy metals, formaldehyde, and pesticide residues.</p>
                    <p><strong className="text-stone-900">Scratch-Free:</strong> No itchy woven labels. All care tags are printed with water-based baby safe ink.</p>
                  </div>
                )}
                {activeTab === 'care' && (
                  <p>{product.careInstructions}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
