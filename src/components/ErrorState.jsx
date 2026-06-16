import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

/**
 * Reusable error boundary and API fetch failure fallback component.
 */
export const ErrorState = ({ 
  message = 'Failed to load products. Please check your network connection.', 
  onRetry 
}) => {
  return (
    <div 
      className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-red-100 dark:border-red-950/20 max-w-md mx-auto"
      role="alert"
    >
      <div className="p-3 bg-red-50 dark:bg-red-950/30 rounded-2xl text-red-500 mb-4 animate-bounce">
        <AlertCircle size={32} />
      </div>
      
      <h3 className="text-lg font-semibold text-text-main mb-2">
        Something went wrong
      </h3>
      
      <p className="text-sm text-text-muted mb-6">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center space-x-2 bg-primary-brand hover:bg-primary-brand-hover text-white px-5 py-2.5 rounded-xl font-medium shadow-sm hover:shadow transition-all focus:ring-2 focus:ring-primary-brand focus:ring-offset-2 dark:focus:ring-offset-slate-950 active:scale-95 duration-100"
          aria-label="Retry loading data"
        >
          <RefreshCw size={16} className="animate-spin-hover" />
          <span>Retry Loading</span>
        </button>
      )}
    </div>
  );
};
