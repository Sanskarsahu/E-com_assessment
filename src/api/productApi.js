import axios from 'axios';

const BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productApi = {
  /**
   * Fetches products. If a category is selected, it uses the category endpoint.
   * Uses limit=0 to retrieve all items for full client-side compound filtering.
   */
  fetchProducts: async (category = '') => {
    const endpoint = category 
      ? `/products/category/${encodeURIComponent(category)}`
      : '/products';
    
    // Using limit=0 retrieves all items in the query from DummyJSON
    const response = await api.get(`${endpoint}?limit=0`);
    return response.data.products;
  },

  /**
   * Fetches all available product categories.
   */
  fetchCategories: async () => {
    const response = await api.get('/products/categories');
    // DummyJSON returns categories as an array of objects or strings depending on version.
    // Modern DummyJSON returns an array of objects: [{ slug: 'smartphones', name: 'Smartphones', url: '...' }]
    // Let's normalize it to always work, supporting both simple strings and category objects.
    const data = response.data;
    if (Array.isArray(data)) {
      return data.map(item => {
        if (typeof item === 'string') {
          return { slug: item, name: item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ') };
        }
        return { slug: item.slug, name: item.name };
      });
    }
    return [];
  },

  /**
   * Fetches a single product by its ID.
   */
  fetchProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
};
