import { useState, type FormEvent } from 'react'

export function LoginPage({ onNavigateHome }: { onNavigateHome: () => void }) {
  const [feedback, setFeedback] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback('Email sign-in is not connected in this preview.')
  }

  return (
    <>
      <main className="login-main">
        <section className="login-page" aria-labelledby="login-title">
          <div className="login-card">
            <div className="login-card-heading">
              <div className="login-icon">
                <img src="/logo.png" alt="" />
              </div>
              <p className="login-eyebrow">IsmaHub account</p>
              <h1 id="login-title">Welcome back</h1>
              <p className="login-intro">Sign in to your account to continue.</p>
            </div>

            <button
              className="login-google-button"
              type="button"
              onClick={() => setFeedback('Google sign-in is not connected in this preview.')}
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-2 4.6-4.2 6l6.8 5.3c4-3.7 6-9 6-15Z" />
                <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.8-5.3c-1.9 1.3-4.1 2-6.7 2-5.2 0-9.6-3.5-11.2-8.2l-7 5.4C9.2 39.6 16 44 24 44Z" />
                <path fill="#FBBC05" d="M12.8 27.7a12 12 0 0 1 0-7.4l-7-5.4a20 20 0 0 0 0 18.2l7-5.4Z" />
                <path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4 16 4 9.2 8.4 5.8 14.9l7 5.4c1.6-4.7 6-8.2 11.2-8.2Z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="login-divider"><span>or continue with email</span></div>

            <p className="login-preview-notice">
              Preview only: authentication is not connected, and your details will not be sent or stored.
            </p>

            <form className="login-form" onSubmit={handleSubmit}>
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                autoComplete="username"
                placeholder="you@example.com"
                required
              />
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
              />
              <button type="submit">Sign in</button>
            </form>
            {feedback && <p className="login-feedback" role="status">{feedback}</p>}
            <button className="login-back-button" type="button" onClick={onNavigateHome}>
              Back to shopping
            </button>
          </div>
        </section>
      </main>
    </>
  )
}

