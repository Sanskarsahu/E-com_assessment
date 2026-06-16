import React from 'react';

/**
 * Reusable loading skeletons for different UI elements.
 */
export const Loader = ({ type = 'grid', count = 8 }) => {
  // Skeleton for category checkboxes in the sidebar
  if (type === 'categories') {
    return (
      <div className="space-y-3" role="status" aria-label="Loading categories">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="flex items-center space-x-3 animate-pulse">
            <div className="w-5 h-5 bg-slate-200 dark:bg-slate-800 rounded"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
          </div>
        ))}
        <span className="sr-only">Loading categories...</span>
      </div>
    );
  }

  // Skeleton for product cards in the grid
  if (type === 'grid') {
    return (
      <div 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
        role="status"
        aria-label="Loading products"
      >
        {Array.from({ length: count }).map((_, index) => (
          <div 
            key={index} 
            className="bg-bg-card border border-border-main rounded-2xl p-4 space-y-4 animate-pulse shadow-sm"
          >
            {/* Thumbnail Skeleton */}
            <div className="w-full aspect-square bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
            
            {/* Title & Brand Skeletons */}
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
              <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
            </div>
            
            {/* Rating Skeleton */}
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-8"></div>
            </div>

            {/* Price Skeleton */}
            <div className="flex justify-between items-center pt-2">
              <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-20"></div>
              <div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
            </div>
          </div>
        ))}
        <span className="sr-only">Loading products...</span>
      </div>
    );
  }

  // Skeleton for the Product Detail Page
  if (type === 'detail') {
    return (
      <div 
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 animate-pulse"
        role="status"
        aria-label="Loading product details"
      >
        {/* Images gallery skeleton */}
        <div className="space-y-4">
          <div className="w-full aspect-square md:aspect-4/3 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
            ))}
          </div>
        </div>

        {/* Text descriptions skeleton */}
        <div className="space-y-6">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
          <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
          <div className="flex items-center space-x-2">
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-12"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-16"></div>
          </div>
          <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
          </div>
          <div className="pt-6 border-t border-border-main space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
            </div>
          </div>
        </div>
        <span className="sr-only">Loading product details...</span>
      </div>
    );
  }

  // Fallback simple spinner
  return (
    <div className="flex items-center justify-center py-12" role="status" aria-label="Loading">
      <div className="w-12 h-12 border-4 border-slate-200 border-t-primary-brand rounded-full animate-spin"></div>
      <span className="sr-only">Loading...</span>
    </div>
  );
};
