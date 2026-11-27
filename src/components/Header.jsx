import '../styles/header.css';

export default function Header({ user, cartCount, page, onNav, onCart, onLogin, onLogo }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <button className="header-logo" onClick={onLogo} aria-label="Messi Store home">
          Messi<span> Store</span>
        </button>

        <nav className="header-nav" aria-label="Main navigation">
          <button onClick={() => onNav('cat')} aria-current={['cat', 'product'].includes(page) ? 'page' : undefined}>Shop</button>
          <button onClick={() => onNav('about')} aria-current={page === 'about' ? 'page' : undefined}>About</button>
        </nav>

        <div className="header-actions">
          {user ? (
            <button onClick={() => onNav('account')} aria-current={page === 'account' ? 'page' : undefined}>Account</button>
          ) : (
            <button onClick={onLogin}>Sign in</button>
          )}
          <button className="header-cart" onClick={onCart} aria-current={page === 'cart' ? 'page' : undefined}>
            Cart <span>{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
