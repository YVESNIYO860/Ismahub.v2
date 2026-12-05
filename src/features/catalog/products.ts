import type { FeaturedProduct } from '../../types/product'

export const featuredProducts: FeaturedProduct[] = [
  {
    id: 'sample-laptop',
    name: 'Everyday Laptop',
    category: 'Laptops',
    price: 1250000,
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Laptop displayed in a studio setting',
    description: 'A practical laptop for everyday study, work, and browsing.',
  },
  {
    id: 'sample-smartphone',
    name: 'Modern Smartphone',
    category: 'Smartphones',
    price: 680000,
    image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Smartphone against a dark background',
    description: 'A versatile smartphone for staying connected throughout the day.',
  },
  {
    id: 'sample-headphones',
    name: 'Wireless Headphones',
    category: 'Headphones & Audio',
    price: 145000,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Wireless over-ear headphones',
    description: 'Wireless over-ear headphones for music, calls, and everyday listening.',
  },
  {
    id: 'sample-tablet',
    name: 'Portable Tablet',
    category: 'Tablets',
    price: 420000,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Tablet computer photographed on a desk',
    description: 'A portable tablet for reading, browsing, and everyday entertainment.',
  },
]

export const maxProductPrice = Math.max(...featuredProducts.map((product) => product.price))

