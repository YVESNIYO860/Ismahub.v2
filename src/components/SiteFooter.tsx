type SiteFooterProps = {
  onNavigateHome: () => void
  onNavigateCart: () => void
  onNavigateWishlist: () => void
  onNavigateLogin: () => void
  onNavigateTerms: () => void
  onNavigatePrivacy: () => void
}

export function SiteFooter({
  onNavigateHome,
  onNavigateCart,
  onNavigateWishlist,
  onNavigateLogin,
  onNavigateTerms,
  onNavigatePrivacy,
}: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <section className="site-footer-cta" aria-labelledby="footer-cta-title">
          <div>
            <p className="site-footer-kicker">ISMAHUB · YOUR TECH HUB</p>
            <h2 id="footer-cta-title">Find what fits your everyday.</h2>
            <p>Explore technology and essentials selected for work, study, and home.</p>
          </div>
          <button type="button" className="site-footer-cta-button" onClick={onNavigateHome}>
            Browse products
            <i className="fi fi-rr-arrow-up-right" aria-hidden="true" />
          </button>
        </section>

        <div className="site-footer-grid">
          <div className="site-footer-brand-column">
            <button type="button" className="site-footer-brand" onClick={onNavigateHome}>
              <span className="site-footer-logo">
                <img src="/logo.png" alt="" />
              </span>
              <span className="site-footer-wordmark">IsmaHub</span>
            </button>
            <p>Your hub for quality goods. Discover technology for the things you do every day.</p>
          </div>

          <nav className="site-footer-links" aria-label="Explore the store">
            <h3>Explore</h3>
            <button type="button" onClick={onNavigateHome}>Shop all products</button>
            <button type="button" onClick={onNavigateHome}>Shop by category</button>
            <button type="button" onClick={onNavigateHome}>Featured products</button>
          </nav>

          <nav className="site-footer-links" aria-label="Your account and shopping">
            <h3>Your IsmaHub</h3>
            <button type="button" onClick={onNavigateLogin}>My account</button>
            <button type="button" onClick={onNavigateWishlist}>Saved favorites</button>
            <button type="button" onClick={onNavigateCart}>Shopping cart</button>
          </nav>

          <nav className="site-footer-links" aria-label="Legal information">
            <h3>Legal</h3>
            <button type="button" onClick={onNavigateTerms}>Terms of Service</button>
            <button type="button" onClick={onNavigatePrivacy}>Privacy Policy</button>
          </nav>

          <div className="site-footer-preview">
            <h3>Store preview</h3>
            <p>Product browsing is available. Sign-in, order placement, and payments are not connected yet.</p>
            <span className="site-footer-status">
              <span aria-hidden="true" />
              Preview mode
            </span>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© IsmaHub</p>
          <p>Quality products. Reliable support.</p>
        </div>
      </div>
    </footer>
  )
}
