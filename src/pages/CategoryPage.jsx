// ─────────────────────────────────────────────
//  Messiah Store · Category / Shop Page
// ─────────────────────────────────────────────
import ProductCard          from '../components/ProductCard';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { getProductsByCategory }       from '../data/products';
import '../styles/product.css';
import '../styles/header.css';

export default function CategoryPage({ catId, user, onAdd, onBack, onSubscribe, onProductInfo, onCatChange }) {
  const cat   = getCategoryById(catId);
  const prods = getProductsByCategory(catId);

  return (
    <div>
      {/* Back bar */}
      <div className="page-back-bar">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-bar-title">{cat.name}</span>
      </div>

      {/* Category tabs */}
      <div style={{
        display:    'flex',
        gap:        6,
        padding:    '10px 14px',
        overflowX:  'auto',
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border)',
      }}>
        {CATEGORIES.map((c) => (
          <button key={c.id} onClick={() => onCatChange(c.id)} style={{
            padding:       '6px 14px',
            borderRadius:  2,
            border:        `1px solid ${c.id === catId ? 'var(--brand-forest)' : 'var(--border)'}`,
            fontFamily:    'var(--font-ui)',
            fontSize:      11,
            fontWeight:    700,
            cursor:        'pointer',
            whiteSpace:    'nowrap',
            background:    c.id === catId ? 'var(--brand-forest)' : 'var(--bg-muted)',
            color:         c.id === catId ? 'var(--gold)'          : 'var(--text-secondary)',
            transition:    'background 0.15s, color 0.15s',
          }}>
            {c.name}
          </button>
        ))}
      </div>

      {/* Price guide */}
      <div style={{
        margin:        '10px 14px',
        background:    'var(--brand-pale)',
        borderRadius:  2,
        padding:       '9px 13px',
        fontSize:      10,
        color:         'var(--brand-forest)',
        fontFamily:    'var(--font-ui)',
        fontWeight:    600,
      }}>
        Retail price for everyone · Wholesale for subscribers or GST shop owners (20–30% off)
      </div>

      {/* Category desc */}
      <div style={{ padding: '0 14px', marginBottom: 12 }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic' }}>
          {cat.desc}
        </p>
      </div>

      {/* Products */}
      <div className="product-grid">
        {prods.map((p) => (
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
