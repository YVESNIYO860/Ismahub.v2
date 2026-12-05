export function PrivacyPage({ onNavigateHome }: { onNavigateHome: () => void }) {
  return (
    <section className="commerce-page policy-page" aria-labelledby="privacy-title">
      <header className="commerce-page-heading">
        <div>
          <p>IsmaHub · Preview policies</p>
          <h1 id="privacy-title">Privacy Policy</h1>
        </div>
        <button type="button" className="commerce-back-link" onClick={onNavigateHome}>
          Back to store
        </button>
      </header>

      <div className="policy-content">
        <p className="policy-draft-callout">
          Preview draft: this page describes data handling in the current demo. Review and update it
          before adding accounts, analytics, orders, or payments.
        </p>

        <div className="policy-sections">
          <section className="policy-section">
            <h2>1. Information saved in this browser</h2>
            <p>
              The preview uses your browser&apos;s local storage to remember cart quantities
              (<code>ismahub-cart</code>), saved favorites (<code>ismahub-wishlist</code>), and your
              light or dark theme preference (<code>ismahub-theme</code>). These settings are kept
              on this browser and are not synced to another device.
            </p>
          </section>

          <section className="policy-section">
            <h2>2. Sign-in and checkout information</h2>
            <p>
              Sign-in and Google authentication are not connected. The preview sign-in form does not
              submit or store the email address or password entered. Checkout does not submit orders
              or payment information. Please do not enter real credentials or payment details.
            </p>
          </section>

          <section className="policy-section">
            <h2>3. External content and sharing</h2>
            <p>
              Product and category photos are loaded from Unsplash, and the icon font is loaded from
              Flaticon. Your browser connects to those providers to retrieve these resources. If you
              choose to share a product, the preview may use your device&apos;s share feature or open
              WhatsApp with the product name, price, and link; the selected service handles that
              sharing activity under its own policies.
            </p>
          </section>

          <section className="policy-section">
            <h2>4. Managing local data</h2>
            <p>
              You can remove the saved cart, favorites, and theme preference by clearing this site&apos;s
              local storage or site data in your browser. Doing so also resets those saved preferences
              for this browser.
            </p>
          </section>

          <section className="policy-section">
            <h2>5. Contact and future changes</h2>
            <p>
              This preview does not yet list a privacy contact. Before public launch, add the business
              operator&apos;s contact details and update this policy to cover any services, analytics,
              account data, or transactions that are introduced.
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}
