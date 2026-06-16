import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi';
import { Loader } from '../components/Loader';
import { ErrorState } from '../components/ErrorState';
import { Star, ArrowLeft, ShieldCheck, Truck, RotateCcw, Package } from 'lucide-react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImage, setActiveImage] = useState('');

  // Fetch product details
  useEffect(() => {
    const getProductDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await productApi.fetchProductById(id);
        setProduct(data);
        // Default to the first image or thumbnail
        setActiveImage(data.images?.[0] || data.thumbnail);
      } catch (err) {
        console.error('Error fetching product detail:', err);
        setError(err.message || 'Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };

    getProductDetails();
  }, [id]);

  // Go back using browser history to preserve search parameters and scroll position
  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1">
        <button 
          onClick={handleBack}
          className="inline-flex items-center space-x-2 text-text-muted hover:text-text-main mb-8 focus:outline-none focus:ring-2 focus:ring-primary-brand rounded-lg p-1"
        >
          <ArrowLeft size={16} />
          <span className="text-sm font-semibold">Back to Products</span>
        </button>
        <Loader type="detail" />
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <div className="space-y-6 text-center">
          <button 
            onClick={handleBack}
            className="inline-flex items-center space-x-2 text-text-muted hover:text-text-main focus:outline-none focus:ring-2 focus:ring-primary-brand rounded-lg p-1"
          >
            <ArrowLeft size={16} />
            <span className="text-sm font-semibold">Back to Products</span>
          </button>
          <ErrorState message={error || 'Product not found'} onRetry={() => window.location.reload()} />
        </div>
      </main>
    );
  }

  const {
    title,
    description,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    category,
    images = [],
    tags = [],
    warrantyInformation,
    shippingInformation,
    returnPolicy,
    reviews = [],
    sku,
    weight,
    dimensions = {}
  } = product;

  const originalPrice = discountPercentage 
    ? (price / (1 - discountPercentage / 100)).toFixed(2)
    : null;

  // Stock status text and color
  const getStockStatus = () => {
    if (stock === 0) return { text: 'Out of Stock', color: 'text-red-500 bg-red-50 dark:bg-red-950/20 border-red-200' };
    if (stock < 10) return { text: `Only ${stock} left in stock`, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20 border-amber-200' };
    return { text: 'In Stock', color: 'text-green-500 bg-green-50 dark:bg-green-950/20 border-green-200' };
  };

  const stockStatus = getStockStatus();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
      {/* Back button */}
      <button 
        onClick={handleBack}
        className="inline-flex items-center space-x-2 text-text-muted hover:text-text-main mb-6 group focus:outline-none focus:ring-2 focus:ring-primary-brand rounded-lg p-1"
        aria-label="Back to product catalog"
      >
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        <span className="text-sm font-semibold">Back to Products</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-bg-card border border-border-main rounded-3xl p-6 sm:p-8 shadow-sm">
        
        {/* Left: Product Images Gallery */}
        <div className="space-y-4">
          {/* Main active image preview */}
          <div className="w-full aspect-square md:aspect-4/3 bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-border-main flex items-center justify-center p-4">
            <img
              src={activeImage}
              alt={title}
              className="object-contain max-h-full max-w-full rounded-lg transition-all duration-300"
            />
          </div>

          {/* Gallery Thumbnails */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3" role="group" aria-label="Product image gallery">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden p-1 border-2 transition-all ${
                    activeImage === img
                      ? 'border-primary-brand bg-primary-brand/5 scale-95 shadow'
                      : 'border-border-main hover:border-slate-400'
                  }`}
                  aria-label={`View image ${index + 1}`}
                >
                  <img src={img} alt="" className="object-contain w-full h-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col space-y-6">
          {/* Brand & Category row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold bg-slate-100 dark:bg-slate-900 text-text-muted px-3 py-1 rounded-full border border-border-main uppercase tracking-wider">
              {brand || 'Generic'}
            </span>
            <span className="text-xs font-semibold text-text-muted capitalize">
              {category.replace('-', ' ')}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
            {title}
          </h2>

          {/* Ratings & SKU row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm border-b border-border-main/50 pb-4">
            <div className="flex items-center space-x-1.5">
              <div className="flex items-center text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < Math.round(rating) ? 'currentColor' : 'none'} 
                    className={i < Math.round(rating) ? 'stroke-none' : 'text-slate-300 dark:text-slate-700'}
                  />
                ))}
              </div>
              <span className="font-bold text-text-main">{rating.toFixed(1)}</span>
              <span className="text-xs text-text-muted">/ 5.0</span>
            </div>
            {sku && (
              <>
                <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
                <span className="text-xs text-text-muted">
                  SKU: <span className="font-mono text-text-main">{sku}</span>
                </span>
              </>
            )}
          </div>

          {/* Price & Discount */}
          <div className="flex items-baseline space-x-3">
            <span className="text-3xl font-black text-text-main">
              ${price.toFixed(2)}
            </span>
            {discountPercentage && discountPercentage > 0 && (
              <>
                <span className="text-base text-text-muted line-through font-medium" aria-label="Original price">
                  ${originalPrice}
                </span>
                <span className="text-xs font-bold text-red-500 bg-red-500/10 px-2.5 py-1 rounded-lg border border-red-500/20">
                  {Math.round(discountPercentage)}% OFF
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider">
              Description
            </h3>
            <p className="text-sm leading-relaxed text-text-muted">
              {description}
            </p>
          </div>

          {/* Stock & Purchase status */}
          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
              Availability:
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${stockStatus.color}`}>
              {stockStatus.text}
            </span>
          </div>

          {/* Cart Actions (UI Only) */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border-main/50">
            <button 
              disabled={stock === 0}
              className="flex-1 bg-primary-brand hover:bg-primary-brand-hover disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-text-muted text-white font-bold py-3 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95 duration-100 flex items-center justify-center space-x-2 text-sm"
              aria-label="Add to cart (Demonstration)"
            >
              <Package size={18} />
              <span>Add to Cart</span>
            </button>
            <button 
              disabled={stock === 0}
              className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 disabled:bg-transparent disabled:opacity-50 text-text-main font-bold py-3 px-6 rounded-2xl border border-border-main transition-all active:scale-95 duration-100 text-sm"
              aria-label="Buy now (Demonstration)"
            >
              Buy Now
            </button>
          </div>

          {/* Trust badges / Product details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border-main/50 text-xs">
            {warrantyInformation && (
              <div className="flex items-center space-x-2 text-text-muted">
                <ShieldCheck size={16} className="text-primary-brand shrink-0" />
                <span>{warrantyInformation}</span>
              </div>
            )}
            {shippingInformation && (
              <div className="flex items-center space-x-2 text-text-muted">
                <Truck size={16} className="text-primary-brand shrink-0" />
                <span>{shippingInformation}</span>
              </div>
            )}
            {returnPolicy && (
              <div className="flex items-center space-x-2 text-text-muted">
                <RotateCcw size={16} className="text-primary-brand shrink-0" />
                <span>{returnPolicy}</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex items-center gap-2 pt-2">
              <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Tags:</span>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="text-[10px] font-semibold text-text-muted bg-slate-100 dark:bg-slate-900 border border-border-main px-2.5 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Specifications list (Accordion-like or grid section for details) */}
      <div className="mt-8 bg-bg-card border border-border-main rounded-3xl p-6 sm:p-8 shadow-sm">
        <h3 className="text-lg font-bold text-text-main mb-6 border-b border-border-main/50 pb-3">
          Product Specifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm">
          {weight && (
            <div className="space-y-1">
              <span className="text-xs text-text-muted block uppercase">Weight</span>
              <span className="font-semibold text-text-main">{weight} kg</span>
            </div>
          )}
          {dimensions.width && (
            <div className="space-y-1">
              <span className="text-xs text-text-muted block uppercase">Dimensions (W x H x D)</span>
              <span className="font-semibold text-text-main">
                {dimensions.width} x {dimensions.height} x {dimensions.depth} cm
              </span>
            </div>
          )}
          <div className="space-y-1">
            <span className="text-xs text-text-muted block uppercase">Category</span>
            <span className="font-semibold text-text-main capitalize">{category.replace('-', ' ')}</span>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-text-muted block uppercase">Brand</span>
            <span className="font-semibold text-text-main">{brand || 'Generic'}</span>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-text-muted block uppercase">Stock Limit</span>
            <span className="font-semibold text-text-main">{stock} units</span>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      {reviews.length > 0 && (
        <div className="mt-8 bg-bg-card border border-border-main rounded-3xl p-6 sm:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-text-main mb-6 border-b border-border-main/50 pb-3">
            Customer Reviews ({reviews.length})
          </h3>
          <div className="divide-y divide-border-main/55 space-y-6">
            {reviews.map((review, i) => (
              <div key={i} className={`pt-6 ${i === 0 ? 'pt-0' : ''}`} role="comment">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-primary-brand/10 text-primary-brand flex items-center justify-center font-bold text-xs uppercase">
                      {review.reviewerName?.slice(0, 2)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text-main">{review.reviewerName}</h4>
                      <p className="text-[10px] text-text-muted">{new Date(review.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-amber-500">
                    {Array.from({ length: 5 }).map((_, rIdx) => (
                      <Star 
                        key={rIdx} 
                        size={12} 
                        fill={rIdx < Math.round(review.rating) ? 'currentColor' : 'none'} 
                        className={rIdx < Math.round(review.rating) ? 'stroke-none' : 'text-slate-300 dark:text-slate-700'}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-text-muted leading-relaxed pl-10">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
};
