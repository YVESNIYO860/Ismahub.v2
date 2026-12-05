import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import './App.css'
import { HeartIcon, MenuIcon, SearchIcon, ShoppingBagIcon, ThemeIcon, UserIcon } from './components/icons'
import { SiteFooter } from './components/SiteFooter'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { LoginPage } from './pages/LoginPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { TermsPage } from './pages/TermsPage'
import { WishlistPage } from './pages/WishlistPage'
import { HomePage } from './pages/HomePage'
import { featuredProducts, maxProductPrice } from './features/catalog/products'
import { formatRwf } from './lib/formatRwf'
import type { FeaturedProduct } from './types/product'

type AppRoute =
  | { page: 'home' }
  | { page: 'login' }
  | { page: 'cart' }
  | { page: 'wishlist' }
  | { page: 'checkout' }
  | { page: 'terms' }
  | { page: 'privacy' }
  | { page: 'product'; productId: string }

const subcategoryIcons: Record<string, string> = {
  'Business laptops': 'fi fi-rr-briefcase',
  'Gaming laptops': 'fi fi-rr-gamepad',
  'Student laptops': 'fi fi-rr-book-alt',
  Android: 'fi fi-rr-smartphone',
  iPhone: 'fi fi-rr-smartphone',
  Accessories: 'fi fi-rr-apps',
  Chargers: 'fi fi-rr-plug',
  Headphones: 'fi fi-rr-headphones',
  Keyboards: 'fi fi-rr-keyboard',
  Monitors: 'fi fi-rr-screen',
  Printers: 'fi fi-rr-print',
  Storage: 'fi fi-rr-disk',
  'Smart watches': 'fi fi-rr-watch-smart',
  'Fitness trackers': 'fi fi-rr-heart-rate',
  'Connected devices': 'fi fi-rr-wifi',
  "Today's Deals": 'fi fi-rr-tags',
  'New Arrivals': 'fi fi-rr-sparkles',
}

function routeFromLocation(): AppRoute {
  const params = new URLSearchParams(window.location.search)
  if (params.get('page') === 'login') return { page: 'login' }
  if (params.get('page') === 'cart') return { page: 'cart' }
  if (params.get('page') === 'wishlist') return { page: 'wishlist' }
  if (params.get('page') === 'checkout') return { page: 'checkout' }
  if (params.get('page') === 'terms') return { page: 'terms' }
  if (params.get('page') === 'privacy') return { page: 'privacy' }
  const productId = params.get('product')
  return productId ? { page: 'product', productId } : { page: 'home' }
}

function readStoredCart(): Record<string, number> {
  const saved = window.localStorage.getItem('ismahub-cart')
  if (!saved) return {}
  const parsed: unknown = JSON.parse(saved)
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {}

  const cart: Record<string, number> = {}
  for (const product of featuredProducts) {
    const quantity = Object.getOwnPropertyDescriptor(parsed, product.id)?.value
    if (typeof quantity === 'number' && Number.isSafeInteger(quantity) && quantity > 0) {
      cart[product.id] = quantity
    }
  }
  return cart
}

