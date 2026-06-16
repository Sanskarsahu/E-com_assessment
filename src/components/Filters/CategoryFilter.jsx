import React from 'react';
import { Loader } from '../Loader';
import { ChevronRight } from 'lucide-react';

/**
 * Category filter rendering category names fetched from API.
 * Single select using checkboxes (checking one clears another, unchecking clears filter).
 */
export const CategoryFilter = ({ 
  categories = [], 
  selectedCategory = '', 
  onSelectCategory,
  loading = false
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-text-main">Category</h4>
        <Loader type="categories" count={6} />
      </div>
    );
  }

  const handleCheckboxChange = (slug) => {
    if (selectedCategory === slug) {
      onSelectCategory(''); // Uncheck: clear filter
    } else {
      onSelectCategory(slug); // Check: set active category
    }
  };

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-text-main tracking-wide uppercase">
        Categories
      </h4>
      
      {categories.length === 0 ? (
        <p className="text-xs text-text-muted">No categories available.</p>
      ) : (
        <fieldset className="space-y-2 max-h-60 overflow-y-auto pr-1">
          <legend className="sr-only">Choose a product category</legend>
          {categories.map((category) => {
            const isChecked = selectedCategory === category.slug;
            return (
              <label 
                key={category.slug}
                className={`flex items-center space-x-3 text-sm rounded-xl p-2 cursor-pointer transition-all hover:bg-slate-100 dark:hover:bg-slate-900 border ${
                  isChecked 
                    ? 'border-primary-brand/35 bg-primary-brand/5 font-medium text-primary-brand' 
                    : 'border-transparent text-text-muted hover:text-text-main'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCheckboxChange(category.slug)}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary-brand focus:ring-primary-brand custom-checkbox"
                />
                <span className="flex-1 truncate">{category.name}</span>
                {isChecked && <ChevronRight size={14} className="text-primary-brand shrink-0" />}
              </label>
            );
          })}
        </fieldset>
      )}
    </div>
  );
};
