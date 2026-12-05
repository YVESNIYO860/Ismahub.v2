import { featuredProducts } from '../features/catalog/products'
import { formatRwf } from '../lib/formatRwf'
import type { FeaturedProduct } from '../types/product'
import { ProductThumbnail } from '../components/ProductThumbnail'

export function CartPage({
  cartItems,
  onChangeQuantity,
  onViewProduct,
  onNavigateHome,
  onNavigateWishlist,
  onNavigateCheckout,
}: {
  cartItems: Record<string, number>
  onChangeQuantity: (product: FeaturedProduct, quantity: number) => void
  onViewProduct: (product: FeaturedProduct) => void
  onNavigateHome: () => void
  onNavigateWishlist: () => void
  onNavigateCheckout: () => void
}) {
  const cartProducts = featuredProducts.filter((product) => (cartItems[product.id] ?? 0) > 0)
  const itemCount = cartProducts.reduce((count, product) => count + cartItems[product.id], 0)
  const subtotal = cartProducts.reduce(
    (total, product) => total + product.price * cartItems[product.id],
    0,
  )

  return (
    <section className="commerce-page" aria-labelledby="cart-page-title">
      <header className="commerce-page-heading">
        <div>
          <p>IsmaHub shopping bag</p>
          <h1 id="cart-page-title">Your cart <span>({itemCount})</span></h1>
        </div>
        <button type="button" className="commerce-back-link" onClick={onNavigateHome}>
          Continue shopping
        </button>
      </header>

      <p className="commerce-preview-notice">
        This is a local preview cart. Inventory, delivery fees, and payment are not connected.
      </p>

      {cartProducts.length === 0 ? (
        <div className="commerce-empty-state">
          <i className="fi fi-rr-shopping-cart" aria-hidden="true" />
          <h2>Your cart is empty</h2>
          <p>Add products to your cart and they will appear here.</p>
          <button type="button" className="product-add-button" onClick={onNavigateHome}>
            Browse products
          </button>
        </div>
      ) : (
        <div className="commerce-page-layout">
          <div className="commerce-line-list">
            {cartProducts.map((product) => (
              <article className="commerce-line-item" key={product.id}>
                <ProductThumbnail product={product} />
                <div className="commerce-line-details">
                  <p>{product.category}</p>
                  <button
                    type="button"
                    className="commerce-item-name"
                    onClick={() => onViewProduct(product)}
                  >
                    {product.name}
                  </button>
                  <strong>{formatRwf(product.price)}</strong>
                </div>
                <div className="commerce-line-actions">
                  <div className="product-quantity-control" role="group" aria-label={`${product.name} quantity`}>
                    <button
                      type="button"
                      aria-label={`Remove one ${product.name}`}
                      onClick={() => onChangeQuantity(product, cartItems[product.id] - 1)}
                    >
                      −
                    </button>
                    <span aria-live="polite">{cartItems[product.id]}</span>
                    <button
                      type="button"
                      aria-label={`Add one ${product.name}`}
                      disabled={product.stockQuantity !== undefined && cartItems[product.id] >= product.stockQuantity}
                      onClick={() => onChangeQuantity(product, cartItems[product.id] + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="commerce-remove-button"
                    aria-label={`Remove ${product.name} from cart`}
                    onClick={() => onChangeQuantity(product, 0)}
                  >
                    Remove
                  </button>
                  <strong className="commerce-line-total">
                    {formatRwf(product.price * cartItems[product.id])}
                  </strong>
                </div>
              </article>
            ))}
          </div>

          <aside className="commerce-summary" aria-label="Cart summary">
            <h2>Order summary</h2>
            <p><span>Items ({itemCount})</span><strong>{formatRwf(subtotal)}</strong></p>
            <p><span>Delivery</span><span>Calculated when available</span></p>
            <div className="commerce-summary-total">
              <span>Subtotal</span><strong>{formatRwf(subtotal)}</strong>
            </div>
            <button type="button" className="commerce-checkout-button" onClick={onNavigateCheckout}>
              Review checkout
            </button>
            <button type="button" className="commerce-text-link" onClick={onNavigateWishlist}>
              View saved favorites
            </button>
            <small>No order or payment will be submitted from this preview.</small>
          </aside>
        </div>
      )}
    </section>
  )
}

