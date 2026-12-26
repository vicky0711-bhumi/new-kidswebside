import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Percent, RotateCcw, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  products: Product[];
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAddToCart: (product: Product, size: string, color: string) => void;
  initialCategory?: string;
  initialGender?: string;
  initialAgeGroup?: string;
  initialSearchQuery?: string;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAddToCart,
  initialCategory = 'all',
  initialGender = 'all',
  initialAgeGroup = 'all',
  initialSearchQuery = ''
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedGender, setSelectedGender] = useState<string>(initialGender);
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>(initialAgeGroup);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [onlyDiscounted, setOnlyDiscounted] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const categories = [
    { id: 'all', label: 'All Outfits' },
    { id: 'rompers', label: 'Baby Rompers' },
    { id: 'dresses', label: 'Linen Dresses' },
    { id: 'overalls', label: 'Denim Dungarees' },
    { id: 'knitwear', label: 'Knit Sweaters' },
    { id: 'sets', label: 'Play Sets' }
  ];

  const ageGroups = [
    { id: 'all', label: 'All Ages' },
    { id: '0-24M', label: '0-24M (Baby)' },
    { id: '2-4Y', label: '2-4Y (Toddler)' },
    { id: '4-8Y', label: '4-8Y (Kids)' }
  ];

  const genders = [
    { id: 'all', label: 'All' },
    { id: 'boys', label: 'Boys' },
    { id: 'girls', label: 'Girls' },
    { id: 'unisex', label: 'Unisex' }
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Category filter
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }

        // Age group filter
        if (selectedAgeGroup !== 'all' && product.ageGroup !== selectedAgeGroup && product.ageGroup !== 'all') {
          return false;
        }

        // Gender filter
        if (selectedGender !== 'all') {
          if (product.gender !== selectedGender && product.gender !== 'unisex') {
            return false;
          }
        }

        // Discount filter
        if (onlyDiscounted && product.discountPercent <= 0) {
          return false;
        }

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = product.name.toLowerCase().includes(q);
          const matchCat = product.categoryLabel.toLowerCase().includes(q);
          const matchFabric = product.fabric.toLowerCase().includes(q);
          const matchDesc = product.description.toLowerCase().includes(q);
          if (!matchName && !matchCat && !matchFabric && !matchDesc) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [products, selectedCategory, selectedGender, selectedAgeGroup, onlyDiscounted, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedGender('all');
    setSelectedAgeGroup('all');
    setSearchQuery('');
    setOnlyDiscounted(false);
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedGender !== 'all' ||
    selectedAgeGroup !== 'all' ||
    onlyDiscounted ||
    searchQuery.trim().length > 0;

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-orange-600 uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Organic Kids Wardrobe</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
            Soft Essentials for Baby & Child
          </h2>
          <p className="text-sm text-stone-500 mt-1">
            Carefully tailored small batches in breathable organic cotton, gentle linen, and soft stretch twill.
          </p>
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rompers, dresses, overalls..."
            className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-stone-200 rounded-lg placeholder-stone-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs p-1 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Interactive Controls Bar: Categories */}
      <div className="flex flex-col gap-4 pb-6 border-b border-stone-200">
        {/* Categories Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Secondary Row: Age Group Tabs, Gender, Sale Toggle, Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {/* Age Group Filter */}
          <div className="flex items-center gap-1 p-0.5 bg-stone-100 rounded-lg">
            {ageGroups.map((ag) => (
              <button
                key={ag.id}
                onClick={() => setSelectedAgeGroup(ag.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                  selectedAgeGroup === ag.id
                    ? 'bg-white text-stone-900 shadow-2xs font-bold text-orange-600'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {ag.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Gender Segmented Control */}
            <div className="flex items-center p-0.5 bg-stone-100 rounded-lg">
              {genders.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGender(g.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    selectedGender === g.id
                      ? 'bg-white text-stone-900 shadow-2xs font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            {/* Discounts Only Toggle */}
            <button
              onClick={() => setOnlyDiscounted(!onlyDiscounted)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 border transition-all cursor-pointer ${
                onlyDiscounted
                  ? 'bg-orange-50 border-orange-500 text-orange-700'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              <Percent className="w-3.5 h-3.5 text-orange-600" />
              <span>20%+ Deals</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-white border border-stone-200 rounded-lg px-2.5 py-1.5 text-xs">
              <SlidersHorizontal className="w-3.5 h-3.5 text-stone-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-stone-800 text-xs font-medium focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                title="Reset all filters"
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Metadata Bar */}
      <div className="flex items-center justify-between text-xs text-stone-500 mt-4 mb-6">
        <span>
          Showing <strong className="text-stone-900 font-semibold font-mono tabular-nums">{filteredProducts.length}</strong> kids outfits
          {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.label}`}
          {selectedAgeGroup !== 'all' && ` · Age: ${ageGroups.find(a => a.id === selectedAgeGroup)?.label}`}
          {onlyDiscounted && ' (On Sale)'}
        </span>
        {hasActiveFilters && (
          <button
            onClick={handleResetFilters}
            className="text-orange-600 hover:text-orange-700 font-medium underline underline-offset-2 cursor-pointer"
          >
            Clear active filters
          </button>
        )}
      </div>

      {/* Product Grid: 3-column desktop, 2-column tablet, 1-column mobile */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.has(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
              onQuickAddToCart={onQuickAddToCart}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 text-center bg-stone-50 rounded-xl border border-dashed border-stone-200">
          <div className="w-12 h-12 mx-auto rounded-full bg-stone-200 flex items-center justify-center text-stone-500 mb-3">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-stone-900">No matching kids outfits found</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto mt-1 mb-4">
            We couldn't find items matching your current filters. Try resetting search criteria or check out all age groups.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  );
};
