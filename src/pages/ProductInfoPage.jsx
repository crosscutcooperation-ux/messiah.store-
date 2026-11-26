// ─────────────────────────────────────────────
//  Messiah Store · Product Info / Detail Page
// ─────────────────────────────────────────────
import PriceBlock                      from '../components/PriceBlock';
import { getCategoryById } from '../data/categories';
import { formatINR, discountPercent, hasWholesaleAccess, effectivePrice } from '../utils/helpers';
import '../styles/product.css';
import '../styles/header.css';

export default function ProductInfoPage({ product, user, onAdd, onBack, onSubscribe }) {
  if (!product) return null;

  const cat = getCategoryById(product.cat);
  const bg  = cat?.bg || '#F5F5F5';
  const off = discountPercent(product);
  const ws  = hasWholesaleAccess(user);

  return (
    <div>
      {/* Back bar */}
      <div className="page-back-bar">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-bar-title">Product Details</span>
      </div>

      <div className="product-info-hero" style={{ background: bg }}>
        <span className="product-info-placeholder" aria-hidden="true">{product.name}</span>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
          />
        )}
        <span style={{
          position:      'absolute',
          top:           12,
          right:         14,
          background:    'var(--brand-forest)',
          color:         'var(--gold)',
          borderRadius:  'var(--r-sm)',
          fontSize:      10,
          fontWeight:    800,
          fontFamily:    'var(--font-ui)',
          padding:       '4px 10px',
          letterSpacing: '0.3px',
        }}>
          -{off}% WHOLESALE
        </span>
      </div>

      {/* Name + origin + desc */}
      <div className="product-info-section fade-in-up">
        <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700,
                      fontFamily: 'var(--font-ui)', letterSpacing: 1, marginBottom: 4,
                      textTransform: 'uppercase' }}>
          {cat?.name}
        </div>
        <div className="product-info-name">{product.name}</div>
        <div className="product-info-origin">{product.origin}</div>
        <div className="product-info-desc">{product.desc}</div>

        {/* Tags */}
        <div className="product-tags">
          {product.tags?.map((t) => (
            <span key={t} className="product-tag">{t}</span>
          ))}
        </div>
      </div>

      {/* Price table */}
      <div className="product-info-section fade-in-up fade-in-up-1">
        <div className="product-info-section-title">Pricing</div>
        <table className="price-table">
          <tbody>
            <tr>
              <td className="pt-label">Retail Price</td>
              <td className={`pt-value ${ws ? '' : 'pt-ws'}`}>{formatINR(product.rp)}</td>
            </tr>
            <tr>
              <td className="pt-label">Wholesale Price</td>
              <td className={`pt-value ${ws ? 'pt-ws' : ''}`}>{formatINR(product.wp)}</td>
            </tr>
            <tr>
              <td className="pt-label">You Save</td>
              <td className="pt-value" style={{ color: 'var(--success)', fontWeight: 700 }}>
                {formatINR(product.rp - product.wp)} ({off}% off)
              </td>
            </tr>
            <tr>
              <td className="pt-label">Unit</td>
              <td className="pt-value" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
                {product.unit}
              </td>
            </tr>
            {user?.type === 'retailer' && (
              <tr>
                <td className="pt-label">Max Order (Retailer)</td>
                <td className="pt-value" style={{ color: 'var(--info)' }}>
                  {product.max} units
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Price block (contextual hints) */}
      <div className="product-info-section fade-in-up fade-in-up-2">
        <div className="product-info-section-title">Your Price</div>
        <PriceBlock product={product} user={user} onSubscribe={onSubscribe} />
      </div>

      {/* How to unlock wholesale */}
      {!ws && (
        <div className="product-info-section fade-in-up fade-in-up-3">
          <div className="product-info-section-title">Unlock Wholesale Pricing</div>
          {[
            { title: 'Subscribe', desc: 'From ₹299/month — unlocks wholesale on everything instantly.' },
            { title: 'Register as GST Shop Owner', desc: 'Enter your GSTIN at registration — no subscription needed.' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start',
                                  padding: '10px 0', borderBottom: i === 0 ? '1px solid var(--border)' : 'none' }}>
              <span className="unlock-step-number">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-ui)', marginBottom: 3 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add to cart button */}
      <div style={{ padding: '4px 14px 28px' }}>
        <button
          className="btn btn-primary btn-full btn-lg"
          onClick={() => onAdd(product)}
          style={{ borderRadius: 'var(--r-lg)', fontSize: 15 }}
        >
          Add to Cart — {formatINR(effectivePrice(product, user))}
        </button>
      </div>
    </div>
  );
}
