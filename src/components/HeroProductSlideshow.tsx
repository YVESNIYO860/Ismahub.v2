import { useEffect, useState, type FocusEvent } from 'react'
import type { FeaturedProduct } from '../types/product'

type HeroProductSlideshowProps = {
  products: FeaturedProduct[]
  formatPrice: (price: number) => string
  onViewProduct: (product: FeaturedProduct) => void
}

export function HeroProductSlideshow({
  products,
  formatPrice,
  onViewProduct,
}: HeroProductSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const activeProduct = products[activeIndex]

  useEffect(() => {
    if (products.length < 2 || isPaused || isHovered || isFocused) {
      return
    }

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % products.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [isFocused, isHovered, isPaused, products.length])

  const showProduct = (index: number) => {
    setActiveIndex((index + products.length) % products.length)
  }

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
      setIsFocused(false)
    }
  }

  if (!activeProduct) return null

  return (
    <section
      className="hero-product-showcase"
      aria-label="Featured products"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
    >
      <div className="hero-product-card" key={activeProduct.id}>
        <img
          className="hero-product-image"
          src={activeProduct.image}
          alt=""
          fetchPriority="high"
        />
        <span className="hero-product-shade" aria-hidden="true" />
        <div className="hero-product-topline">
          <span>Product spotlight</span>
          <span>{String(activeIndex + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}</span>
        </div>
        <div className="hero-product-copy">
          <p>{activeProduct.category}</p>
          <h2>{activeProduct.name}</h2>
          <strong>{formatPrice(activeProduct.price)}</strong>
          <button type="button" onClick={() => onViewProduct(activeProduct)}>
            View product <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      {products.length > 1 && (
        <div className="hero-product-controls" role="group" aria-label="Slideshow controls">
          <button
            type="button"
            className="hero-product-arrow"
            aria-label="Previous product"
            onClick={() => showProduct(activeIndex - 1)}
          >
            <i className="fi fi-rr-angle-small-left" aria-hidden="true" />
          </button>
          <div className="hero-product-dots">
            {products.map((product, index) => (
              <button
                type="button"
                key={product.id}
                className={index === activeIndex ? 'is-active' : ''}
                aria-label={`Show ${product.name}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => showProduct(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className="hero-product-arrow"
            aria-label="Next product"
            onClick={() => showProduct(activeIndex + 1)}
          >
            <i className="fi fi-rr-angle-small-right" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="hero-product-arrow hero-product-autoplay-toggle"
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            aria-pressed={isPaused}
            onClick={() => setIsPaused((paused) => !paused)}
          >
            <span aria-hidden="true">{isPaused ? '▶' : 'Ⅱ'}</span>
          </button>
        </div>
      )}
    </section>
  )
}
