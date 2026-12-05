import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ProductCard } from '../components/ProductCard'
import { HeroProductSlideshow } from '../components/HeroProductSlideshow'
import type { FeaturedProduct } from '../types/product'

type HomePageProps = {
  storeCategories: { name: string; href: string; description: string; image: string }[]
  resetProductFilters: () => void
  categoryFilter: string
  setCategoryFilter: (value: string) => void
  categories: string[]
  featuredProducts: FeaturedProduct[]
  hasStockData: boolean
  availabilityFilter: 'all' | 'in-stock' | 'out-of-stock'
  setAvailabilityFilter: (value: 'all' | 'in-stock' | 'out-of-stock') => void
  selectedMinRangeValue: number
  selectedMaxRangeValue: number
  priceRangeTrackStyle: CSSProperties
  maxProductPrice: number
  minPrice: string
  maxPrice: string
  setMinPrice: (value: string) => void
  setMaxPrice: (value: string) => void
  handleMinPriceChange: (value: string) => void
  handleMaxPriceChange: (value: string) => void
  formatRwf: (price: number) => string
  visibleProducts: FeaturedProduct[]
  sortOrder: string
  setSortOrder: (value: string) => void
  hasNewestData: boolean
  hasPopularityData: boolean
  wishlistIds: string[]
  cartItems: Record<string, number>
  handleToggleWishlist: (product: FeaturedProduct) => void
  handleAddToCart: (product: FeaturedProduct) => void
  handleChangeCartQuantity: (product: FeaturedProduct, quantity: number) => void
  handleShareProduct: (product: FeaturedProduct) => void
  onViewProduct: (product: FeaturedProduct) => void
}

