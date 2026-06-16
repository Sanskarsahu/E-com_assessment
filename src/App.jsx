import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import { Header } from './components/Header';
import { AppRoutes } from './routes/AppRoutes';

/**
 * Main application component.
 * Wraps everything in the routing and context providers.
 */
function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-bg-app text-text-main transition-colors duration-300">
          {/* Sticky Header with Search and Settings */}
          <Header />
          
          {/* Main page content area */}
          <div className="flex-1 flex flex-col">
            <AppRoutes />
          </div>
          
          {/* Simple Global Footer */}
          <footer className="w-full border-t border-border-main/50 py-6 text-center text-xs text-text-muted mt-12 bg-slate-50/50 dark:bg-slate-900/10">
            <div className="max-w-7xl mx-auto px-4">
              <p>&copy; {new Date().getFullYear()} ShopZone. Built with React and Tailwind CSS. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;
