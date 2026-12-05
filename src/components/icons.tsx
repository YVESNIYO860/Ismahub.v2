export function SearchIcon() {
  return <i className="fi fi-rr-search" aria-hidden="true" />
}

export function HeartIcon() {
  return <i className="fi fi-rr-heart" aria-hidden="true" />
}

export function ShoppingBagIcon() {
  return <i className="fi fi-rr-shopping-cart" aria-hidden="true" />
}

export function UserIcon() {
  return <i className="fi fi-rr-user" aria-hidden="true" />
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <i
      className={`fi ${open ? 'fi-rr-cross' : 'fi-rr-menu-burger'}`}
      aria-hidden="true"
    />
  )
}

export function ThemeIcon({ dark }: { dark: boolean }) {
  return (
    <i
      className={`fi ${dark ? 'fi-rr-sun' : 'fi-rr-moon'}`}
      aria-hidden="true"
    />
  )
}

