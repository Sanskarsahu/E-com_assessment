import { useContext, useEffect, useMemo } from 'react';
import { ProductContext } from '../context/ProductContext';

/**
 * Custom hook to handle loading products based on selected category,
 * as well as extracting unique brands and managing loading/error states.
 * 
 * @param {string} selectedCategory - Current selected category slug
 */
export const useProducts = (selectedCategory = '') => {
  const context = useContext(ProductContext);
  
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }

  const {
    products,
    categories,
    loading,
    categoriesLoading,
    error,
    categoriesError,
    fetchProducts,
    fetchCategories,
  } = context;

  // Automatically fetch products when the category changes
  useEffect(() => {
    fetchProducts(selectedCategory);
  }, [selectedCategory, fetchProducts]);

  // Extract unique brands dynamically from the loaded products
  const uniqueBrands = useMemo(() => {
    if (!products || !Array.isArray(products)) return [];
    
    // Some products might not have a brand, or the brand might be empty
    const rawBrands = products
      .map((product) => product.brand)
      .filter((brand) => brand && typeof brand === 'string' && brand.trim() !== '');

    // Deduplicate while preserving letter casing (first occurrence wins)
    const unique = [];
    const seen = new Set();

    rawBrands.forEach((brand) => {
      const lower = brand.trim().toLowerCase();
      if (!seen.has(lower)) {
        seen.add(lower);
        unique.push(brand.trim());
      }
    });

    // Sort alphabetically
    return unique.sort((a, b) => a.localeCompare(b));
  }, [products]);

  return {
    products,
    categories,
    loading,
    categoriesLoading,
    error,
    categoriesError,
    uniqueBrands,
    refetchProducts: () => fetchProducts(selectedCategory),
    refetchCategories: fetchCategories,
  };
};
