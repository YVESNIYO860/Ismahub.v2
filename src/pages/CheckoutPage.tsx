import { featuredProducts } from '../features/catalog/products'
import { formatRwf } from '../lib/formatRwf'
import type { FeaturedProduct } from '../types/product'
import { ProductThumbnail } from '../components/ProductThumbnail'

export function CheckoutPage({
  cartItems,
  onChangeQuantity,
  onViewProduct,
  onNavigateCart,
  onNavigateHome,
}: {
  cartItems: Record<string, number>
  onChangeQuantity: (product: FeaturedProduct, quantity: number) => void
  onViewProduct: (product: FeaturedProduct) => void
  onNavigateCart: () => void
  onNavigateHome: () => void
}) {
  const cartProducts = featuredProducts.filter((product) => (cartItems[product.id] ?? 0) > 0)
  const itemCount = cartProducts.reduce((count, product) => count + cartItems[product.id], 0)
  const subtotal = cartProducts.reduce(
    (total, product) => total + product.price * cartItems[product.id],
    0,
  )

  return (
    <section className="commerce-page checkout-page" aria-labelledby="checkout-page-title">
      <header className="commerce-page-heading">
        <div>
          <p>Order review</p>
          <h1 id="checkout-page-title">Checkout</h1>
        </div>
        <button type="button" className="commerce-back-link" onClick={onNavigateCart}>
          Back to cart
        </button>
      </header>

      <p className="commerce-preview-notice">
        Checkout is a preview only. IsmaHub is not connected to order processing or payment.
      </p>

      {cartProducts.length === 0 ? (
        <div className="commerce-empty-state">
          <i className="fi fi-rr-shopping-cart" aria-hidden="true" />
          <h2>There is nothing to check out</h2>
          <p>Your cart is empty.</p>
          <button type="button" className="product-add-button" onClick={onNavigateHome}>
            Browse products
          </button>
        </div>
      ) : (
        <div className="commerce-page-layout">
          <div className="commerce-line-list checkout-line-list">
            <h2>Review your items ({itemCount})</h2>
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
                </div>
                <strong className="commerce-line-total">
                  {formatRwf(product.price * cartItems[product.id])}
                </strong>
              </article>
            ))}
          </div>
          <aside className="commerce-summary" aria-label="Checkout summary">
            <h2>Summary</h2>
            <p><span>Items ({itemCount})</span><strong>{formatRwf(subtotal)}</strong></p>
            <p><span>Delivery</span><span>Not available</span></p>
            <div className="commerce-summary-total">
              <span>Estimated total</span><strong>{formatRwf(subtotal)}</strong>
            </div>
            <button type="button" className="commerce-checkout-button" disabled>
              Place order unavailable
            </button>
            <small>Order placement is disabled until inventory and payment services are connected.</small>
          </aside>
        </div>
      )}
    </section>
  )
}

