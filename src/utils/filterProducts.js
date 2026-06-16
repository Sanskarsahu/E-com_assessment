/**
 * Filters and sorts a list of products based on the user's active filter criteria.
 * 
 * @param {Array} products - List of products to filter.
 * @param {Object} criteria - Active filter and sort criteria.
 * @param {string} criteria.selectedCategory - Selected category slug.
 * @param {Array<string>} criteria.selectedBrands - Selected brand names.
 * @param {number|string} criteria.minPrice - Minimum price.
 * @param {number|string} criteria.maxPrice - Maximum price.
 * @param {string} criteria.searchQuery - Search string for product titles.
 * @param {string} criteria.sortBy - Sort method.
 * @returns {Array} - The filtered and sorted list of products.
 */
export const filterProducts = (products, {
  selectedCategory,
  selectedBrands = [],
  minPrice,
  maxPrice,
  searchQuery = '',
  sortBy = '',
}) => {
  if (!Array.isArray(products)) return [];

  let filtered = [...products];

  // 1. Category Filter (as backup, though usually handled at API layer)
  if (selectedCategory) {
    filtered = filtered.filter(
      (product) => product.category && product.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }

  // 2. Search Query Filter (Title match, case-insensitive)
  if (searchQuery && searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (product) => product.title && product.title.toLowerCase().includes(query)
    );
  }

  // 3. Brand Filter (Multi-select)
  if (selectedBrands && selectedBrands.length > 0) {
    const normalizedSelectedBrands = selectedBrands.map((b) => b.toLowerCase());
    filtered = filtered.filter(
      (product) => product.brand && normalizedSelectedBrands.includes(product.brand.toLowerCase())
    );
  }

  // 4. Price Filter (Min and Max)
  const min = minPrice !== '' && minPrice !== undefined ? parseFloat(minPrice) : null;
  const max = maxPrice !== '' && maxPrice !== undefined ? parseFloat(maxPrice) : null;

  if (min !== null && !isNaN(min)) {
    filtered = filtered.filter((product) => product.price >= min);
  }
  if (max !== null && !isNaN(max)) {
    filtered = filtered.filter((product) => product.price <= max);
  }

  // 5. Sorting
  filtered.sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating-desc':
        return b.rating - a.rating;
      case 'name-asc':
        return (a.title || '').localeCompare(b.title || '');
      default:
        return 0; // Maintain original order if no valid sort criteria
    }
  });

  return filtered;
};
