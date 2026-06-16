import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';

/**
 * Brand filter rendering multi-select checkboxes.
 * Dynamically updates based on brands present in currently loaded products.
 */
export const BrandFilter = ({ 
  brands = [], 
  selectedBrands = [], 
  onToggleBrand 
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Local filtering of brand names inside the filter sidebar
  const filteredBrands = useMemo(() => {
    if (!searchTerm.trim()) return brands;
    const term = searchTerm.toLowerCase();
    return brands.filter(brand => brand.toLowerCase().includes(term));
  }, [brands, searchTerm]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-text-main tracking-wide uppercase">
          Brands
        </h4>
        {selectedBrands.length > 0 && (
          <span className="text-[10px] bg-primary-brand/10 text-primary-brand font-bold px-2 py-0.5 rounded-full">
            {selectedBrands.length} selected
          </span>
        )}
      </div>

      {brands.length === 0 ? (
        <p className="text-xs text-text-muted">No brands found in this category.</p>
      ) : (
        <div className="space-y-2">
          {/* Brand Local Search Box - Premium UX helper */}
          {brands.length > 5 && (
            <div className="relative">
              <input
                type="text"
                placeholder="Search brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 text-xs text-text-main placeholder-slate-400 focus:bg-bg-card focus:border-primary-brand focus:ring-1 focus:ring-primary-brand/20 transition-all outline-none"
              />
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                <Search size={12} />
              </div>
            </div>
          )}

          <fieldset className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            <legend className="sr-only">Choose one or more product brands</legend>
            {filteredBrands.length === 0 ? (
              <p className="text-xs text-text-muted py-2 text-center">No brands match.</p>
            ) : (
              filteredBrands.map((brand) => {
                const isChecked = selectedBrands.includes(brand);
                return (
                  <label 
                    key={brand}
                    className={`flex items-center space-x-3 text-xs rounded-lg p-1.5 cursor-pointer transition-all hover:bg-slate-100 dark:hover:bg-slate-900 border ${
                      isChecked 
                        ? 'border-primary-brand/20 bg-primary-brand/5 font-semibold text-primary-brand' 
                        : 'border-transparent text-text-muted hover:text-text-main'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleBrand(brand)}
                      className="w-3.5 h-3.5 rounded border-slate-300 dark:border-slate-700 text-primary-brand focus:ring-primary-brand custom-checkbox"
                    />
                    <span className="flex-1 truncate">{brand}</span>
                  </label>
                );
              })
            )}
          </fieldset>
        </div>
      )}
    </div>
  );
};
