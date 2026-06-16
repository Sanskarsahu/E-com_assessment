import React, { useState, useMemo } from 'react';
import { useFilters } from '../hooks/useFilters';
import { useProducts } from '../hooks/useProducts';
import { filterProducts } from '../utils/filterProducts';
import { CategoryFilter } from '../components/Filters/CategoryFilter';
import { BrandFilter } from '../components/Filters/BrandFilter';
import { PriceFilter } from '../components/Filters/PriceFilter';
import { ProductGrid } from '../components/ProductGrid';
import { Pagination } from '../components/Pagination';
import { ErrorState } from '../components/ErrorState';
import { Loader } from '../components/Loader';
import { SlidersHorizontal, X, ArrowUpDown, Trash2 } from 'lucide-react';

const ITEMS_PER_PAGE = 8;

export const ProductListing = () => {
  const {
    selectedCategory,
    selectedBrands,
    minPrice,
    maxPrice,
    currentPage,
    searchQuery,
    sortBy,
    setCategory,
    toggleBrand,
    setPriceRange,
    setPage,
    setSortBy,
    clearAllFilters,
  } = useFilters();

  const {
    products,
    categories,
    loading,
    categoriesLoading,
    error,
    uniqueBrands,
    refetchProducts,
  } = useProducts(selectedCategory);

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // 1. Process client-side filtering and sorting
  const filteredProducts = useMemo(() => {
    return filterProducts(products, {
      selectedCategory,
      selectedBrands,
      minPrice,
      maxPrice,
      searchQuery,
      sortBy,
    });
  }, [products, selectedCategory, selectedBrands, minPrice, maxPrice, searchQuery, sortBy]);

  // 2. Perform client-side pagination slicing
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory) count += 1;
    if (selectedBrands.length > 0) count += selectedBrands.length;
    if (minPrice || maxPrice) count += 1;
    if (searchQuery) count += 1;
    return count;
  }, [selectedCategory, selectedBrands, minPrice, maxPrice, searchQuery]);

  // Handle error states
  if (error) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <ErrorState message={error} onRetry={refetchProducts} />
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 flex flex-col">
      {/* Page Title & Search Results Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-text-main flex items-center gap-2">
            All Products
            {selectedCategory && (
              <span className="text-sm font-medium text-text-muted capitalize">
                / {selectedCategory.replace('-', ' ')}
              </span>
            )}
          </h1>
          <p className="text-xs text-text-muted mt-0.5">
            {searchQuery ? (
              <span>
                Search results for "<span className="font-semibold text-text-main">{searchQuery}</span>" ({filteredProducts.length} items found)
              </span>
            ) : (
              <span>Discover the best products at unbeatable prices</span>
            )}
          </p>
        </div>

        {/* Filter Controls Row */}
        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsMobileFiltersOpen(true)}
            className="flex sm:hidden items-center space-x-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-text-main text-sm font-semibold px-4 py-2.5 rounded-xl transition-all"
            aria-label="Open filter menu"
          >
            <SlidersHorizontal size={16} />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="bg-primary-brand text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sorting Dropdown */}
          <div className="relative flex items-center space-x-2 bg-slate-100/50 dark:bg-slate-900/50 border border-border-main/55 rounded-xl px-3 py-2">
            <ArrowUpDown size={14} className="text-text-muted" />
            <select
              id="product-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs font-semibold text-text-main border-none focus:outline-none cursor-pointer outline-none"
              aria-label="Sort products by"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Customer Rating</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid & Sidebar Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:flex flex-col space-y-6 bg-bg-card border border-border-main rounded-2xl p-6 sticky top-20">
          <div className="flex items-center justify-between border-b border-border-main pb-4">
            <h3 className="font-bold text-text-main flex items-center gap-2">
              <SlidersHorizontal size={16} />
              <span>Filters</span>
            </h3>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-[11px] font-semibold text-red-500 hover:text-red-600 flex items-center gap-1 transition-all"
                aria-label="Clear all active filters"
              >
                <Trash2 size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setCategory}
            loading={categoriesLoading}
          />

          <hr className="border-border-main/50" />

          <BrandFilter
            brands={uniqueBrands}
            selectedBrands={selectedBrands}
            onToggleBrand={toggleBrand}
          />

          <hr className="border-border-main/50" />

          <PriceFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onApplyPrice={setPriceRange}
          />
        </aside>

        {/* Mobile Filters slide-over Drawer */}
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
            {/* Backdrop overlay */}
            <div 
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity" 
              onClick={() => setIsMobileFiltersOpen(false)}
            />
            
            {/* Drawer container */}
            <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-bg-card p-6 shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between border-b border-border-main pb-4 mb-4">
                <h3 className="font-bold text-text-main flex items-center gap-2">
                  <SlidersHorizontal size={16} />
                  <span>Filters</span>
                </h3>
                <div className="flex items-center space-x-2">
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={clearAllFilters}
                      className="text-xs text-red-500 hover:underline flex items-center gap-1"
                      aria-label="Clear all active filters"
                    >
                      Reset
                    </button>
                  )}
                  <button
                    onClick={() => setIsMobileFiltersOpen(false)}
                    className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-text-muted hover:text-text-main"
                    aria-label="Close filter menu"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="space-y-6 pb-8">
                <CategoryFilter
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setCategory}
                  loading={categoriesLoading}
                />
                
                <hr className="border-border-main/50" />
                
                <BrandFilter
                  brands={uniqueBrands}
                  selectedBrands={selectedBrands}
                  onToggleBrand={toggleBrand}
                />
                
                <hr className="border-border-main/50" />
                
                <PriceFilter
                  minPrice={minPrice}
                  maxPrice={maxPrice}
                  onApplyPrice={setPriceRange}
                />
              </div>
            </div>
          </div>
        )}

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-8 flex flex-col justify-between h-full">
          <ProductGrid
            products={paginatedProducts}
            loading={loading}
            onClearFilters={clearAllFilters}
          />

          {/* Pagination */}
          {!loading && filteredProducts.length > 0 && (
            <div className="pt-4 mt-auto">
              <Pagination
                currentPage={currentPage}
                totalItems={filteredProducts.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>

      </div>
    </main>
  );
};