function App() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortOrder, setSortOrder] = useState('featured')
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'in-stock' | 'out-of-stock'>('all')
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    window.localStorage.getItem('ismahub-theme') === 'dark' ? 'dark' : 'light',
  )
  const [cartItems, setCartItems] = useState<Record<string, number>>(readStoredCart)
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = window.localStorage.getItem('ismahub-wishlist')
    if (!saved) return []
    const parsed: unknown = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.every((id) => typeof id === 'string') ? parsed : []
  })
  const [productFeedback, setProductFeedback] = useState('')
  const [route, setRoute] = useState<AppRoute>(routeFromLocation)
  const [isCompactHeader, setIsCompactHeader] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [allCategoriesOpen, setAllCategoriesOpen] = useState(false)
  const [openCategory, setOpenCategory] = useState<string | null>(null)
  const [themeRipple, setThemeRipple] = useState<{
    id: number
    left: number
    top: number
  } | null>(null)
  const themeRippleIdRef = useRef(0)
  const navigationRef = useRef<HTMLElement>(null)
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null)
  const lastInputTypeRef = useRef<'mouse' | 'touch' | 'pen' | 'keyboard' | null>(null)
  const suppressFocusRef = useRef(false)
  const cartCount = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0)
  const categories = [...new Set(featuredProducts.map((product) => product.category))]
  const hasStockData = featuredProducts.some((product) => product.stockQuantity !== undefined)
  const hasNewestData =
    featuredProducts.length > 0 &&
    featuredProducts.every(
      (product) =>
        typeof product.createdAt === 'string' &&
        Number.isFinite(Date.parse(product.createdAt)),
    )
  const hasPopularityData =
    featuredProducts.length > 0 &&
    featuredProducts.every(
      (product) => typeof product.popularity === 'number' && Number.isFinite(product.popularity),
    )
  const selectedMinRangeValue = Math.min(
    maxProductPrice,
    Math.max(0, Number(minPrice) || 0),
  )
  const selectedMaxRangeValue = Math.max(
    selectedMinRangeValue,
    Math.min(maxProductPrice, maxPrice === '' ? maxProductPrice : Number(maxPrice) || 0),
  )
  const priceRangeTrackStyle = {
    '--range-start': `${(selectedMinRangeValue / maxProductPrice) * 100}%`,
    '--range-end': `${(selectedMaxRangeValue / maxProductPrice) * 100}%`,
  } as CSSProperties
  const routeProduct =
    route.page === 'product'
      ? featuredProducts.find((product) => product.id === route.productId)
      : undefined
  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase()
    const filtered = featuredProducts.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        [product.name, product.category, product.brand ?? '', product.description ?? '']
          .some((value) => value.toLocaleLowerCase().includes(normalizedSearch))
      const matchesCategory = !categoryFilter || product.category === categoryFilter
      const matchesMin = minPrice === '' || product.price >= Number(minPrice)
      const matchesMax = maxPrice === '' || product.price <= Number(maxPrice)
      const matchesAvailability =
        availabilityFilter === 'all' ||
        (product.stockQuantity !== undefined &&
          (availabilityFilter === 'in-stock'
            ? product.stockQuantity > 0
            : product.stockQuantity <= 0))
      return matchesSearch && matchesCategory && matchesMin && matchesMax && matchesAvailability
    })

    if (sortOrder === 'price-low') return filtered.sort((a, b) => a.price - b.price)
    if (sortOrder === 'price-high') return filtered.sort((a, b) => b.price - a.price)
    if (sortOrder === 'newest' && hasNewestData) {
      return filtered.sort(
        (a, b) => Date.parse(b.createdAt ?? '') - Date.parse(a.createdAt ?? ''),
      )
    }
    if (sortOrder === 'popular' && hasPopularityData) {
      return filtered.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    }
    return filtered
  }, [availabilityFilter, categoryFilter, hasNewestData, hasPopularityData, maxPrice, minPrice, search, sortOrder])

  const shoppingSections = [
    { name: 'New Arrivals', href: '#new-arrivals' },
    { name: 'Featured Products', href: '#featured' },
    { name: "Today's Deals", href: '#deals' },
    { name: 'All Products', href: '#products' },
    { name: 'Shop by Category', href: '#categories' },
  ]

  const navCategories = [
    {
      name: 'Laptops',
      href: '#laptops',
      icon: 'fi fi-rr-laptop',
      subcategories: ['Business laptops', 'Gaming laptops', 'Student laptops'],
    },
    {
      name: 'Smartphones',
      href: '#smartphones',
      icon: 'fi fi-rr-smartphone',
      subcategories: ['Android', 'iPhone', 'Accessories'],
    },
    {
      name: 'Accessories',
      href: '#accessories',
      icon: 'fi fi-rr-headphones',
      subcategories: ['Chargers', 'Headphones', 'Keyboards'],
    },
    {
      name: 'Electronics',
      href: '#electronics',
      icon: 'fi fi-rr-screen',
      subcategories: ['Monitors', 'Printers', 'Storage'],
    },
    {
      name: 'Smart Devices',
      href: '#smart-devices',
      icon: 'fi fi-rr-watch-smart',
      subcategories: ['Smart watches', 'Fitness trackers', 'Connected devices'],
    },
    {
      name: 'Deals',
      href: '#deals',
      icon: 'fi fi-rr-tags',
      subcategories: ["Today's Deals", 'New Arrivals'],
    },
  ]

  const storeCategories = [
    {
      name: 'Laptops',
      href: '#laptops',
      description: 'Work, study and gaming',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Smartphones',
      href: '#smartphones',
      description: 'Phones for work and everyday life',
      image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Tablets',
      href: '#tablets',
      description: 'Portable screens for work and play',
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Computer Accessories',
      href: '#computer-accessories',
      description: 'Keyboards, storage and essentials',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Headphones & Audio',
      href: '#audio',
      description: 'Headphones and audio essentials',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Monitors & Displays',
      href: '#monitors',
      description: 'Displays for work and entertainment',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Networking',
      href: '#networking',
      description: 'Routers and connectivity',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Smart Devices',
      href: '#smart-devices',
      description: 'Connected technology for everyday life',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Printers & Office Equipment',
      href: '#office-equipment',
      description: 'Printing and workplace essentials',
      image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Other Electronics',
      href: '#electronics',
      description: 'Useful electronics for every day',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=85',
    },
  ]

  const navigateToRoute = (nextRoute: AppRoute) => {
    const url = new URL(window.location.href)
    url.searchParams.delete('page')
    url.searchParams.delete('product')
    if (nextRoute.page === 'product') {
      url.searchParams.set('product', nextRoute.productId)
    } else if (nextRoute.page !== 'home') {
      url.searchParams.set('page', nextRoute.page)
    }
    url.hash = ''
    window.history.pushState({}, '', url)
    setRoute(nextRoute)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  const handleAddToCart = (product: FeaturedProduct) => {
    if (product.stockQuantity !== undefined && product.stockQuantity <= 0) return
    const quantity = cartItems[product.id] ?? 0
    if (product.stockQuantity !== undefined && quantity >= product.stockQuantity) {
      setProductFeedback(`Only ${product.stockQuantity} ${product.name} available.`)
      return
    }
    setCartItems((current) => ({
      ...current,
      [product.id]: (current[product.id] ?? 0) + 1,
    }))
    setProductFeedback(`${product.name} added to your preview cart.`)
  }

  const handleChangeCartQuantity = (product: FeaturedProduct, quantity: number) => {
    setCartItems((current) => {
      const next = { ...current }
      const boundedQuantity =
        product.stockQuantity === undefined
          ? Math.max(0, quantity)
          : Math.min(product.stockQuantity, Math.max(0, quantity))
      if (boundedQuantity === 0) {
        delete next[product.id]
      } else {
        next[product.id] = boundedQuantity
      }
      return next
    })
  }

  const handleToggleWishlist = (product: FeaturedProduct) => {
    const isWishlisted = wishlistIds.includes(product.id)
    setWishlistIds((current) =>
      isWishlisted
        ? current.filter((id) => id !== product.id)
        : [...current, product.id],
    )
    setProductFeedback(
      `${product.name} ${isWishlisted ? 'removed from' : 'added to'} your wishlist.`,
    )
  }

  const handleShareProduct = async (product: FeaturedProduct) => {
    const productUrl = new URL(window.location.href)
    productUrl.searchParams.delete('page')
    productUrl.searchParams.set('product', product.id)
    const url = productUrl.toString()
    const text = `${product.name} — ${formatRwf(product.price)}`

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: product.name, text, url })
        setProductFeedback(`Shared ${product.name}.`)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
        setProductFeedback('Could not share this product. Please try again.')
      }
      return
    }

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setProductFeedback(`Share ${product.name} using WhatsApp.`)
  }

  const resetProductFilters = () => {
    setSearch('')
    setCategoryFilter('')
    setMinPrice('')
    setMaxPrice('')
    setSortOrder('featured')
    setAvailabilityFilter('all')
  }

  const handleMinPriceChange = (value: string) => {
    setMinPrice(value)
    if (value !== '' && maxPrice !== '' && Number(value) > Number(maxPrice)) {
      setMaxPrice(value)
    }
  }

  const handleMaxPriceChange = (value: string) => {
    setMaxPrice(value)
    if (value !== '' && minPrice !== '' && Number(value) < Number(minPrice)) {
      setMinPrice(value)
    }
  }

  useEffect(() => {
    const syncRoute = () => setRoute(routeFromLocation())
    window.addEventListener('popstate', syncRoute)
    return () => window.removeEventListener('popstate', syncRoute)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('ismahub-theme', theme)
  }, [theme])

  useEffect(() => {
    window.localStorage.setItem('ismahub-wishlist', JSON.stringify(wishlistIds))
  }, [wishlistIds])

  useEffect(() => {
    window.localStorage.setItem('ismahub-cart', JSON.stringify(cartItems))
  }, [cartItems])

  useEffect(() => {
    const updateHeaderSize = () => {
      const shouldCompact = window.scrollY > 36
      setIsCompactHeader((current) =>
        current === shouldCompact ? current : shouldCompact,
      )
    }

    window.addEventListener('scroll', updateHeaderSize, { passive: true })
    updateHeaderSize()

    return () => window.removeEventListener('scroll', updateHeaderSize)
  }, [])

  useEffect(() => {
    if (!allCategoriesOpen && openCategory === null && !menuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(event.target)
      ) {
        setAllCategoriesOpen(false)
        setOpenCategory(null)
        setMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAllCategoriesOpen(false)
        setOpenCategory(null)
        setMenuOpen(false)

        if (event.target instanceof Element) {
          const menuRoot = event.target.closest<HTMLElement>('[data-dropdown-root]')
          const trigger = menuRoot?.querySelector<HTMLButtonElement>(
            '[data-dropdown-trigger]',
          )

          if (trigger && document.activeElement !== trigger) {
            suppressFocusRef.current = true
            trigger.focus()
            return
          }
        }

        mobileMenuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [allCategoriesOpen, menuOpen, openCategory])

  if (route.page === 'login') {
    return (
      <div className="site-shell login-shell" data-theme={theme}>
        <LoginPage onNavigateHome={() => navigateToRoute({ page: 'home' })} />
        <SiteFooter
          onNavigateHome={() => navigateToRoute({ page: 'home' })}
          onNavigateCart={() => navigateToRoute({ page: 'cart' })}
          onNavigateWishlist={() => navigateToRoute({ page: 'wishlist' })}
          onNavigateLogin={() => navigateToRoute({ page: 'login' })}
          onNavigateTerms={() => navigateToRoute({ page: 'terms' })}
          onNavigatePrivacy={() => navigateToRoute({ page: 'privacy' })}
        />
      </div>
    )
  }

  return (
    <div className="site-shell" data-theme={theme}>
      <div className="announcement-bar">
        <div className="announcement-inner">
          <p>
            <span className="announcement-dot" />
            Your Hub For Quality Goods
          </p>

          <div className="announcement-links">
            <a href="#contact">Need help?</a>
            <span className="announcement-divider" />
            <a href="#contact">Contact us</a>
          </div>
        </div>
      </div>

      <header
        className={`main-header${isCompactHeader ? ' is-compact' : ''}`}
        ref={navigationRef}
      >
        <div className="header-main">
          <a
            className="brand"
            href="/"
            aria-label="IsmaHub homepage"
            onClick={(event) => {
              event.preventDefault()
              navigateToRoute({ page: 'home' })
            }}
          >
            <img className="brand-logo" src="/logo.png" alt="" />
            <span className="brand-name">
              Isma<span>Hub</span>
            </span>
          </a>

          <form className="header-search" onSubmit={handleSearch}>
            <SearchIcon />
            <input
              type="search"
              placeholder="Search products, brands and categories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
            />
            <button type="submit">Search</button>
          </form>

          <div className="header-actions">
            <a
              href="?page=wishlist"
              className="header-action"
              aria-label={`Wishlist, ${wishlistIds.length} ${wishlistIds.length === 1 ? 'item' : 'items'}`}
              onClick={(event) => {
                event.preventDefault()
                navigateToRoute({ page: 'wishlist' })
              }}
            >
              <span className="action-icon cart-action">
                <HeartIcon />
                <span className="cart-count">{wishlistIds.length}</span>
              </span>
              <span className="action-label">Wishlist</span>
            </a>

            <a
              href="?page=login"
              className="account-link"
              aria-label="My Account"
              onClick={(event) => {
                event.preventDefault()
                navigateToRoute({ page: 'login' })
              }}
            >
              <span className="account-icon"><UserIcon /></span>
              <span className="account-copy">
                <strong>My Account</strong>
              </span>
            </a>

            <button
              className="theme-toggle header-action"
              type="button"
              aria-label={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              aria-pressed={theme === 'dark'}
              onClick={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect()
                themeRippleIdRef.current += 1
                setThemeRipple({
                  id: themeRippleIdRef.current,
                  left: bounds.left + bounds.width / 2,
                  top: bounds.top + bounds.height / 2,
                })
                setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
              }}
            >
              <span className="action-icon">
                <ThemeIcon dark={theme === 'dark'} />
              </span>
              <span className="action-label">
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </span>
            </button>

            <a
              href="?page=cart"
              className="header-action"
              aria-label={`Preview cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              onClick={(event) => {
                event.preventDefault()
                navigateToRoute({ page: 'cart' })
              }}
            >
              <span className="action-icon cart-action">
                <ShoppingBagIcon />
                <span className="cart-count">{cartCount}</span>
              </span>
              <span className="action-label">Shopping Cart</span>
            </a>
          </div>

          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => {
              setMenuOpen((open) => !open)
              setAllCategoriesOpen(false)
              setOpenCategory(null)
            }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            ref={mobileMenuButtonRef}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        {themeRipple && (
          <div
            key={themeRipple.id}
            className="theme-transition-wave"
            aria-hidden="true"
            style={{
              '--wave-x': `${themeRipple.left}px`,
              '--wave-y': `${themeRipple.top}px`,
            } as CSSProperties}
            onAnimationEnd={() => {
              if (themeRipple.id === themeRippleIdRef.current) {
                setThemeRipple(null)
              }
            }}
          />
        )}

        <div className="mobile-header-search">
          <form className="mobile-search" onSubmit={handleSearch}>
            <SearchIcon />
            <input
              type="search"
              placeholder="Search products, brands and categories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
            />
            <button type="submit">Search</button>
          </form>
        </div>

        <div className="navigation-row">
          <nav className="category-navigation" aria-label="Product categories">
            <div
              className={`all-categories-wrapper${allCategoriesOpen ? ' is-open' : ''}`}
              data-dropdown-root
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') {
                  setOpenCategory(null)
                  setAllCategoriesOpen(true)
                }
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') {
                  setAllCategoriesOpen(false)
                }
              }}
              onBlur={(event) => {
                if (
                  !(event.relatedTarget instanceof Node) ||
                  !event.currentTarget.contains(event.relatedTarget)
                ) {
                  setAllCategoriesOpen(false)
                }
              }}
            >
              <button
                className="all-categories"
                type="button"
                aria-expanded={allCategoriesOpen}
                aria-controls="all-categories-menu"
                data-dropdown-trigger
                onPointerDown={(event) => {
                  if (event.pointerType === 'mouse' || event.pointerType === 'touch' || event.pointerType === 'pen') {
                    lastInputTypeRef.current = event.pointerType
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    lastInputTypeRef.current = 'keyboard'
                  }
                }}
                onFocus={() => {
                  if (suppressFocusRef.current) {
                    suppressFocusRef.current = false
                  } else if (
                    lastInputTypeRef.current !== 'touch' &&
                    lastInputTypeRef.current !== 'pen'
                  ) {
                    setAllCategoriesOpen(true)
                    setOpenCategory(null)
                  }
                }}
                onClick={() => {
                  const inputType = lastInputTypeRef.current
                  lastInputTypeRef.current = null
                  setOpenCategory(null)
                  if (inputType === 'mouse') {
                    setAllCategoriesOpen(true)
                  } else {
                    setAllCategoriesOpen((open) => !open)
                  }
                }}
              >
                <i className="fi fi-rr-apps" aria-hidden="true" />
                All Categories
                <i className="fi fi-rr-angle-small-down nav-chevron" aria-hidden="true" />
              </button>

              <div
                className="categories-dropdown all-categories-dropdown"
                id="all-categories-menu"
              >
                {shoppingSections.map((section) => (
                  <a
                    href={section.href}
                    key={section.name}
                    onClick={() => {
                      setAllCategoriesOpen(false)
                      setOpenCategory(null)
                    }}
                  >
                    {section.name}
                    <span>→</span>
                  </a>
                ))}
              </div>
            </div>

            {navCategories.map((category) => {
              const isOpen = openCategory === category.name
              const menuId = `category-menu-${category.name.toLowerCase().replace(/\s+/g, '-')}`

              return (
                <div
                  className={`category-hover-wrapper${isOpen ? ' is-open' : ''}`}
                  key={category.name}
                  data-dropdown-root
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') {
                      setAllCategoriesOpen(false)
                      setOpenCategory(category.name)
                    }
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === 'mouse') {
                      setOpenCategory((current) =>
                        current === category.name ? null : current,
                      )
                    }
                  }}
                  onBlur={(event) => {
                    if (
                      !(event.relatedTarget instanceof Node) ||
                      !event.currentTarget.contains(event.relatedTarget)
                    ) {
                      setOpenCategory((current) =>
                        current === category.name ? null : current,
                      )
                    }
                  }}
                >
                  <button
                    className="category-nav-item"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    data-dropdown-trigger
                    onPointerDown={(event) => {
                      if (event.pointerType === 'mouse' || event.pointerType === 'touch' || event.pointerType === 'pen') {
                        lastInputTypeRef.current = event.pointerType
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        lastInputTypeRef.current = 'keyboard'
                      }
                    }}
                    onFocus={() => {
                      if (suppressFocusRef.current) {
                        suppressFocusRef.current = false
                      } else if (
                        lastInputTypeRef.current !== 'touch' &&
                        lastInputTypeRef.current !== 'pen'
                      ) {
                        setAllCategoriesOpen(false)
                        setOpenCategory(category.name)
                      }
                    }}
                    onClick={() => {
                      const inputType = lastInputTypeRef.current
                      lastInputTypeRef.current = null
                      if (inputType === 'mouse') {
                        setAllCategoriesOpen(false)
                        setOpenCategory(category.name)
                      } else {
                        setAllCategoriesOpen(false)
                        setOpenCategory((current) =>
                          current === category.name ? null : category.name,
                        )
                      }
                    }}
                  >
                    <i className={category.icon} aria-hidden="true" />
                    {category.name}
                    <i className="fi fi-rr-angle-small-down nav-chevron" aria-hidden="true" />
                  </button>

                  <div className="category-submenu" id={menuId}>
                    <div className="category-submenu-heading">
                      <i className={category.icon} aria-hidden="true" />
                      <span>Explore {category.name}</span>
                    </div>
                    <a
                      href={category.href}
                      className="submenu-all-link"
                      onClick={() => setOpenCategory(null)}
                    >
                      View all {category.name}
                      <span>→</span>
                    </a>
                    {category.subcategories.map((subcategory) => {
                      const section = shoppingSections.find(
                        (item) => item.name === subcategory,
                      )

                      return (
                        <a
                          href={section?.href ?? category.href}
                          key={subcategory}
                          onClick={() => setOpenCategory(null)}
                        >
                          <i
                            className={subcategoryIcons[subcategory] ?? category.icon}
                            aria-hidden="true"
                          />
                          {subcategory}
                          <span>→</span>
                        </a>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </nav>
        </div>

        <div
          className={`mobile-navigation ${menuOpen ? 'mobile-navigation-open' : ''}`}
          id="mobile-navigation"
        >
          <div className="mobile-all-categories" data-dropdown-root>
            <button
              type="button"
              data-dropdown-trigger
              aria-expanded={allCategoriesOpen}
              aria-controls="mobile-all-categories-menu"
              onFocus={() => {
                if (suppressFocusRef.current) suppressFocusRef.current = false
              }}
              onClick={() => {
                setOpenCategory(null)
                setAllCategoriesOpen((open) => !open)
              }}
            >
              <i className="fi fi-rr-apps" aria-hidden="true" />
              All Categories
              <i className="fi fi-rr-angle-small-down nav-chevron" aria-hidden="true" />
            </button>
            {allCategoriesOpen && (
              <div id="mobile-all-categories-menu">
                {shoppingSections.map((section) => (
                  <a
                    href={section.href}
                    key={section.name}
                    onClick={() => {
                      setAllCategoriesOpen(false)
                      setMenuOpen(false)
                    }}
                  >
                    {section.name}
                    <span>→</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {navCategories.map((item) => (
            <a
              href={item.href}
              key={item.name}
              onClick={() => {
                setAllCategoriesOpen(false)
                setMenuOpen(false)
              }}
            >
              <i className={item.icon} aria-hidden="true" />
              {item.name} <span>→</span>
            </a>
          ))}

          <a
            href="?page=login"
            onClick={() => {
              setAllCategoriesOpen(false)
              setMenuOpen(false)
              navigateToRoute({ page: 'login' })
            }}
          >
            <UserIcon />
            My Account <span>→</span>
          </a>
          <a
            href="#contact"
            onClick={() => {
              setAllCategoriesOpen(false)
              setMenuOpen(false)
            }}
          >
            Contact support <span>→</span>
          </a>
        </div>
      </header>

      {productFeedback && (
        <p className="product-feedback-global" role="status">
          {productFeedback}
        </p>
      )}

      <main id="home">
        {route.page === 'home' ? (
          <HomePage
            storeCategories={storeCategories}
            resetProductFilters={resetProductFilters}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            categories={categories}
            featuredProducts={featuredProducts}
            hasStockData={hasStockData}
            availabilityFilter={availabilityFilter}
            setAvailabilityFilter={setAvailabilityFilter}
            selectedMinRangeValue={selectedMinRangeValue}
            selectedMaxRangeValue={selectedMaxRangeValue}
            priceRangeTrackStyle={priceRangeTrackStyle}
            maxProductPrice={maxProductPrice}
            minPrice={minPrice}
            maxPrice={maxPrice}
            setMinPrice={setMinPrice}
            setMaxPrice={setMaxPrice}
            handleMinPriceChange={handleMinPriceChange}
            handleMaxPriceChange={handleMaxPriceChange}
            formatRwf={formatRwf}
            visibleProducts={visibleProducts}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            hasNewestData={hasNewestData}
            hasPopularityData={hasPopularityData}
            wishlistIds={wishlistIds}
            cartItems={cartItems}
            handleToggleWishlist={handleToggleWishlist}
            handleAddToCart={handleAddToCart}
            handleChangeCartQuantity={handleChangeCartQuantity}
            handleShareProduct={handleShareProduct}
            onViewProduct={(product) =>
              navigateToRoute({ page: 'product', productId: product.id })
            }
          />
        ) : route.page === 'cart' ? (
          <CartPage
            cartItems={cartItems}
            onChangeQuantity={handleChangeCartQuantity}
            onViewProduct={(product) =>
              navigateToRoute({ page: 'product', productId: product.id })
            }
            onNavigateHome={() => navigateToRoute({ page: 'home' })}
            onNavigateWishlist={() => navigateToRoute({ page: 'wishlist' })}
            onNavigateCheckout={() => navigateToRoute({ page: 'checkout' })}
          />
        ) : route.page === 'wishlist' ? (
          <WishlistPage
            products={featuredProducts.filter((product) => wishlistIds.includes(product.id))}
            wishlistIds={wishlistIds}
            cartItems={cartItems}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onChangeCartQuantity={handleChangeCartQuantity}
            onViewProduct={(product) =>
              navigateToRoute({ page: 'product', productId: product.id })
            }
            onShare={handleShareProduct}
            onNavigateHome={() => navigateToRoute({ page: 'home' })}
          />
        ) : route.page === 'checkout' ? (
          <CheckoutPage
            cartItems={cartItems}
            onChangeQuantity={handleChangeCartQuantity}
            onViewProduct={(product) =>
              navigateToRoute({ page: 'product', productId: product.id })
            }
            onNavigateCart={() => navigateToRoute({ page: 'cart' })}
            onNavigateHome={() => navigateToRoute({ page: 'home' })}
          />
        ) : route.page === 'terms' ? (
          <TermsPage onNavigateHome={() => navigateToRoute({ page: 'home' })} />
        ) : route.page === 'privacy' ? (
          <PrivacyPage onNavigateHome={() => navigateToRoute({ page: 'home' })} />
        ) : routeProduct ? (
          <ProductDetailPage
            product={routeProduct}
            quantityInCart={cartItems[routeProduct.id] ?? 0}
            onAddToCart={handleAddToCart}
            onChangeCartQuantity={handleChangeCartQuantity}
            onShare={handleShareProduct}
            onNavigateHome={() => navigateToRoute({ page: 'home' })}
          />
        ) : (
          <section className="product-not-found" aria-labelledby="not-found-title">
            <h1 id="not-found-title">Product not found</h1>
            <p>This product is not available in the current preview catalogue.</p>
            <button type="button" className="product-add-button" onClick={() => navigateToRoute({ page: 'home' })}>
              Back to shopping
            </button>
          </section>
        )}
      </main>
      <SiteFooter
        onNavigateHome={() => navigateToRoute({ page: 'home' })}
        onNavigateCart={() => navigateToRoute({ page: 'cart' })}
        onNavigateWishlist={() => navigateToRoute({ page: 'wishlist' })}
        onNavigateLogin={() => navigateToRoute({ page: 'login' })}
        onNavigateTerms={() => navigateToRoute({ page: 'terms' })}
        onNavigatePrivacy={() => navigateToRoute({ page: 'privacy' })}
      />
    </div>
  )
}

export default App
