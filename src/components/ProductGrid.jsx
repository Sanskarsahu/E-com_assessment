import React from 'react';
import { ProductCard } from './ProductCard';
import { Loader } from './Loader';
import { ShoppingBag, RotateCcw } from 'lucide-react';

/**
 * Grid layout representing products or their skeleton placeholders.
 * Handles empty results UI and clear filters action.
 */
export const ProductGrid = ({ 
  products = [], 
  loading = false, 
  onClearFilters 
}) => {
  // 1. Loading State
  if (loading) {
    return <Loader type="grid" count={8} />;
  }

  // 2. Empty State (No matching products)
  if (products.length === 0) {
    return (
      <div 
        className="flex flex-col items-center justify-center py-16 px-4 border border-dashed border-border-main rounded-2xl bg-slate-50/50 dark:bg-slate-900/10 text-center max-w-lg mx-auto"
        role="status"
      >
        <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-full text-text-muted mb-4">
          <ShoppingBag size={28} />
        </div>
        
        <h3 className="text-base font-semibold text-text-main mb-1">
          No products found
        </h3>
        
        <p className="text-xs text-text-muted mb-6">
          Your current filters are too specific. Try relaxing them or clearing all filters to see other products.
        </p>

        {onClearFilters && (
          <button
            onClick={onClearFilters}
            className="inline-flex items-center space-x-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-text-main text-xs font-semibold px-4 py-2 rounded-xl transition-all active:scale-95 duration-100"
            aria-label="Clear all active filters"
          >
            <RotateCcw size={12} />
            <span>Reset All Filters</span>
          </button>
        )}
      </div>
    );
  }

  // 3. Grid Rendering
  return (
    <div 
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
      aria-label="Product listing grid"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
