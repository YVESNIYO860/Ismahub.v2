import { useState } from 'react'
import { ShoppingBagIcon } from '../components/icons'
import { formatRwf } from '../lib/formatRwf'
import type { FeaturedProduct } from '../types/product'

export function ProductDetailPage({
  product,
  quantityInCart,
  onAddToCart,
  onChangeCartQuantity,
  onShare,
  onNavigateHome,
}: {
  product: FeaturedProduct
  quantityInCart: number
  onAddToCart: (product: FeaturedProduct) => void
  onChangeCartQuantity: (product: FeaturedProduct, quantity: number) => void
  onShare: (product: FeaturedProduct) => void
  onNavigateHome: () => void
}) {
  const images = [{ src: product.image, alt: product.imageAlt }, ...(product.images ?? [])]
  const [imageIndex, setImageIndex] = useState(0)
  const [imageFailed, setImageFailed] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)
  const outOfStock = product.stockQuantity !== undefined && product.stockQuantity <= 0
  const discount =
    product.originalPrice !== undefined && product.originalPrice > product.price
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : null

  return (
    <section className="product-detail-page" aria-labelledby="product-detail-title">
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={onNavigateHome}>Home</button>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-detail-layout">
        <div className="product-detail-gallery">
          <div className="product-detail-image">
            {imageFailed ? (
              <div className="product-image-placeholder" role="img" aria-label={`${product.name} image unavailable`}>
                <i className="fi fi-rr-picture" aria-hidden="true" />
                <span>Image unavailable</span>
              </div>
            ) : (
              <>
                {imageLoading && <span className="product-image-loading" aria-hidden="true" />}
                <img
                  src={images[imageIndex].src}
                  alt={images[imageIndex].alt}
                  className={imageLoading ? 'is-loading' : ''}
                  onLoad={() => setImageLoading(false)}
                  onError={() => {
                    setImageLoading(false)
                    setImageFailed(true)
                  }}
                  fetchPriority="high"
                />
              </>
            )}
            <span className="product-sample-badge">Sample</span>
          </div>
          {images.length > 1 && (
            <div className="product-detail-thumbnails" aria-label={`Images of ${product.name}`}>
              {images.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  className={index === imageIndex ? 'is-active' : ''}
                  aria-label={`Show image ${index + 1} of ${product.name}`}
                  aria-pressed={index === imageIndex}
                  onClick={() => {
                    if (index === imageIndex) return
                    setImageIndex(index)
                    setImageFailed(false)
                    setImageLoading(true)
                  }}
                >
                  <img src={image.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-copy">
          <p className="product-detail-eyebrow">{product.category}</p>
          <h1 id="product-detail-title">{product.name}</h1>
          {product.brand && <p className="product-detail-brand">{product.brand}</p>}
          {product.rating !== undefined && (
            <p className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
              <span aria-hidden="true">★</span> {product.rating.toFixed(1)}
              {product.reviewCount !== undefined && <span> ({product.reviewCount} reviews)</span>}
            </p>
          )}
          <p className="product-detail-price">
            {formatRwf(product.price)}
            {discount !== null && (
              <>
                <span>{formatRwf(product.originalPrice ?? product.price)}</span>
                <small>{discount}% off</small>
              </>
            )}
          </p>
          <p className={`product-detail-stock${outOfStock ? ' is-unavailable' : ''}`}>
            {product.stockQuantity === undefined
              ? 'Availability not provided'
              : outOfStock
                ? 'Out of stock'
                : product.stockQuantity <= 5
                  ? `Only ${product.stockQuantity} left`
                  : 'In stock'}
          </p>
          {product.description && <p className="product-detail-description">{product.description}</p>}

          <div className="product-detail-actions">
            {quantityInCart > 0 ? (
              <div className="product-quantity-control" role="group" aria-label={`${product.name} quantity in preview cart`}>
                <button
                  type="button"
                  aria-label={`Remove one ${product.name} from cart`}
                  onClick={() => onChangeCartQuantity(product, quantityInCart - 1)}
                >
                  −
                </button>
                <span aria-live="polite">{quantityInCart}</span>
                <button
                  type="button"
                  aria-label={`Add one ${product.name} to cart`}
                  disabled={outOfStock || (product.stockQuantity !== undefined && quantityInCart >= product.stockQuantity)}
                  onClick={() => onAddToCart(product)}
                >
                  +
                </button>
              </div>
            ) : (
              <button
                className="product-add-button product-detail-add"
                type="button"
                disabled={outOfStock}
                onClick={() => onAddToCart(product)}
              >
                <ShoppingBagIcon />
                {outOfStock ? 'Unavailable' : 'Add to Cart'}
              </button>
            )}
            <button
              className="product-details-button product-detail-share"
              type="button"
              onClick={() => onShare(product)}
            >
              <i className="fi fi-rr-share" aria-hidden="true" />
              Share
            </button>
          </div>

          <div className="product-detail-information">
            <h2>Product details</h2>
            <dl>
              <div><dt>Category</dt><dd>{product.category}</dd></div>
              {product.brand && <div><dt>Brand</dt><dd>{product.brand}</dd></div>}
              <div>
                <dt>Availability</dt>
                <dd>{product.stockQuantity === undefined ? 'Not provided' : outOfStock ? 'Out of stock' : 'In stock'}</dd>
              </div>
            </dl>
            <p>Sample listing for preview only. Product specifications, live availability, and checkout are not connected.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

