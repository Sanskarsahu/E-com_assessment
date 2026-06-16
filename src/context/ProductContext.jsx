import React, { createContext, useState, useEffect, useCallback } from 'react';
import { productApi } from '../api/productApi';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categoriesError, setCategoriesError] = useState(null);

  // Dark mode initialization
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('color-scheme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Fallback to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply dark mode styling to document element
  useEffect(() => {
    const root = window.document.documentElement;
    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('color-scheme', 'dark');
      if (metaColorScheme) metaColorScheme.content = 'dark';
    } else {
      root.classList.remove('dark');
      localStorage.setItem('color-scheme', 'light');
      if (metaColorScheme) metaColorScheme.content = 'light';
    }
  }, [isDarkMode]);

  // Listen to system dark mode changes if not explicitly overridden by user
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      const savedTheme = localStorage.getItem('color-scheme');
      if (!savedTheme) {
        setIsDarkMode(e.matches);
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  // Fetch all categories
  const fetchAllCategories = useCallback(async () => {
    setCategoriesLoading(true);
    setCategoriesError(null);
    try {
      const data = await productApi.fetchCategories();
      setCategories(data);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
      setCategoriesError(err.message || 'Failed to load categories');
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  // Fetch products by category
  const fetchProductsList = useCallback(async (category = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await productApi.fetchProducts(category);
      setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setError(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load of categories
  useEffect(() => {
    fetchAllCategories();
  }, [fetchAllCategories]);

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        loading,
        categoriesLoading,
        error,
        categoriesError,
        isDarkMode,
        toggleDarkMode,
        fetchProducts: fetchProductsList,
        fetchCategories: fetchAllCategories,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
