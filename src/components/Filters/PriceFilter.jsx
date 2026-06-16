import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Price range filter with validation (Min <= Max, numeric validation).
 * Updates global filters on "Apply" button click.
 */
export const PriceFilter = ({ 
  minPrice = '', 
  maxPrice = '', 
  onApplyPrice 
}) => {
  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);
  const [error, setError] = useState('');

  // Keep local inputs in sync with URL filter changes (e.g. when filters are cleared)
  useEffect(() => {
    setLocalMin(minPrice);
    setLocalMax(maxPrice);
    setError('');
  }, [minPrice, maxPrice]);

  const handleApply = (e) => {
    e.preventDefault();

    // Reset error
    setError('');

    // Parse values
    const minVal = localMin === '' ? '' : parseFloat(localMin);
    const maxVal = localMax === '' ? '' : parseFloat(localMax);

    // 1. Check numeric validity
    if (minVal !== '' && (isNaN(minVal) || minVal < 0)) {
      setError('Min price must be a positive number');
      return;
    }
    if (maxVal !== '' && (isNaN(maxVal) || maxVal < 0)) {
      setError('Max price must be a positive number');
      return;
    }

    // 2. Validate Min <= Max rule
    if (minVal !== '' && maxVal !== '' && minVal > maxVal) {
      setError('Min price cannot exceed Max price');
      return;
    }

    // Apply filters to URL search params
    onApplyPrice(localMin, localMax);
  };

  const handleClear = () => {
    setLocalMin('');
    setLocalMax('');
    setError('');
    onApplyPrice('', '');
  };

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-text-main tracking-wide uppercase">
        Price Range
      </h4>

      <form onSubmit={handleApply} className="space-y-3">
        <div className="flex items-center space-x-2">
          {/* Min input */}
          <div className="flex-1">
            <label htmlFor="price-min" className="sr-only">Min price</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-xs text-text-muted">$</span>
              <input
                id="price-min"
                type="number"
                min="0"
                placeholder="Min"
                value={localMin}
                onChange={(e) => setLocalMin(e.target.value)}
                className="w-full pl-6 pr-2 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 text-xs text-text-main placeholder-slate-400 focus:bg-bg-card focus:border-primary-brand transition-all outline-none"
              />
            </div>
          </div>

          <span className="text-text-muted text-xs">to</span>

          {/* Max input */}
          <div className="flex-1">
            <label htmlFor="price-max" className="sr-only">Max price</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-xs text-text-muted">$</span>
              <input
                id="price-max"
                type="number"
                min="0"
                placeholder="Max"
                value={localMax}
                onChange={(e) => setLocalMax(e.target.value)}
                className="w-full pl-6 pr-2 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 text-xs text-text-main placeholder-slate-400 focus:bg-bg-card focus:border-primary-brand transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* Validation Feedback */}
        {error && (
          <div className="flex items-start space-x-1 text-[11px] text-red-500 bg-red-50 dark:bg-red-950/20 p-2 rounded-lg" role="alert">
            <AlertCircle size={12} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            type="submit"
            className="flex-1 bg-primary-brand hover:bg-primary-brand-hover text-white text-xs font-semibold py-2 rounded-lg shadow-sm hover:shadow transition-all active:scale-95 duration-100"
          >
            Apply
          </button>
          
          {(localMin !== '' || localMax !== '') && (
            <button
              type="button"
              onClick={handleClear}
              className="px-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-text-muted hover:text-text-main text-xs font-medium py-2 rounded-lg transition-all"
              aria-label="Clear price filters"
            >
              Reset
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
