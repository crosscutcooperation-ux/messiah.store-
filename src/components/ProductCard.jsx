// ─────────────────────────────────────────────
//  Messiah Store · ProductCard Component
// ─────────────────────────────────────────────
import PriceBlock from './PriceBlock';
import { discountPercent } from '../utils/helpers';
import { CATEGORIES } from '../data/categories';
import '../styles/product.css';

export default function ProductCard({ product, user, onAdd, onInfo, onSubscribe }) {
  const cat = CATEGORIES.find((c) => c.id === product.cat);
  const bg  = cat?.bg || '#F5F5F5';
  const off = discountPercent(product);

  return (
    <article className="product-card">
      <button className="product-card-image-button" onClick={onInfo} aria-label={`View details for ${product.name}`}>
        {/* Thumbnail */}
        <div className="product-card-thumb" style={{ background: bg }}>
          <span className="product-card-shelf" aria-hidden="true">{cat?.name || 'Market'}</span>
          <span className="product-card-thumb-name" aria-hidden="true">{product.name}</span>
          <span className="product-card-thumb-origin" aria-hidden="true">{product.origin}</span>
          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(event) => { event.currentTarget.style.display = 'none'; }}
            />
          )}
          <span className="product-card-discount">-{off}%</span>
        </div>
      </button>

      {/* Body */}
      <div className="product-card-body">
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-origin">{product.origin}</div>

        <PriceBlock
          product={product}
          user={user}
          onSubscribe={onSubscribe}
        />
      </div>
      <div className="product-card-action">
        <button className="product-view-btn" onClick={onInfo}>
          Details <span aria-hidden="true">→</span>
        </button>
        <button className="product-add-btn" onClick={() => onAdd(product)}>
          Add to cart
        </button>
      </div>
    </article>
  );
}