export function HomePage({
  storeCategories,
  resetProductFilters,
  categoryFilter,
  setCategoryFilter,
  categories,
  featuredProducts,
  hasStockData,
  availabilityFilter,
  setAvailabilityFilter,
  selectedMinRangeValue,
  selectedMaxRangeValue,
  priceRangeTrackStyle,
  maxProductPrice,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  handleMinPriceChange,
  handleMaxPriceChange,
  formatRwf,
  visibleProducts,
  sortOrder,
  setSortOrder,
  hasNewestData,
  hasPopularityData,
  wishlistIds,
  cartItems,
  handleToggleWishlist,
  handleAddToCart,
  handleChangeCartQuantity,
  handleShareProduct,
  onViewProduct,
}: HomePageProps) {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const activeFilterCount =
    Number(categoryFilter !== '') +
    Number(minPrice !== '') +
    Number(maxPrice !== '') +
    Number(availabilityFilter !== 'all')

  return (
<>
        <section className="home-hero" aria-labelledby="home-hero-title">
          <div className="home-hero-inner">
            <HeroProductSlideshow
              products={featuredProducts}
              formatPrice={formatRwf}
              onViewProduct={onViewProduct}
            />
          </div>
          <h1 className="visually-hidden" id="home-hero-title">
            Featured products at IsmaHub
          </h1>
        </section>

        <section className="categories-section" id="categories">
          <div className="categories-heading">
            <h2>Shop by Category</h2>
            <p>Explore technology and find the products you need.</p>
          </div>

          <div className="category-grid">
            {storeCategories.map((category) => (
              <a
                href={category.href}
                className="category-card"
                key={category.name}
              >
                <img
                  className="category-card-image"
                  src={category.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <div className="category-details">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
                <span className="category-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section
          className="featured-products-section"
          id="featured"
          aria-labelledby="featured-products-title"
        >
          <div className="featured-products-heading">
            <h2 id="featured-products-title">Featured Products</h2>
            <p>Explore selected technology and essentials.</p>
          </div>

          <p className="product-sample-notice">
            These sample listings and prices are for preview only. Cart and favorites
            are saved on this browser; live inventory, orders, and payment are not connected.
          </p>

          <div className={`product-discovery-layout${filtersOpen ? ' filters-open' : ''}`}>
            <aside
              className="product-filter-sidebar"
              id="product-filters"
              aria-label="Product filters"
              hidden={!filtersOpen}
            >
              <div className="product-filter-heading">
                <h3>Filters</h3>
                <button type="button" onClick={resetProductFilters}>Clear all</button>
              </div>

              <fieldset className="product-filter-group">
                <legend>Category</legend>
                <label className="product-category-option">
                  <input
                    type="radio"
                    name="product-category"
                    value=""
                    checked={categoryFilter === ''}
                    onChange={() => setCategoryFilter('')}
                  />
                  <span>All categories</span>
                  <small>{featuredProducts.length}</small>
                </label>
                {categories.map((category) => (
                  <label className="product-category-option" key={category}>
                    <input
                      type="radio"
                      name="product-category"
                      value={category}
                      checked={categoryFilter === category}
                      onChange={() => setCategoryFilter(category)}
                    />
                    <span>{category}</span>
                    <small>
                      {featuredProducts.filter((product) => product.category === category).length}
                    </small>
                  </label>
                ))}
              </fieldset>

              {hasStockData && (
                <fieldset className="product-filter-group">
                  <legend>Availability</legend>
                  <label className="product-category-option">
                    <input
                      type="radio"
                      name="product-availability"
                      checked={availabilityFilter === 'all'}
                      onChange={() => setAvailabilityFilter('all')}
                    />
                    <span>All availability</span>
                  </label>
                  <label className="product-category-option">
                    <input
                      type="radio"
                      name="product-availability"
                      checked={availabilityFilter === 'in-stock'}
                      onChange={() => setAvailabilityFilter('in-stock')}
                    />
                    <span>In stock</span>
                  </label>
                  <label className="product-category-option">
                    <input
                      type="radio"
                      name="product-availability"
                      checked={availabilityFilter === 'out-of-stock'}
                      onChange={() => setAvailabilityFilter('out-of-stock')}
                    />
                    <span>Out of stock</span>
                  </label>
                </fieldset>
              )}

              <fieldset className="product-filter-group product-price-filter">
                <legend>Price range</legend>
                <div className="price-range-labels" aria-live="polite">
                  <output>{formatRwf(selectedMinRangeValue)}</output>
                  <span>to</span>
                  <output>{formatRwf(selectedMaxRangeValue)}</output>
                </div>
                <div className="price-range-control">
                  <div className="price-range-track" style={priceRangeTrackStyle} />
                  <input
                    type="range"
                    min="0"
                    max={maxProductPrice}
                    step="5000"
                    value={selectedMinRangeValue}
                    aria-label="Minimum product price"
                    aria-valuetext={`Minimum price ${formatRwf(selectedMinRangeValue)}`}
                    onChange={(event) => {
                      const value = Number(event.target.value)
                      setMinPrice(String(value))
                      if (value > selectedMaxRangeValue) setMaxPrice(String(value))
                    }}
                  />
                  <input
                    type="range"
                    min="0"
                    max={maxProductPrice}
                    step="5000"
                    value={selectedMaxRangeValue}
                    aria-label="Maximum product price"
                    aria-valuetext={`Maximum price ${formatRwf(selectedMaxRangeValue)}`}
                    onChange={(event) => {
                      const value = Number(event.target.value)
                      setMaxPrice(String(value))
                      if (value < selectedMinRangeValue) setMinPrice(String(value))
                    }}
                  />
                </div>
                <div className="product-price-inputs">
                  <label>
                    <span>Min (RWF)</span>
                    <input
                      type="number"
                      min="0"
                      max={maxProductPrice}
                      inputMode="numeric"
                      value={minPrice}
                      onChange={(event) => handleMinPriceChange(event.target.value)}
                      placeholder="0"
                    />
                  </label>
                  <label>
                    <span>Max (RWF)</span>
                    <input
                      type="number"
                      min="0"
                      max={maxProductPrice}
                      inputMode="numeric"
                      value={maxPrice}
                      onChange={(event) => handleMaxPriceChange(event.target.value)}
                      placeholder="Any"
                    />
                  </label>
                </div>
              </fieldset>
            </aside>

            <div className="product-results">
              <div className="product-toolbar">
                <div className="product-toolbar-leading">
                  <button
                    className="product-filter-toggle"
                    type="button"
                    aria-controls="product-filters"
                    aria-expanded={filtersOpen}
                    onClick={() => setFiltersOpen((open) => !open)}
                  >
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M3 5h14M3 10h14M3 15h14" />
                      <circle cx="7" cy="5" r="1.5" />
                      <circle cx="13" cy="10" r="1.5" />
                      <circle cx="9" cy="15" r="1.5" />
                    </svg>
                    <span>{filtersOpen ? 'Hide filters' : 'Filters'}</span>
                    {activeFilterCount > 0 && (
                      <span className="product-filter-count">{activeFilterCount}</span>
                    )}
                  </button>
                  <p className="product-results-summary" aria-live="polite">
                    {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
                  </p>
                </div>
                <label className="product-sort-label">
                  <span>Sort by</span>
                  <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                    {hasNewestData && <option value="newest">Newest</option>}
                    {hasPopularityData && <option value="popular">Popularity</option>}
                  </select>
                </label>
              </div>
              {visibleProducts.length > 0 ? (
                <div className="featured-product-grid">
                  {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                quantityInCart={cartItems[product.id] ?? 0}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onChangeCartQuantity={handleChangeCartQuantity}
                onViewDetails={onViewProduct}
                onShare={handleShareProduct}
              />
                  ))}
                </div>
              ) : (
                <div className="product-empty-state">
                  <i className="fi fi-rr-search" aria-hidden="true" />
                  <h3>No matching products</h3>
                  <p>Try changing your search or filters.</p>
                  <button type="button" className="product-filter-reset" onClick={resetProductFilters}>
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
          </>
  )
}
