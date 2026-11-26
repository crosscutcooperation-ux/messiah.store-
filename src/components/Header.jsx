// ─────────────────────────────────────────────
//  Messiah Store · Header Component
// ─────────────────────────────────────────────
import '../styles/header.css';

export default function Header({ user, cartCount, onCart, onLogin, onLogo }) {
  return (
    <header className="app-header">
      {/* Logo */}
      <button className="header-logo pressable" onClick={onLogo} aria-label="Go to Messi Store home">
        <span className="header-logo-name">Messi Store</span>
        <span className="header-logo-sub">WHOLESALE · RETAIL</span>
      </button>

      {/* Search */}
      <div className="header-search" role="search" aria-label="Search products">
        <span className="header-search-icon" aria-hidden="true">⌕</span>
        <span className="header-search-text">Search products…</span>
      </div>

      {/* Cart */}
      <button className="header-cart pressable" onClick={onCart} aria-label={`Open cart${cartCount ? `, ${cartCount} items` : ''}`}>
        <span className="header-cart-label">Bag</span>
        {cartCount > 0 && (
          <span className="header-cart-badge">
            {cartCount > 9 ? '9+' : cartCount}
          </span>
        )}
      </button>

      {/* Auth */}
      {user ? (
        <div className="header-avatar">
          {user.name[0].toUpperCase()}
        </div>
      ) : (
        <button className="header-signin" onClick={onLogin}>
          Sign In
        </button>
      )}
    </header>
  );
}
