export default function AuthLayout({ title, subtitle, children }) {
    return (
        <div className="auth-page">
            {/* Decorative background blobs */}
            <div className="blob blob-1" aria-hidden="true" />
            <div className="blob blob-2" aria-hidden="true" />

            <div className="auth-card">
                {/* Logo */}
                <div className="auth-logo" aria-label="App logo">
                    <div className="auth-logo-icon">A</div>
                    <span className="auth-logo-text">AuthApp</span>
                </div>

                <div className="auth-heading">
                    <h1>{title}</h1>
                    {subtitle && <p>{subtitle}</p>}
                </div>

                {children}
            </div>
        </div>
    )
}
