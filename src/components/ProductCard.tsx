import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { HeartIcon, ShoppingBagIcon } from './icons'
import { formatRwf } from '../lib/formatRwf'
import type { FeaturedProduct } from '../types/product'

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  quantityInCart,
  onChangeCartQuantity,
  onViewDetails,
  onShare,
}: {
  product: FeaturedProduct
  isWishlisted: boolean
  onToggleWishlist: (product: FeaturedProduct) => void
  onAddToCart: (product: FeaturedProduct) => void
  quantityInCart: number
  onChangeCartQuantity: (product: FeaturedProduct, quantity: number) => void
  onViewDetails: (product: FeaturedProduct) => void
  onShare: (product: FeaturedProduct) => void
}) {
  const images = [{ src: product.image, alt: product.imageAlt }, ...(product.images ?? [])]
  const [imageIndex, setImageIndex] = useState(0)
  const [imageFailed, setImageFailed] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)
  const pointerStartX = useRef<number | null>(null)
  const suppressImageClick = useRef(false)
  const outOfStock = product.stockQuantity !== undefined && product.stockQuantity <= 0
  const discount =
    product.originalPrice !== undefined && product.originalPrice > product.price
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : null

  const moveImage = (direction: -1 | 1) => {
    setImageFailed(false)
    setImageLoading(true)
    setImageIndex((index) => (index + direction + images.length) % images.length)
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    const distance = event.clientX - pointerStartX.current
    pointerStartX.current = null
    if (Math.abs(distance) < 40 || images.length < 2) return
    suppressImageClick.current = true
    moveImage(distance < 0 ? 1 : -1)
  }

  return (
    <article className="product-card">
      <div
        className="product-image-wrap"
        onPointerDown={(event) => {
          if (event.pointerType === 'touch') pointerStartX.current = event.clientX
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null
        }}
      >
        {imageFailed ? (
          <div className="product-image-placeholder" role="img" aria-label={`${product.name} image unavailable`}>
            <i className="fi fi-rr-picture" aria-hidden="true" />
            <span>Image unavailable</span>
          </div>
        ) : (
          <button
            type="button"
            className={`product-image-view${imageLoading ? ' is-loading' : ''}`}
            onClick={() => {
              if (suppressImageClick.current) {
                suppressImageClick.current = false
                return
              }
              onViewDetails(product)
            }}
            aria-label={`View details for ${product.name}`}
          >
            {imageLoading && <span className="product-image-loading" aria-hidden="true" />}
            <img
              src={images[imageIndex].src}
              alt={images[imageIndex].alt}
              className={imageLoading ? 'is-loading' : ''}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setImageLoading(false)
                setImageFailed(true)
              }}
            />
          </button>
        )}
        <span className="product-sample-badge">Sample</span>
        {(outOfStock ||
          (product.stockQuantity !== undefined && product.stockQuantity > 0 && product.stockQuantity <= 5) ||
          product.isNewArrival ||
          product.isBestSeller ||
          product.isFeatured ||
          discount !== null) && (
          <div className="product-dynamic-badges" aria-label="Product highlights">
            {outOfStock && <span className="product-stock-badge">Out of stock</span>}
            {!outOfStock && product.stockQuantity !== undefined && product.stockQuantity > 0 && product.stockQuantity <= 5 && (
              <span className="product-stock-badge">Limited stock</span>
            )}
            {product.isNewArrival && <span className="product-data-badge">New arrival</span>}
            {product.isBestSeller && <span className="product-data-badge">Best seller</span>}
            {product.isFeatured && <span className="product-data-badge">Featured</span>}
            {discount !== null && <span className="product-sale-badge">Sale · {discount}% off</span>}
          </div>
        )}
        {images.length > 1 && (
          <>
            <button
              className="product-image-arrow product-image-previous"
              type="button"
              aria-label={`Previous image of ${product.name}`}
              onClick={() => moveImage(-1)}
            >
              <i className="fi fi-rr-angle-small-left" aria-hidden="true" />
            </button>
            <button
              className="product-image-arrow product-image-next"
              type="button"
              aria-label={`Next image of ${product.name}`}
              onClick={() => moveImage(1)}
            >
              <i className="fi fi-rr-angle-small-right" aria-hidden="true" />
            </button>
            <div className="product-image-indicators" role="group" aria-label={`Images of ${product.name}`}>
              {images.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  className={index === imageIndex ? 'is-active' : ''}
                  aria-label={`Show image ${index + 1} of ${product.name}`}
                  aria-current={index === imageIndex ? 'true' : undefined}
                  onClick={() => {
                    setImageFailed(false)
                    setImageLoading(true)
                    setImageIndex(index)
                  }}
                />
              ))}
            </div>
          </>
        )}
        <button
          className={`product-wishlist${isWishlisted ? ' is-wishlisted' : ''}`}
          type="button"
          aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
          aria-pressed={isWishlisted}
          onClick={() => onToggleWishlist(product)}
        >
          <HeartIcon />
        </button>
        <button
          className="product-share"
          type="button"
          aria-label={`Share ${product.name}`}
          onClick={() => onShare(product)}
        >
          <i className="fi fi-rr-share" aria-hidden="true" />
        </button>
      </div>

      <div className="product-card-content">
        <p className="product-category">{product.category}</p>
        <h3>
          <button
            type="button"
            className="product-name-link"
            onClick={() => onViewDetails(product)}
          >
            {product.name}
          </button>
        </h3>
        {product.brand && <p className="product-brand">{product.brand}</p>}
        {product.description && <p className="product-description">{product.description}</p>}
        <p className="product-price">
          {formatRwf(product.price)}
          {discount !== null && (
            <span className="product-original-price">
              {formatRwf(product.originalPrice ?? product.price)}
            </span>
          )}
        </p>
        {product.rating !== undefined && (
          <p className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
            <span aria-hidden="true">★</span> {product.rating.toFixed(1)}
            {product.reviewCount !== undefined && <span> ({product.reviewCount})</span>}
          </p>
        )}
        {outOfStock && <p className="product-stock-copy">Currently unavailable</p>}
        <div className="product-card-actions">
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
              className="product-add-button"
              type="button"
              onClick={() => onAddToCart(product)}
              disabled={outOfStock}
            >
              <ShoppingBagIcon />
              {outOfStock ? 'Unavailable' : 'Add to Cart'}
            </button>
          )}
          <button
            className="product-details-button"
            type="button"
            onClick={() => onViewDetails(product)}
          >
            Details
          </button>
        </div>
      </div>
    </article>
  )
}

