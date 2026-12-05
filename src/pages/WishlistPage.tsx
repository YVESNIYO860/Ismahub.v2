import type { FeaturedProduct } from '../types/product'
import { ProductCard } from '../components/ProductCard'

export function WishlistPage({
  products,
  wishlistIds,
  cartItems,
  onToggleWishlist,
  onAddToCart,
  onChangeCartQuantity,
  onViewProduct,
  onShare,
  onNavigateHome,
}: {
  products: FeaturedProduct[]
  wishlistIds: string[]
  cartItems: Record<string, number>
  onToggleWishlist: (product: FeaturedProduct) => void
  onAddToCart: (product: FeaturedProduct) => void
  onChangeCartQuantity: (product: FeaturedProduct, quantity: number) => void
  onViewProduct: (product: FeaturedProduct) => void
  onShare: (product: FeaturedProduct) => void
  onNavigateHome: () => void
}) {
  return (
    <section className="commerce-page wishlist-page" aria-labelledby="wishlist-page-title">
      <header className="commerce-page-heading">
        <div>
          <p>Saved on this browser</p>
          <h1 id="wishlist-page-title">Your favorites <span>({products.length})</span></h1>
        </div>
        <button type="button" className="commerce-back-link" onClick={onNavigateHome}>
          Continue shopping
        </button>
      </header>

      <p className="commerce-preview-notice">
        Your saved products are stored locally in this browser.
      </p>

      {products.length === 0 ? (
        <div className="commerce-empty-state">
          <i className="fi fi-rr-heart" aria-hidden="true" />
          <h2>No saved favorites yet</h2>
          <p>Use the heart on a product card to save it here.</p>
          <button type="button" className="product-add-button" onClick={onNavigateHome}>
            Browse products
          </button>
        </div>
      ) : (
        <div className="featured-product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              quantityInCart={cartItems[product.id] ?? 0}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onChangeCartQuantity={onChangeCartQuantity}
              onViewDetails={onViewProduct}
              onShare={onShare}
            />
          ))}
        </div>
      )}
    </section>
  )
}

