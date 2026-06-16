import React, { useState, useEffect, useContext } from 'react';
import { Search, ShoppingCart, User, Sun, Moon, ShoppingBag } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import { useFilters } from '../hooks/useFilters';

/**
 * Sticky global navigation header with a glassmorphic look.
 * Includes debounced search, dark mode toggling, and visual-only cart/profile links.
 */
export const Header = () => {
  const { isDarkMode, toggleDarkMode } = useContext(ProductContext);
  const { searchQuery, setSearchQuery } = useFilters();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const navigate = useNavigate();
  const location = useLocation();

  // Keep local search input in sync with URL filter changes
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Debounced search logic (300ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      // If we are not on the listing page and user searches, redirect to listing page first
      if (localSearch !== searchQuery) {
        if (location.pathname !== '/') {
          navigate(`/?search=${encodeURIComponent(localSearch)}`);
        } else {
          setSearchQuery(localSearch);
        }
      }
    }, 300);

    return () => clearTimeout(handler);
  }, [localSearch, searchQuery, setSearchQuery, location.pathname, navigate]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/?search=${encodeURIComponent(localSearch)}`);
    } else {
      setSearchQuery(localSearch);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-main glass transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center space-x-2 shrink-0 text-primary-brand focus:outline-none focus:ring-2 focus:ring-primary-brand rounded-lg p-1"
          aria-label="ShopZone Home"
        >
          <div className="p-2 bg-primary-brand/10 rounded-xl text-primary-brand">
            <ShoppingBag size={22} className="stroke-[2.5]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-text-main hidden sm:block">
            Shop<span className="text-primary-brand">Zone</span>
          </span>
        </Link>

        {/* Search Bar */}
        <form 
          onSubmit={handleSearchSubmit} 
          className="relative flex-1 max-w-lg mx-auto"
          role="search"
        >
          <label htmlFor="global-search" className="sr-only">Search products</label>
          <div className="relative">
            <input
              id="global-search"
              type="search"
              placeholder="Search products..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/50 dark:border-slate-800/50 text-sm text-text-main placeholder-slate-400 dark:placeholder-slate-500 focus:bg-bg-card focus:border-primary-brand focus:ring-2 focus:ring-primary-brand/10 transition-all outline-none"
              autocomplete="off"
            />
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
              <Search size={16} />
            </div>
          </div>
        </form>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 text-text-muted hover:text-text-main hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-primary-brand"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? (
              <Sun size={20} className="transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon size={20} className="transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>

          {/* Cart Icon (UI Only) */}
          <button
            className="relative p-2.5 text-text-muted hover:text-text-main hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-primary-brand"
            aria-label="Shopping Cart with 3 items"
          >
            <ShoppingCart size={20} />
            <span 
              className="absolute top-1 right-1 bg-primary-brand text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-bg-card"
              aria-hidden="true"
            >
              3
            </span>
          </button>

          {/* User Icon (UI Only) */}
          <button
            className="p-2.5 text-text-muted hover:text-text-main hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-primary-brand"
            aria-label="User Profile"
          >
            <User size={20} />
          </button>

        </div>
      </div>
    </header>
  );
};
