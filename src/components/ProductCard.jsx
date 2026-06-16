import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowUpRight } from 'lucide-react';

/**
 * Responsive product card with hover animations (scale, shadow transition).
 * Clicking navigates to /product/:id.
 */
export const ProductCard = ({ product }) => {
  const {
    id,
    title,
    price,
    rating,
    brand,
    category,
    thumbnail,
    discountPercentage,
  } = product;

  // Calculate price before discount for visual comparison (optional, nice touch)
  const originalPrice = discountPercentage 
    ? (price / (1 - discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <Link
      to={`/product/${id}`}
      className="group relative flex flex-col bg-bg-card border border-border-main rounded-2xl p-4 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:border-primary-brand/30 focus:outline-none focus:ring-2 focus:ring-primary-brand overflow-hidden"
      aria-label={`View details for ${title}`}
    >
      {/* Discount Badge */}
      {discountPercentage && discountPercentage > 0 && (
        <span className="absolute top-6 left-6 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm">
          -{Math.round(discountPercentage)}% OFF
        </span>
      )}

      {/* Product Image Container */}
      <div className="relative w-full aspect-square bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden mb-4 flex items-center justify-center">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="object-contain w-full h-full p-2 transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/300x300?text=No+Image';
          }}
        />
        {/* Hover Arrow Glow */}
        <div className="absolute top-3 right-3 p-1.5 bg-white/80 dark:bg-slate-950/80 rounded-lg text-primary-brand opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
          <ArrowUpRight size={14} className="stroke-[2.5]" />
        </div>
      </div>

      {/* Category & Brand */}
      <div className="flex items-center space-x-1.5 text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-1">
        <span className="truncate max-w-[80px]">{brand || 'Generic'}</span>
        <span className="text-slate-300 dark:text-slate-700">•</span>
        <span className="truncate max-w-[80px]">{category}</span>
      </div>

      {/* Product Title */}
      <h3 className="text-sm font-semibold text-text-main group-hover:text-primary-brand transition-colors line-clamp-2 min-h-[40px] mb-2">
        {title}
      </h3>

      {/* Rating Row */}
      <div className="flex items-center space-x-1 mb-3">
        <div className="flex items-center text-amber-500">
          <Star size={13} fill="currentColor" className="stroke-none" />
        </div>
        <span className="text-xs font-semibold text-text-main">{rating.toFixed(1)}</span>
        <span className="text-[10px] text-text-muted">/ 5.0</span>
      </div>

      {/* Price & Cart CTA Section */}
      <div className="mt-auto flex items-end justify-between pt-2 border-t border-border-main/50">
        <div className="flex flex-col">
          {originalPrice && (
            <span className="text-[10px] text-text-muted line-through" aria-hidden="true">
              ${originalPrice}
            </span>
          )}
          <span className="text-base font-bold text-text-main">
            ${price.toFixed(2)}
          </span>
        </div>

        {/* Action Button Indicator */}
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-900 group-hover:bg-primary-brand group-hover:text-white transition-all text-text-muted">
          +
        </span>
      </div>
    </Link>
  );
};
