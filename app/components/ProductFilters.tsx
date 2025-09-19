'use client';

import { ProductFiltersProps } from "../types/products";

export default function ProductFilters({
  categories,
  selectedCategory,
  sortOrder,
  onCategoryChange,
  onSortChange,
}: ProductFiltersProps) {
return (
    <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        {/* Category Filter */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
          <label htmlFor="category" className="text-sm font-medium text-gray-700 whitespace-nowrap">
            Category:
          </label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="border border-gray-300 text-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.slug.charAt(0).toUpperCase() + category.slug.slice(1).replace('-', ' ')}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Filter */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
          <label htmlFor="sort" className="text-sm font-medium text-gray-700 whitespace-nowrap">
            Sort by Price:
          </label>
          <select
            id="sort"
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
            className="border border-gray-300 text-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Default</option>
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>

        {/* Clear Filters */}
        {(selectedCategory || sortOrder) && (
          <button
            onClick={() => {
              onCategoryChange('');
              onSortChange('');
            }}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
