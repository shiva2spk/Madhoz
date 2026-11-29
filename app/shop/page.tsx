'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ProductCard, ProductCardSkeleton } from '@/components/product/product-card'
import {
  products,
  categories,
  searchProducts,
  filterProducts,
  sortProducts,
  getBestSellers,
  getTrendingProducts,
  getNewArrivals,
} from '@/lib/data/products'
import { cn } from '@/lib/utils'

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
  { value: 'discount', label: 'Biggest Discount' },
]

const priceRanges = [
  { min: 0, max: 500, label: 'Under ₹500' },
  { min: 500, max: 1000, label: '₹500 - ₹1,000' },
  { min: 1000, max: 2000, label: '₹1,000 - ₹2,000' },
  { min: 2000, max: 5000, label: '₹2,000 - ₹5,000' },
  { min: 5000, max: Infinity, label: 'Above ₹5,000' },
]

export default function ShopPage() {
  const searchParams = useSearchParams()
  const initialSearch = searchParams.get('search') || ''
  const initialCategory = searchParams.get('category') || ''
  const initialFilter = searchParams.get('filter') || ''

  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedPriceRange, setSelectedPriceRange] = useState<{
    min: number
    max: number
  } | null>(null)
  const [sortBy, setSortBy] = useState<string>('default')
  const [showFilters, setShowFilters] = useState(false)

  // Get all subcategories
  const allSubcategories = useMemo(() => {
    return categories.flatMap((cat) => cat.subcategories)
  }, [])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Apply special filters
    if (initialFilter === 'bestseller') {
      result = getBestSellers()
    } else if (initialFilter === 'trending') {
      result = getTrendingProducts()
    } else if (initialFilter === 'new') {
      result = getNewArrivals()
    }

    // Search
    if (searchQuery) {
      result = searchProducts(searchQuery)
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter(
        (p) => p.category === selectedCategory || p.subcategory === selectedCategory
      )
    }

    // Price filter
    if (selectedPriceRange) {
      result = filterProducts(result, {
        minPrice: selectedPriceRange.min,
        maxPrice:
          selectedPriceRange.max === Infinity ? undefined : selectedPriceRange.max,
      })
    }

    // Sort
    if (sortBy !== 'default') {
      result = sortProducts(
        result,
        sortBy as 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'discount'
      )
    }

    return result
  }, [searchQuery, selectedCategory, selectedPriceRange, sortBy, initialFilter])

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('')
    setSelectedPriceRange(null)
    setSortBy('default')
  }

  const hasActiveFilters =
    searchQuery || selectedCategory || selectedPriceRange || sortBy !== 'default'

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-secondary/50 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-serif text-3xl lg:text-4xl font-bold mb-2">
              {initialFilter === 'bestseller'
                ? 'Best Sellers'
                : initialFilter === 'trending'
                ? 'Trending Products'
                : initialFilter === 'new'
                ? 'New Arrivals'
                : 'Shop All Products'}
            </h1>
            <p className="text-muted-foreground">
              {filteredProducts.length} products found
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28 space-y-6">
              {/* Search */}
              <div>
                <h3 className="font-semibold mb-3">Search</h3>
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-semibold mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={cn(
                      'block w-full text-left text-sm px-3 py-2 rounded-md transition-colors',
                      !selectedCategory
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    )}
                  >
                    All Products
                  </button>
                  {categories.map((category) => (
                    <div key={category.id}>
                      <button
                        onClick={() => setSelectedCategory(category.slug)}
                        className={cn(
                          'block w-full text-left text-sm px-3 py-2 rounded-md transition-colors font-medium',
                          selectedCategory === category.slug
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted'
                        )}
                      >
                        {category.name}
                      </button>
                      <div className="ml-3 mt-1 space-y-1">
                        {category.subcategories.map((sub) => (
                          <button
                            key={sub.slug}
                            onClick={() => setSelectedCategory(sub.slug)}
                            className={cn(
                              'block w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors',
                              selectedCategory === sub.slug
                                ? 'bg-primary/80 text-primary-foreground'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            )}
                          >
                            {sub.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold mb-3">Price Range</h3>
                <div className="space-y-2">
                  {priceRanges.map((range, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        setSelectedPriceRange(
                          selectedPriceRange?.min === range.min ? null : range
                        )
                      }
                      className={cn(
                        'block w-full text-left text-sm px-3 py-2 rounded-md transition-colors',
                        selectedPriceRange?.min === range.min
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      )}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={clearFilters}
                >
                  <X size={16} className="mr-2" />
                  Clear All Filters
                </Button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Bar */}
            <div className="lg:hidden flex items-center gap-3 mb-6">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowFilters(true)}
              >
                <SlidersHorizontal size={16} className="mr-2" />
                Filters
              </Button>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 h-10 px-3 py-2 text-sm rounded-md border bg-background"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Desktop Sort */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                {hasActiveFilters && (
                  <>
                    <span className="text-sm text-muted-foreground">
                      Active filters:
                    </span>
                    {searchQuery && (
                      <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                        Search: {searchQuery}
                        <button onClick={() => setSearchQuery('')}>
                          <X size={12} />
                        </button>
                      </span>
                    )}
                    {selectedCategory && (
                      <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                        {selectedCategory}
                        <button onClick={() => setSelectedCategory('')}>
                          <X size={12} />
                        </button>
                      </span>
                    )}
                    {selectedPriceRange && (
                      <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                        {priceRanges.find(
                          (r) => r.min === selectedPriceRange.min
                        )?.label}
                        <button onClick={() => setSelectedPriceRange(null)}>
                          <X size={12} />
                        </button>
                      </span>
                    )}
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-9 px-3 py-1 text-sm rounded-md border bg-background"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">
                  No products found matching your criteria.
                </p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/20"
            onClick={() => setShowFilters(false)}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="absolute left-0 top-0 h-full w-80 bg-background p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-lg">Filters</h2>
              <button onClick={() => setShowFilters(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Search */}
              <div>
                <h3 className="font-semibold mb-3">Search</h3>
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-semibold mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={cn(
                      'block w-full text-left text-sm px-3 py-2 rounded-md transition-colors',
                      !selectedCategory
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    )}
                  >
                    All Products
                  </button>
                  {allSubcategories.map((sub) => (
                    <button
                      key={sub.slug}
                      onClick={() => setSelectedCategory(sub.slug)}
                      className={cn(
                        'block w-full text-left text-sm px-3 py-2 rounded-md transition-colors',
                        selectedCategory === sub.slug
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      )}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold mb-3">Price Range</h3>
                <div className="space-y-2">
                  {priceRanges.map((range, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        setSelectedPriceRange(
                          selectedPriceRange?.min === range.min ? null : range
                        )
                      }
                      className={cn(
                        'block w-full text-left text-sm px-3 py-2 rounded-md transition-colors',
                        selectedPriceRange?.min === range.min
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      )}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 space-y-3">
                <Button
                  className="w-full"
                  onClick={() => setShowFilters(false)}
                >
                  Apply Filters
                </Button>
                {hasActiveFilters && (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      clearFilters()
                      setShowFilters(false)
                    }}
                  >
                    Clear All
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
