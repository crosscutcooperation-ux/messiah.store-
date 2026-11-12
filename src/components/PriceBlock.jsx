// ─────────────────────────────────────────────
//  Messiah Store · PriceBlock Component
//  Shows retail + wholesale price side-by-side
//  with contextual hints for unlocking wholesale
// ─────────────────────────────────────────────
import { formatINR, hasWholesaleAccess, discountPercent } from '../utils/helpers';
import '../styles/product.css';

export default function PriceBlock({ product, user, onSubscribe, compact = false }) {
  const ws  = hasWholesaleAccess(user);
  const off = discountPercent(product);

  return (
    <div className="price-block">
      <div className="price-row">
        {/* Retail side */}
        <div className="price-col">
          <span className="price-label">RETAIL</span>
          <span className={ws ? 'price-retail-dim' : 'price-retail'}>
            {formatINR(product.rp)}
          </span>
        </div>

        {/* Wholesale side */}
        <div className="price-col" style={{ alignItems: 'flex-end' }}>
          <span className="price-label price-label-ws">WHOLESALE</span>
          <span className={ws ? 'price-ws-active' : 'price-ws-locked'}>
            {formatINR(product.wp)}
          </span>
        </div>
      </div>

      <div className="price-unit">{product.unit}</div>

      {/* Contextual hint pill */}
      {!user && (
        <div className="price-hint price-hint-lock">
          Wholesale access · Subscribe or register as a GST shop
        </div>
      )}

      {user?.type === 'customer' && !user.subscribed && (
        <button className="price-hint price-hint-subscribe pressable" onClick={onSubscribe}>
          Subscribe for ₹299/mo · Save {off}%
        </button>
      )}

      {user?.type === 'customer' && user.subscribed && (
        <div className="price-hint price-hint-active">
          {off}% wholesale savings applied
        </div>
      )}

      {user?.type === 'retailer' && (
        <div className="price-hint price-hint-retailer">
          {off}% retailer price · Minimum order {product.min} units
        </div>
      )}
    </div>
  );
}
