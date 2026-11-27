import '../styles/header.css';

const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'cat', label: 'Shop' },
  { id: 'about', label: 'About' },
  { id: 'cart', label: 'Cart' },
  { id: 'account', label: 'Account' },
];

export default function BottomNav({ page, cartCount, onNav }) {
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {TABS.map(({ id, label }) => (
        <button
          type="button"
          key={id}
          className="nav-tab"
          onClick={() => onNav(id)}
          aria-current={page === id || (id === 'cat' && page === 'product') ? 'page' : undefined}
        >
          {label}{id === 'cart' && cartCount > 0 ? ` (${cartCount})` : ''}
        </button>
      ))}
    </nav>
  );
}
