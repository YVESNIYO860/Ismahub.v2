export type FeaturedProduct = {
  id: string
  name: string
  category: string
  price: number
  image: string
  imageAlt: string
  brand?: string
  images?: { src: string; alt: string }[]
  originalPrice?: number
  stockQuantity?: number
  rating?: number
  reviewCount?: number
  description?: string
  createdAt?: string
  popularity?: number
  isNewArrival?: boolean
  isBestSeller?: boolean
  isFeatured?: boolean
}
