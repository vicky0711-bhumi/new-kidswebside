import React, { useState, useMemo, useEffect } from 'react';
import { Search } from 'lucide-react';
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
  const [showAllProducts, setShowAllProducts] = useState<boolean>(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
    setShowAllProducts(false);
  }, [initialCategory]);

  useEffect(() => {
    setSelectedGender(initialGender);
    setShowAllProducts(false);
  }, [initialGender]);

  useEffect(() => {
    setSelectedAgeGroup(initialAgeGroup);
    setShowAllProducts(false);
  }, [initialAgeGroup]);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
    setShowAllProducts(false);
  }, [initialSearchQuery]);

  const categories = [
    { id: 'all', label: 'All Outfits' },
    { id: 'tees', label: 'Boys & Kids Tees' },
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
      .sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
  }, [products, selectedCategory, selectedGender, selectedAgeGroup, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedGender('all');
    setSelectedAgeGroup('all');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedGender !== 'all' ||
    selectedAgeGroup !== 'all' ||
    searchQuery.trim().length > 0;

  const collectionTitle = useMemo(() => {
    if (selectedCategory !== 'all') {
      return categories.find((c) => c.id === selectedCategory)?.label || 'Collection';
    }
    if (selectedGender !== 'all') {
      const genderLabel = genders.find((g) => g.id === selectedGender)?.label || '';
      return `${genderLabel} Collection`;
    }
    if (selectedAgeGroup !== 'all') {
      return ageGroups.find((a) => a.id === selectedAgeGroup)?.label || 'Kids Collection';
    }
    if (searchQuery.trim()) {
      return `Search: ${searchQuery.trim()}`;
    }
    return 'All Collections';
  }, [selectedCategory, selectedGender, selectedAgeGroup, searchQuery]);

  const visibleProducts = showAllProducts ? filteredProducts : filteredProducts.slice(0, 12);
  const hasMoreProducts = !showAllProducts && filteredProducts.length > 12;

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Centered Collection Name Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider text-stone-900">
          {collectionTitle}
        </h2>
        {hasActiveFilters && (
          <button
            onClick={handleResetFilters}
            className="mt-2 text-xs text-orange-600 hover:text-orange-700 font-medium underline underline-offset-2 cursor-pointer"
          >
            View all collections
          </button>
        )}
      </div>

      {/* Product Grid: 4-column desktop, 2-column mobile/tablet */}
      {visibleProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {visibleProducts.map((product) => (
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

          {/* Centered ALL PRODUCTS button after 12 products */}
          {hasMoreProducts && (
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setShowAllProducts(true)}
                className="bg-stone-950 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-10 py-3.5 hover:bg-stone-800 transition-colors cursor-pointer"
              >
                ALL PRODUCTS
              </button>
            </div>
          )}
        </>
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
