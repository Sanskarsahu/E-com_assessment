# ShopZone | Modern E-Commerce Application

ShopZone is a premium React e-commerce application powered by the **DummyJSON API**. It features a responsive grid design, dynamic filters, custom skeletons, error handlers, and filter state persistence via URL Search Parameters.

---

## 🚀 Features

### Page 1: Product Listing Page
- **Side Panel Filters (Desktop) & Drawer Overlay (Mobile)**:
  - **Category**: Dynamic checkbox list loaded from the API. Selecting a category triggers a context reload.
  - **Brands**: Dynamically extracted from the loaded product data, displaying checkboxes with an integrated search filter.
  - **Price Range**: Min/Max numeric inputs with positive number and range-crossing (`Min <= Max`) validation.
- **Product Grid**:
  - Premium cards with discount badges, thumbnail images, titles, rating stars, brands, and categories.
  - Micro-animations: card scaling, border glows, and smooth shadow shifts.
- **Pagination**: Limit & skip calculation displaying 8 products per page with numerical buttons and edge-state disabling.
- **Debounced Search**: Text search in the header that queries titles with a 300ms debounce.
- **Sort Actions**: Options to sort products by Price (Low ➔ High, High ➔ Low), customer ratings, and Name (A ➔ Z).

### Page 2: Product Detail Page
- **Responsive Layout**: Splitting image assets and descriptions.
- **Interactive Gallery**: Thumbnail selectors to swap the main active view.
- **Detailed Specifications**: Stock levels (In Stock, Low Stock, Out of Stock alerts), SKU numbers, weight/dimensions, warranty, shipping, and return policy details.
- **Review List**: Renders raw customer reviews and review ratings.
- **State Preservation**: "← Back to Products" button navigates using history to preserve active filter parameters and scroll position.

### Global Enhancements
- **State Persistence**: Syncs search query, category, brands, prices, page, and sorting options with URL search parameters (`/?category=smartphones&brand=apple&page=2`).
- **Dark Mode**: Persisted in `localStorage` and synchronized with CSS variable tokens. Adapts native scrollbars and inputs automatically.
- **Loading & Error Skeletons**: CSS-pulsing skeleton loaders and an interactive Error State card with a retry button.

---

## 🛠️ Tech Stack
- **Framework**: React 19 & Vite 8
- **Routing**: React Router DOM v7
- **Styling**: Tailwind CSS v4 & PostCSS
- **Icons**: Lucide React
- **API Client**: Axios

---

## ⚙️ Setup and Installation

### Prerequisites
Make sure you have Node.js (version 18+) installed.

### Steps
1. **Clone or navigate** to the project directory:
   ```bash
   cd /Users/sanskarsahu/assiment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to the address shown in the terminal (usually `http://localhost:5173`).

4. **Build for production**:
   ```bash
   npm run build
   ```
   This creates a optimized production bundle in the `dist` directory.

---

## 📐 Architecture Decisions

### 1. URL Search Parameters as Source of Truth
Instead of maintaining filters in memory or state variables, the application uses React Router's `useSearchParams` hook in a custom hook `useFilters.js`. This guarantees:
- **Instant Persistence**: Refreshing the browser or bookmarking the page retains the filters.
- **Clean History Navigation**: Clicking the browser's back button or returning from the details page restores the list page *exactly* where it was.

### 2. Client-Side Compound Filters
DummyJSON is a dummy REST API and does not support combining multiple query parameters (e.g., searching, category, price filtering, and brand filtering at the same time).
- **Solution**: We query category-specific endpoints (`/products/category/{category}`) or the general endpoint (`/products`) with `limit=0` to fetch the raw items.
- We then apply our compound filtering logic (search, brands, price range, sorting) client-side in `src/utils/filterProducts.js`. This ensures exact matching and accurate pagination.

### 3. Context API for Product Caching
`src/context/ProductContext.jsx` acts as a data cache. When navigating from the Detail page back to the Listing page, the product and category lists render instantly because they are cached in the context, preventing unnecessary loading spinners.

### 4. Custom Scroll Restoration
We implemented a custom scroll listener in `src/routes/AppRoutes.jsx`. It records the window scroll position whenever the user is scrolling on the listing page `/` and stores it in `sessionStorage`. When the user navigates back to `/` from `/product/:id`, it automatically scrolls back to the exact pixel location.

### 5. Tailwind CSS v4 Configuration
Tailwind v4 is integrated using the modern `@tailwindcss/vite` plugin. CSS variables are defined directly inside `src/index.css` under the `@theme` block. Colors, scrollbars, and focus rings automatically adapt to the `html.dark` class transition.

---

## 🔍 Assumptions
- **API Response Shape**: We assumed DummyJSON categories return an array of objects in modern versions (slug + name) or fallback strings, and normalized the parser in `src/api/productApi.js`.
- **Single Category Select**: The state store layout defines `selectedCategory` as a single string. Therefore, the category list behaves as mutual exclusion (selecting a category clears any other category checkbox). Brand selection is multi-select (`selectedBrands: []`).
- **Page Size**: Sliced pagination lists use a constant page size of `8` items to match common grid layouts.

---

## 🔮 Future Improvements
1. **Infinite Scroll**: Implement a scroll-listener to append products instead of traditional page navigation.
2. **Skeleton Image Transitions**: Preload product thumbnails and fade them in smoothly on load.
3. **Advanced Test Suites**: Integrate Vitest and React Testing Library to unit test filtering helpers and components.
