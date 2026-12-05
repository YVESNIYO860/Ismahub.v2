import { useState } from 'react'
import type { FeaturedProduct } from '../types/product'

export function ProductThumbnail({ product }: { product: FeaturedProduct }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="commerce-item-thumbnail">
      {failed ? (
        <span aria-label={`${product.name} image unavailable`}>
          <i className="fi fi-rr-picture" aria-hidden="true" />
        </span>
      ) : (
        <img
          src={product.image}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

