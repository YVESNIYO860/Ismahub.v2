export function TermsPage({ onNavigateHome }: { onNavigateHome: () => void }) {
  return (
    <section className="commerce-page policy-page" aria-labelledby="terms-title">
      <header className="commerce-page-heading">
        <div>
          <p>IsmaHub · Preview policies</p>
          <h1 id="terms-title">Terms of Service</h1>
        </div>
        <button type="button" className="commerce-back-link" onClick={onNavigateHome}>
          Back to store
        </button>
      </header>

      <div className="policy-content">
        <p className="policy-draft-callout">
          Preview draft: these terms describe the current demo storefront and need review before IsmaHub
          accepts real orders or payments.
        </p>

        <div className="policy-sections">
          <section className="policy-section">
            <h2>1. Preview storefront</h2>
            <p>
              IsmaHub is currently a product-browsing preview. Product names, images, descriptions,
              prices, availability, and category links are sample information and may be incomplete,
              inaccurate, or unavailable.
            </p>
          </section>

          <section className="policy-section">
            <h2>2. No orders or payments</h2>
            <p>
              The preview does not accept or confirm orders, process payments, arrange delivery, or
              reserve inventory. Adding an item to the cart is for local demonstration only and does
              not create a purchase or agreement to sell.
            </p>
          </section>

          <section className="policy-section">
            <h2>3. Accounts and sign-in</h2>
            <p>
              Account authentication, including Google sign-in, is not connected. Do not rely on the
              sign-in form to create or access an account, and do not enter credentials you use for
              other services.
            </p>
          </section>

          <section className="policy-section">
            <h2>4. Acceptable use</h2>
            <p>
              Use the preview lawfully and do not attempt to disrupt the site, access systems or data
              without authorization, or misuse product-sharing features.
            </p>
          </section>

          <section className="policy-section">
            <h2>5. Before a public launch</h2>
            <p>
              Before real sales begin, IsmaHub should publish final terms identifying the business
              operator and applicable law, and explaining pricing, taxes, delivery, cancellations,
              returns, warranties, payments, and customer support.
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}
