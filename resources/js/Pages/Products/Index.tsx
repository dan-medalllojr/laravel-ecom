// resources/js/Pages/Products/Index.tsx
import { FormEvent, useState } from 'react'
import { Head, Link, router } from '@inertiajs/react'
import MainLayout from '@/Components/Layout/MainLayout'
import ProductGrid from '@/Components/Product/ProductGrid'
import { Product } from '@/types'

interface PaginationLink {
  url: string | null
  label: string
  active: boolean
}

interface Paginated<T> {
  data: T[]
  links: PaginationLink[]
  from: number | null
  to: number | null
  total: number
  last_page: number
}

interface Filters {
  search?: string
  category?: string
  brand?: string
  sort?: string
}

interface ProductsIndexProps {
  products: Paginated<Product>
  categories: string[]
  brands: string[]
  filters: Filters
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
]

const ProductsIndex = ({ products, categories, brands, filters }: ProductsIndexProps) => {
  const [search, setSearch] = useState(filters.search ?? '')

  // Send only the filters that have a value, and go back to page 1.
  const applyFilters = (next: Filters) => {
    const query = Object.fromEntries(
      Object.entries(next).filter(([, value]) => value && value !== 'newest')
    )
    router.get('/products', query, {
      preserveState: true,
      preserveScroll: true,
      replace: true,
    })
  }

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    applyFilters({ ...filters, search })
  }

  const clearFilters = () => {
    setSearch('')
    router.get('/products')
  }

  const hasFilters = Boolean(
    filters.search || filters.category || filters.brand || (filters.sort && filters.sort !== 'newest')
  )

  // Laravel sends labels like "&laquo; Previous". Show plain words instead.
  const pageLabel = (label: string) =>
    label.replace('&laquo; ', '').replace(' &raquo;', '')

  return (
    <MainLayout>
      <Head title="Products" />

      <section className="bg-gray-900">
        <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            All products
          </h1>
          <p className="mt-2 text-gray-300">
            Browse our full collection and find what you need.
          </p>
        </div>
      </section>

      <section className="px-4 py-10 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <p className="text-xs text-gray-500 mb-2 text-bold">{products.total} products found</p>
        {/* Search and sort */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <form onSubmit={handleSearch} className="flex w-full gap-2 md:max-w-md">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products"
              className="w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-md focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
            />
            <button
              type="submit"
              className="px-5 py-2 font-medium text-white bg-blue-400 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
            >
              Search
            </button>
          </form>

          <div className="flex items-center gap-2">
            <label htmlFor="product-sort" className="text-sm text-gray-600">
              Sort by
            </label>
            <select
              id="product-sort"
              value={filters.sort ?? 'newest'}
              onChange={(e) => applyFilters({ ...filters, sort: e.target.value })}
              className="px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-md focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6">
            <button
              type="button"
              onClick={() => applyFilters({ ...filters, category: undefined })}
              aria-pressed={!filters.category}
              className={`px-4 py-1.5 text-sm font-medium rounded-full border ${
                !filters.category
                  ? 'bg-blue-400 border-blue-400 text-white'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-blue-400 hover:text-blue-500'
              }`}
            >
              All
            </button>
            {categories.map((category) => {
              const active = filters.category === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => applyFilters({ ...filters, category })}
                  aria-pressed={active}
                  className={`px-4 py-1.5 text-sm font-medium rounded-full border ${
                    active
                      ? 'bg-blue-400 border-blue-400 text-white'
                      : 'bg-white border-gray-300 text-gray-700 hover:border-blue-400 hover:text-blue-500'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        )}

        {/* Brands */}
        {brands.length > 0 && (
          <div className="flex items-center gap-2 mt-4">
            <label htmlFor="product-brand" className="text-sm text-gray-600">
              Brand
            </label>
            <select
              id="product-brand"
              value={filters.brand ?? ''}
              onChange={(e) => applyFilters({ ...filters, brand: e.target.value || undefined })}
              className="px-3 py-2 text-gray-900 bg-white border border-gray-300 rounded-md focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
            >
              <option value="">All brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Result count */}
        <p className="mt-8 mb-6 text-sm text-gray-600" aria-live="polite">
          {products.total > 0
            ? `Showing ${products.from}–${products.to} of ${products.total} products`
            : 'No products to show'}
        </p>

        {/* Grid or empty state */}
        {products.data.length > 0 ? (
          <ProductGrid products={products.data} />
        ) : (
          <div className="px-6 py-16 text-center border border-gray-200 border-dashed rounded-lg">
            <h2 className="text-lg font-semibold text-gray-900">No products found</h2>
            <p className="mt-1 text-gray-600">
              Try a different search term or remove a filter.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-5 py-2 mt-6 font-medium text-white bg-blue-400 rounded-md hover:bg-blue-700"
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {/* Pagination */}
        {products.last_page > 1 && (
          <nav aria-label="Pagination" className="flex flex-wrap justify-center gap-1 mt-10">
            {products.links.map((link, index) =>
              link.url ? (
                <Link
                  key={index}
                  href={link.url}
                  preserveScroll
                  aria-current={link.active ? 'page' : undefined}
                  className={`px-3 py-2 text-sm rounded-md border ${
                    link.active
                      ? 'bg-blue-400 border-blue-400 text-white'
                      : 'bg-white border-gray-300 text-gray-700 hover:border-blue-400 hover:text-blue-500'
                  }`}
                >
                  {pageLabel(link.label)}
                </Link>
              ) : (
                <span
                  key={index}
                  className="px-3 py-2 text-sm text-gray-400 border border-gray-200 rounded-md"
                >
                  {pageLabel(link.label)}
                </span>
              )
            )}
          </nav>
        )}
      </section>
    </MainLayout>
  )
}

export default ProductsIndex
