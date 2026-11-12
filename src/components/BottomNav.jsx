// ─────────────────────────────────────────────
//  Messiah Store · Bottom Navigation Component
// ─────────────────────────────────────────────
import '../styles/header.css';

const TABS = [
  { id: 'home', label: 'Home', icon: '⌂' },
  { id: 'cat', label: 'Shop', icon: '▦' },
  { id: 'about', label: 'About', icon: '◌' },
  { id: 'cart', label: 'Cart', icon: '□' },
  { id: 'account', label: 'Account', icon: '◒' },
];

export default function BottomNav({ page, cartCount, onNav }) {
  return (
    <nav className="bottom-nav">
      {TABS.map((tab) => {
        const active = page === tab.id || (tab.id === 'cat' && page === 'product');
        return (
          <button
            type="button"
            key={tab.id}
            className={`nav-tab ${active ? 'active' : 'inactive'}`}
            onClick={() => onNav(tab.id)}
            aria-current={active ? 'page' : undefined}
          >
            <span className="nav-tab-icon" aria-hidden="true">{tab.icon}</span>
            <span className="nav-tab-label">
              {tab.label}
              {tab.id === 'cart' && cartCount > 0 && (
                <span className="nav-tab-badge">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </span>
            {active && <div className="nav-tab-indicator" />}
          </button>
        );
      })}
    </nav>
  );
}
