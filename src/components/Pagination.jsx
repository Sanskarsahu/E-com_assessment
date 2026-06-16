import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Pagination controls displaying page numbers and prev/next links.
 */
export const Pagination = ({ 
  currentPage = 1, 
  totalItems = 0, 
  itemsPerPage = 8, 
  onPageChange 
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Do not render pagination if there are no items or only 1 page
  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  // Generate page numbers to display (handles truncation for many pages)
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Logic for truncation: e.g. [1, 2, 3, ..., N]
      let start = Math.max(1, currentPage - 2);
      let end = Math.min(totalPages, currentPage + 2);

      if (currentPage <= 3) {
        start = 1;
        end = 4;
      } else if (currentPage >= totalPages - 2) {
        start = totalPages - 3;
        end = totalPages;
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // Add ellipsis and first/last page
      if (start > 1) {
        if (start > 2) pages.unshift('ellipsis-start');
        pages.unshift(1);
      }
      if (end < totalPages) {
        if (end < totalPages - 1) pages.push('ellipsis-end');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <nav 
      className="flex items-center justify-between border-t border-border-main/60 pt-6 px-4 sm:px-0"
      aria-label="Pagination Navigation"
    >
      {/* Mobile Prev Button */}
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-xl border border-border-main bg-bg-card text-text-main shadow-sm hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-50 disabled:pointer-events-none transition-all"
          aria-label="Previous Page"
        >
          Previous
        </button>
        <span className="text-xs text-text-muted self-center font-medium">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-xl border border-border-main bg-bg-card text-text-main shadow-sm hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-50 disabled:pointer-events-none transition-all"
          aria-label="Next Page"
        >
          Next
        </button>
      </div>

      {/* Desktop Pagination */}
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        {/* Results summary text */}
        <div>
          <p className="text-xs text-text-muted">
            Showing <span className="font-semibold text-text-main">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
            <span className="font-semibold text-text-main">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of{' '}
            <span className="font-semibold text-text-main">{totalItems}</span> products
          </p>
        </div>

        {/* Numeric page buttons */}
        <div>
          <ul className="inline-flex items-center -space-x-px rounded-xl border border-border-main bg-bg-card p-1 shadow-sm">
            {/* Prev Button */}
            <li>
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted hover:text-text-main hover:bg-slate-100 dark:hover:bg-slate-900 disabled:opacity-40 disabled:pointer-events-none transition-all"
                aria-label="Go to previous page"
              >
                <ChevronLeft size={16} />
              </button>
            </li>

            {/* Page Numbers */}
            {getPageNumbers().map((page, index) => {
              if (page === 'ellipsis-start' || page === 'ellipsis-end') {
                return (
                  <li key={`ellipsis-${index}`}>
                    <span className="flex h-9 w-9 items-center justify-center text-xs text-text-muted">
                      ...
                    </span>
                  </li>
                );
              }

              const isCurrent = currentPage === page;

              return (
                <li key={page}>
                  <button
                    onClick={() => onPageChange(page)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-all ${
                      isCurrent
                        ? 'bg-primary-brand text-white shadow-sm'
                        : 'text-text-muted hover:text-text-main hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    {page}
                  </button>
                </li>
              );
            })}

            {/* Next Button */}
            <li>
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted hover:text-text-main hover:bg-slate-100 dark:hover:bg-slate-900 disabled:opacity-40 disabled:pointer-events-none transition-all"
                aria-label="Go to next page"
              >
                <ChevronRight size={16} />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
