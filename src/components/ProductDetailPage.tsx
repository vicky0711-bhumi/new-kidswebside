import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Heart,
  Star,
  Check,
  ShieldCheck,
  Truck,
  RefreshCw,
  Ruler,
  ShoppingBag,
  Baby
} from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  wishlistIds: Set<string>;
  isWishlisted: boolean;
  saleSecondsLeft: number;
  backLabel?: string;
  onBack: () => void;
  onSelectCategory: (category: string) => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  onBuyNow: (product: Product, size: string, color: string, quantity: number) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  wishlistIds,
  isWishlisted,
  saleSecondsLeft,
  backLabel = 'Back to Shop',
  onBack,
  onSelectCategory,
  onSelectProduct,
  onToggleWishlist,
  onAddToCart,
  onBuyNow
}) => {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || '12-18M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Default');
  const [quantity, setQuantity] = useState<number>(1);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const [addedToast, setAddedToast] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'details' | 'safety' | 'care'>('details');
  const [imageError, setImageError] = useState<boolean>(false);

  const mins = String(Math.floor(saleSecondsLeft / 60)).padStart(2, '0');
  const secs = String(saleSecondsLeft % 60).padStart(2, '0');

  const relatedProducts = useMemo(() => {
    const sameCategory = allProducts.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = allProducts.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [allProducts, product]);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleBuyNow = () => {
    onBuyNow(product, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="bg-[#fcfbf9] min-h-screen">
      {/* Top Breadcrumb & Back Navigation Bar */}
      <div className="bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-stone-500 font-medium min-w-0">
            <button
              onClick={onBack}
              type="button"
              className="inline-flex items-center gap-1.5 text-stone-800 hover:text-orange-600 font-semibold transition-colors cursor-pointer shrink-0 max-w-[200px] sm:max-w-[260px]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="truncate">{backLabel}</span>
            </button>
            <span aria-hidden="true" className="text-stone-300">/</span>
            <button
              onClick={() => onSelectCategory(product.category)}
              className="hover:text-stone-900 transition-colors cursor-pointer truncate"
            >
              {product.categoryLabel}
            </button>
            <span aria-hidden="true" className="text-stone-300 hidden sm:inline">/</span>
            <span className="text-orange-600 font-semibold hidden sm:inline shrink-0">{product.ageGroup}</span>
            <span aria-hidden="true" className="text-stone-300 hidden md:inline">/</span>
            <span className="text-stone-900 font-semibold truncate hidden md:inline max-w-xs">
              {product.name}
            </span>
          </div>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Product Showcase Image & Key Guarantees */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-5">
            <div className="relative aspect-square w-full bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs">
              {!imageError ? (
                <img
                  src={product.image}
                  alt={product.name}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-stone-100 text-stone-500 p-8 text-center">
                  <span className="text-lg font-semibold text-stone-800">{product.name}</span>
                  <span className="text-sm text-stone-500 mt-1">{product.fabric}</span>
                </div>
              )}

              {product.discountPercent > 0 && (
                <div className="absolute top-4 left-4 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-md shadow-xs uppercase tracking-wider">
                  Save {product.discountPercent}%
                </div>
              )}

              <button
                onClick={() => onToggleWishlist(product)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md shadow-sm transition-all cursor-pointer ${
                  isWishlisted
                    ? 'bg-rose-50 text-rose-600'
                    : 'bg-white/90 text-stone-700 hover:bg-white hover:text-stone-900'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
              </button>
            </div>

            {/* Parent-Approved Details */}
            <div className="bg-white rounded-2xl p-5 border border-stone-200/80 space-y-3">
              <div className="flex items-center gap-2 font-bold text-stone-900 uppercase tracking-wider text-xs">
                <Baby className="w-4 h-4 text-orange-600" />
                <span>Parent-Approved Details</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-stone-600">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white rounded-xl border border-stone-200/80 p-3 flex flex-col items-center gap-1.5">
                <Truck className="w-4 h-4 text-orange-600" />
                <span className="text-[11px] font-semibold text-stone-800">Free Shipping</span>
                <span className="text-[10px] text-stone-500">Orders over ₹499</span>
              </div>
              <div className="bg-white rounded-xl border border-stone-200/80 p-3 flex flex-col items-center gap-1.5">
                <RefreshCw className="w-4 h-4 text-orange-600" />
                <span className="text-[11px] font-semibold text-stone-800">Easy Swaps</span>
                <span className="text-[10px] text-stone-500">14-day size exchange</span>
              </div>
              <div className="bg-white rounded-xl border border-stone-200/80 p-3 flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-orange-600" />
                <span className="text-[11px] font-semibold text-stone-800">UPI & Cards</span>
                <span className="text-[10px] text-stone-500">Secure online pay</span>
              </div>
            </div>
          </div>

          {/* Right Column: Purchase Details & Controls */}
          <div className="lg:col-span-6 space-y-6 bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-8 shadow-xs">
            {/* Metadata & Title */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 font-medium mb-2">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-orange-600">Age: {product.ageGroup}</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{product.gender}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-semibold">In stock & ready to ship</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight leading-tight">
                {product.name}
              </h1>

              {/* Star Rating */}
              <div className="flex items-center gap-2 mt-3">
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
                <span className="text-sm font-bold font-mono text-stone-800 tabular-nums">
                  {product.rating}
                </span>
                <span className="text-xs text-stone-400">
                  ({product.reviewsCount} parent reviews)
                </span>
              </div>

              {/* Price Row */}
              <div className="flex flex-wrap items-baseline gap-3 mt-5">
                <span className="text-3xl sm:text-4xl font-bold font-mono text-stone-900 tabular-nums">
                  ₹{product.price}
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-stone-400 line-through font-mono tabular-nums">
                      ₹{product.originalPrice}
                    </span>
                    <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded border border-orange-200 font-mono">
                      -{product.discountPercent}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-stone-400 mt-1">Inclusive of all taxes · Fast delivery across India</p>

              <p className="text-sm text-stone-600 leading-relaxed mt-5">
                {product.description}
              </p>
            </div>

            {/* Pastel Pink Bundle Offer Countdown Card (shown on all product pages) */}
            <div className="rounded-xl bg-[#ffedf7] border border-[#f9cbe3] px-5 py-6 text-center space-y-4">
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#ff66b2] tracking-tight leading-none">
                  Buy 3 Get 2 Free
                </div>
                <div className="text-sm sm:text-base font-medium text-[#d85a9b]">
                  Buy 2 Get 1 Free &amp; Buy 5 Get 3 Free
                </div>
              </div>

              {/* Live Countdown Timer */}
              <div className="flex items-start justify-center gap-2 sm:gap-3 font-sans tabular-nums">
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl font-bold text-[#6c5ce7] leading-none">00</span>
                  <span className="text-xs font-medium text-[#d85a9b] mt-1">Hrs</span>
                </div>
                <span className="text-4xl sm:text-5xl font-bold text-[#6c5ce7] leading-none">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl font-bold text-[#6c5ce7] leading-none">{mins}</span>
                  <span className="text-xs font-medium text-[#d85a9b] mt-1">Mins</span>
                </div>
                <span className="text-4xl sm:text-5xl font-bold text-[#6c5ce7] leading-none">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl font-bold text-[#6c5ce7] leading-none">{secs}</span>
                  <span className="text-xs font-medium text-[#d85a9b] mt-1">Secs</span>
                </div>
              </div>

              <p className="text-[11px] font-medium text-[#b83f81]">
                Automatically applied in your bag on all products
              </p>
            </div>

            {/* Variant Selectors */}
            <div className="space-y-5 pt-5 border-t border-stone-200">
              {/* Color Swatches */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-2.5">
                  Color Shade: <span className="text-stone-500 font-normal">{selectedColor}</span>
                </label>
                <div className="flex items-center gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      className={`w-8 h-8 rounded-full transition-all cursor-pointer relative flex items-center justify-center ${
                        selectedColor === c.name
                          ? 'ring-2 ring-stone-900 ring-offset-2 scale-110'
                          : 'border border-stone-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {selectedColor === c.name && (
                        <div
                          className={`w-2 h-2 rounded-full ${
                            c.hex === '#fafaf9' ||
                            c.hex === '#f5f0e8' ||
                            c.hex === '#fdfbf7' ||
                            c.hex === '#f7f6f2' ||
                            c.hex === '#fef3c7' ||
                            c.hex === '#fef9c3'
                              ? 'bg-stone-900'
                              : 'bg-white'
                          }`}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Size Selector + Chart */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs font-semibold text-stone-800">
                    Age Size: <span className="text-stone-500 font-mono font-normal">{selectedSize}</span>
                  </label>
                  <button
                    onClick={() => setShowSizeGuide(!showSizeGuide)}
                    className="text-xs text-orange-600 hover:text-orange-700 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{showSizeGuide ? 'Hide Kids Size Chart' : 'Kids Size Chart'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-2.5 text-xs font-mono font-semibold rounded-lg border transition-all cursor-pointer ${
                        selectedSize === s
                          ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                          : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100 hover:border-stone-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {showSizeGuide && (
                  <div className="mt-3 p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold text-stone-800 uppercase tracking-wider">
                        Kids Age & Measurement Guide
                      </span>
                      <span className="text-[11px] text-orange-600 font-medium">
                        Tip: Size up if between sizes
                      </span>
                    </div>
                    <table className="w-full text-stone-600 font-mono text-[11px]">
                      <thead>
                        <tr className="border-b border-stone-200 text-stone-900 text-left">
                          <th className="py-1.5">Size</th>
                          <th className="py-1.5">Weight</th>
                          <th className="py-1.5">Height</th>
                          <th className="py-1.5">Chest</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        <tr>
                          <td className="py-1.5 font-semibold text-stone-900">0-3M</td>
                          <td className="py-1.5">3–5.5 kg</td>
                          <td className="py-1.5">53–61 cm</td>
                          <td className="py-1.5">40 cm</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 font-semibold text-stone-900">3-6M</td>
                          <td className="py-1.5">5.5–7.5 kg</td>
                          <td className="py-1.5">61–69 cm</td>
                          <td className="py-1.5">43 cm</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 font-semibold text-stone-900">6-12M</td>
                          <td className="py-1.5">7.5–10 kg</td>
                          <td className="py-1.5">69–76 cm</td>
                          <td className="py-1.5">46 cm</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 font-semibold text-stone-900">12-18M</td>
                          <td className="py-1.5">10–12 kg</td>
                          <td className="py-1.5">76–84 cm</td>
                          <td className="py-1.5">48 cm</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 font-semibold text-stone-900">2T - 3T</td>
                          <td className="py-1.5">12–15 kg</td>
                          <td className="py-1.5">86–97 cm</td>
                          <td className="py-1.5">53 cm</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 font-semibold text-stone-900">4T - 5Y</td>
                          <td className="py-1.5">16–19 kg</td>
                          <td className="py-1.5">99–110 cm</td>
                          <td className="py-1.5">58 cm</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 font-semibold text-stone-900">7-8Y</td>
                          <td className="py-1.5">22–26 kg</td>
                          <td className="py-1.5">120–128 cm</td>
                          <td className="py-1.5">64 cm</td>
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
                <div className="flex items-center border border-stone-200 rounded-lg w-36 bg-stone-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-11 h-10 flex items-center justify-center text-stone-700 hover:bg-stone-200 rounded-l-lg transition-colors font-mono font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-mono font-bold text-stone-900 text-sm tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-11 h-10 flex items-center justify-center text-stone-700 hover:bg-stone-200 rounded-r-lg transition-colors font-mono font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-5 border-t border-stone-200">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-4 px-5 rounded-xl font-semibold text-sm transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer ${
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
                  className={`p-4 rounded-xl border transition-colors cursor-pointer ${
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
                className="w-full py-4 px-5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-all shadow-sm cursor-pointer"
              >
                Buy Now · Instant Checkout
              </button>
            </div>

            {/* Fabric, Skin Safety & Care Tabs */}
            <div className="pt-5 border-t border-stone-200">
              <div className="flex border-b border-stone-200 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2.5 pr-4 transition-colors cursor-pointer ${
                    activeTab === 'details'
                      ? 'border-b-2 border-stone-900 text-stone-900 font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Fabric & Cut
                </button>
                <button
                  onClick={() => setActiveTab('safety')}
                  className={`pb-2.5 px-4 transition-colors cursor-pointer ${
                    activeTab === 'safety'
                      ? 'border-b-2 border-stone-900 text-stone-900 font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Kids Skin Safety
                </button>
                <button
                  onClick={() => setActiveTab('care')}
                  className={`pb-2.5 px-4 transition-colors cursor-pointer ${
                    activeTab === 'care'
                      ? 'border-b-2 border-stone-900 text-stone-900 font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Wash & Care
                </button>
              </div>

              <div className="py-4 text-xs text-stone-600 leading-relaxed">
                {activeTab === 'details' && (
                  <div className="space-y-1.5">
                    <p>
                      <strong className="text-stone-900">Composition:</strong> {product.fabric}
                    </p>
                    <p>
                      <strong className="text-stone-900">Room to Grow:</strong> {product.fit}
                    </p>
                  </div>
                )}
                {activeTab === 'safety' && (
                  <div className="space-y-1.5">
                    <p>
                      <strong className="text-stone-900 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        OEKO-TEX & GOTS Safe:
                      </strong>{' '}
                      Tested free from harmful chemicals, heavy metals, formaldehyde, and harsh dyes.
                    </p>
                    <p>
                      <strong className="text-stone-900">Scratch-Free Comfort:</strong> Tagless care labels printed with gentle water-based ink.
                    </p>
                  </div>
                )}
                {activeTab === 'care' && <p>{product.careInstructions}</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section (4-Column Grid) */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-stone-200/80">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider text-stone-900">
              You May Also Like
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlistIds.has(item.id)}
                onToggleWishlist={onToggleWishlist}
                onSelectProduct={onSelectProduct}
                onQuickAddToCart={(p, size, color) => onAddToCart(p, size, color, 1)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
