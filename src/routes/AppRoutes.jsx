import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ProductListing } from '../pages/ProductListing';
import { ProductDetail } from '../pages/ProductDetail';

/**
 * Scroll Restoration Effect:
 * - When moving to the detail page, scrolls immediately to top.
 * - When returning to the listing page (/), restores the previously saved scroll position.
 */
const ScrollRestorationEffect = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== '/') {
      // Scroll to top for other page views
      window.scrollTo(0, 0);
    } else {
      // Retrieve and restore scroll position on listing page
      const savedScroll = sessionStorage.getItem('scrollPosition');
      if (savedScroll) {
        const timer = setTimeout(() => {
          window.scrollTo({
            top: parseInt(savedScroll, 10),
            behavior: 'auto',
          });
        }, 100); // Small timeout to ensure grid has rendered products
        return () => clearTimeout(timer);
      }
    }
  }, [pathname]);

  // Keep track of scroll positions on the listing page
  useEffect(() => {
    const handleScroll = () => {
      if (window.location.pathname === '/') {
        sessionStorage.setItem('scrollPosition', String(window.scrollY));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return null;
};

export const AppRoutes = () => {
  return (
    <>
      <ScrollRestorationEffect />
      <Routes>
        <Route path="/" element={<ProductListing />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};
