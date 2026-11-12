// ─────────────────────────────────────────────
//  Messiah Store · Home Page
// ─────────────────────────────────────────────
import ProductCard from '../components/ProductCard';
import { CATEGORIES }          from '../data/categories';
import { PRODUCTS }            from '../data/products';
import '../styles/pages.css';
import '../styles/product.css';

// One featured product per category
const FEATURED = Object.values(PRODUCTS).map((arr) => arr[0]);

export default function HomePage({ user, onCat, onLogin, onSubscribe, onAdd, onProductInfo }) {
  return (
    <div className="home-page">
      <div className="delivery-strip">
        <span aria-hidden="true">✦</span> Fresh from trusted farms <span className="delivery-dot">•</span> Same-day dispatch
      </div>
      {/* ── Hero ── */}
      <section className="home-hero fade-in-up" aria-labelledby="home-title">
        <div className="home-hero-art" aria-hidden="true">
          <span className="hero-orb hero-orb-one" />
          <span className="hero-orb hero-orb-two" />
          <span className="hero-leaf">✦</span>
        </div>
        <div className="home-hero-content">
          <div className="home-hero-eyebrow">{user ? `Welcome back, ${user.name.split(' ')[0]}` : 'Farm to doorstep'}</div>
          <div className="home-hero-title">
            <h1 id="home-title">Everyday goods,<br /><em>exceptionally fresh.</em></h1>
          </div>
          <div className="home-hero-sub">
            Quality provisions for homes and growing businesses.
          </div>
          {!user ? (
            <button className="home-hero-cta" onClick={onLogin}>
              Start shopping <span aria-hidden="true">→</span>
            </button>
          ) : (
            <button className="home-hero-cta" onClick={() => onCat(CATEGORIES[0].id)}>
              Explore the market <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </section>

      <div className="home-metrics fade-in-up fade-in-up-1">
        {[
          { value: '2.4k+', label: 'Happy shoppers' },
          { value: 'Same day', label: 'Dispatch' },
          { value: '20–30%', label: 'Wholesale savings' },
        ].map((stat) => (
          <div className="metric-card" key={stat.label}>
            <div className="metric-card-value">{stat.value}</div>
            <div className="metric-card-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* ── Retailer Banner ── */}
      {user?.type === 'retailer' && (
        <div className="retailer-active-banner fade-in-up" style={{ margin: '12px 14px' }}>
          <div className="rab-title">Retailer Account Active</div>
          <div className="rab-desc">
            Wholesale prices unlocked · GST: {user.gst?.toUpperCase()}
          </div>
        </div>
      )}

      {/* ── Subscribe CTA ── */}
      {user?.type === 'customer' && !user.subscribed && (
        <button className="sub-cta-banner fade-in-up" onClick={onSubscribe}>
          <div className="scb-title">Unlock Wholesale Prices</div>
          <div className="scb-desc">Save 20–30% on every item with a subscription</div>
          <div className="scb-link">Subscribe from ₹299/mo →</div>
        </button>
      )}

      {/* ── How Pricing Works ── */}
      <div className="pricing-guide fade-in-up fade-in-up-1">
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
      <div className="category-scroll fade-in-up fade-in-up-2">
        {CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat.id}
            className="category-pill pressable"
            style={{ background: cat.bg }}
            onClick={() => onCat(cat.id)}
          >
            <span className="category-pill-monogram" aria-hidden="true">{cat.name.slice(0, 1)}</span>
            {cat.image && <img className="category-pill-image" src={cat.image} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} />}
            <span className="category-pill-label">{cat.name}</span>
          </button>
        ))}
      </div>

      {/* ── Featured Products ── */}
      <div className="section-wrap product-section-heading">
        <div className="section-header">
          <h2 className="section-title">Featured picks</h2>
        </div>
      </div>
      <div className="product-grid fade-in-up fade-in-up-3">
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
