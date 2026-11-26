// ─────────────────────────────────────────────
//  Messiah Store · Home Page
// ─────────────────────────────────────────────
import ProductCard from '../components/ProductCard';
import { CATEGORIES }          from '../data/categories';
import { PRODUCTS }            from '../data/products';
import { formatINR }           from '../utils/helpers';
import '../styles/pages.css';
import '../styles/product.css';

// One featured product per category
const FEATURED = Object.values(PRODUCTS).map((arr) => arr[0]);
const HERO_PRODUCT = PRODUCTS.dairy[0];

export default function HomePage({ user, onCat, onLogin, onSubscribe, onAdd, onProductInfo }) {
  return (
    <div className="home-page">
      <div className="delivery-strip">
        Dairy <span aria-hidden="true">·</span> Meats <span aria-hidden="true">·</span> Rice <span aria-hidden="true">·</span> Spices
      </div>
      {/* ── Hero ── */}
      <section className="home-hero fade-in-up" aria-labelledby="home-title">
        <div className="home-hero-content">
          <div className="home-hero-eyebrow">Provisions for home and trade</div>
          <div className="home-hero-title">
            <h1 id="home-title">The everyday<br />market, in one place</h1>
          </div>
          <div className="home-hero-sub">
            Shop dairy, meats, rice and spices with retail and wholesale prices side by side.
          </div>
          {!user ? (
            <button className="home-hero-cta" onClick={onLogin}>
              Sign in to shop <span aria-hidden="true">→</span>
            </button>
          ) : (
            <button className="home-hero-cta" onClick={() => onCat(CATEGORIES[0].id)}>
              Explore the market <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
        <div className="home-hero-preview">
          <span className="hero-preview-category">From the dairy shelf</span>
          <strong className="hero-preview-name">{HERO_PRODUCT.name}</strong>
          <span className="hero-preview-origin">{HERO_PRODUCT.origin} · {HERO_PRODUCT.unit}</span>
          <div className="hero-preview-prices">
            <span><small>Retail</small><b>{formatINR(HERO_PRODUCT.rp)}</b></span>
            <span><small>Wholesale</small><b>{formatINR(HERO_PRODUCT.wp)}</b></span>
          </div>
        </div>
      </section>

      <div className="home-metrics">
        {[
          { value: `${CATEGORIES.length}`, label: 'Market categories' },
          { value: '2', label: 'Prices on each item' },
          { value: '₹299', label: 'Monthly subscription' },
        ].map((stat) => (
          <div className="metric-card" key={stat.label}>
            <div className="metric-card-value">{stat.value}</div>
            <div className="metric-card-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* ── Retailer Banner ── */}
      {user?.type === 'retailer' && (
        <div className="retailer-active-banner">
          <div className="rab-title">Retailer Account Active</div>
          <div className="rab-desc">
            Wholesale prices unlocked · GST: {user.gst?.toUpperCase()}
          </div>
        </div>
      )}

      {/* ── Subscribe CTA ── */}
      {user?.type === 'customer' && !user.subscribed && (
        <button className="sub-cta-banner" onClick={onSubscribe}>
          <div className="scb-title">Unlock Wholesale Prices</div>
          <div className="scb-desc">Save 20–30% on every item with a subscription</div>
          <div className="scb-link">Subscribe from ₹299/mo →</div>
        </button>
      )}

      {/* ── How Pricing Works ── */}
      <div className="pricing-guide">
        <div className="section-header">
          <h2 className="section-title">How pricing works</h2>
        </div>
        {[
          {
            who:  'Everyone',
            desc: 'See both prices below every item. Retail is what you pay by default.',
          },
          {
            who:  'Subscribers (₹299/mo)',
            desc: 'Unlock 20–30% wholesale price on all items. Cancel anytime.',
          },
          {
            who:  'GST Shop Owners',
            desc: 'Register with GSTIN → automatic wholesale access with per-item limits.',
          },
        ].map((row, i) => (
          <div className="pricing-row" key={i}>
            <span className="pricing-row-index">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <div className="pricing-row-who">{row.who}</div>
              <div className="pricing-row-desc">{row.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Categories ── */}
      <div className="section-wrap category-section">
        <div className="section-header">
          <h2 className="section-title">Shop by category</h2>
          <button className="section-link" onClick={() => onCat(CATEGORIES[0].id)}>See all <span aria-hidden="true">→</span></button>
        </div>
      </div>
      <div className="category-scroll">
        {CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat.id}
            className="category-pill pressable"
            style={{ background: cat.bg }}
            onClick={() => onCat(cat.id)}
          >
            <span className="category-pill-kicker">The market</span>
            <span className="category-pill-label">{cat.name}</span>
            <span className="category-pill-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      {/* ── Featured Products ── */}
      <div className="section-wrap product-section-heading">
        <div className="section-header">
          <h2 className="section-title">Featured picks</h2>
        </div>
      </div>
      <div className="product-grid">
        {FEATURED.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            user={user}
            onAdd={onAdd}
            onInfo={() => onProductInfo(p)}
            onSubscribe={onSubscribe}
          />
        ))}
      </div>
    </div>
  );
}
