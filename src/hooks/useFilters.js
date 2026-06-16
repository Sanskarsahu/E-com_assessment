import { useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

/**
 * Custom hook to read and write e-commerce filter states to/from the URL.
 * URL parameters act as the single source of truth.
 */
export const useFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Read filters from search params
  const filters = useMemo(() => {
    const category = searchParams.get('category') || '';
    const brandParam = searchParams.get('brand') || '';
    const selectedBrands = brandParam ? brandParam.split(',').filter(Boolean) : [];
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';
    
    let currentPage = parseInt(searchParams.get('page') || '1', 10);
    if (isNaN(currentPage) || currentPage < 1) {
      currentPage = 1;
    }
    
    const searchQuery = searchParams.get('search') || '';
    const sortBy = searchParams.get('sort') || 'default';

    return {
      selectedCategory: category,
      selectedBrands,
      minPrice,
      maxPrice,
      currentPage,
      searchQuery,
      sortBy,
    };
  }, [searchParams]);

  // Helper function to update search params while preserving unchanged params
  // Automatically resets page to 1 unless updating the page itself.
  const updateParams = useCallback((updates, isPageUpdate = false) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      // Reset page to 1 on any filter change (unless this is a page navigation update)
      if (!isPageUpdate) {
        next.set('page', '1');
      }

      Object.entries(updates).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });

      return next;
    });
  }, [setSearchParams]);

  // Set selected category
  const setCategory = useCallback((category) => {
    updateParams({ category });
  }, [updateParams]);

  // Toggle a brand selection (multi-select)
  const toggleBrand = useCallback((brand) => {
    const currentBrands = [...filters.selectedBrands];
    const index = currentBrands.indexOf(brand);
    
    if (index > -1) {
      currentBrands.splice(index, 1); // remove
    } else {
      currentBrands.push(brand); // add
    }
    
    const brandString = currentBrands.join(',');
    updateParams({ brand: brandString });
  }, [filters.selectedBrands, updateParams]);

  // Set price range
  const setPriceRange = useCallback((min, max) => {
    updateParams({
      minPrice: min,
      maxPrice: max,
    });
  }, [updateParams]);

  // Set pagination page
  const setPage = useCallback((page) => {
    updateParams({ page: String(page) }, true);
  }, [updateParams]);

  // Set text search query
  const setSearchQuery = useCallback((query) => {
    updateParams({ search: query });
  }, [updateParams]);

  // Set sorting key
  const setSortBy = useCallback((sortKey) => {
    updateParams({ sort: sortKey });
  }, [updateParams]);

  // Clear all filters, search queries, sorting and reset page
  const clearAllFilters = useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  return {
    ...filters,
    setCategory,
    toggleBrand,
    setPriceRange,
    setPage,
    setSearchQuery,
    setSortBy,
    clearAllFilters,
  };
};
