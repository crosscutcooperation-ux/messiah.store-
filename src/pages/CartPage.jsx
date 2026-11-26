// ─────────────────────────────────────────────
//  Messiah Store · Cart Page
// ─────────────────────────────────────────────
import { formatINR, effectivePrice, hasWholesaleAccess, cartTotal, cartRetailTotal } from '../utils/helpers';
import '../styles/cart.css';

export default function CartPage({ cart, user, onQtyChange, onRemove, onCheckout }) {
  if (!cart.length) {
    return (
      <div className="empty-state">
        <div className="empty-state-monogram">M</div>
        <div className="empty-state-title">Your cart is empty</div>
        <div className="empty-state-desc">Browse the shop and add items to get started.</div>
      </div>
    );
  }

  const total     = cartTotal(cart, user);
  const retailTot = cartRetailTotal(cart);
  const savings   = retailTot - total;
  const ws        = hasWholesaleAccess(user);
  const totalQty  = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div>
      {/* Header */}
      <div className="cart-header">
        <span className="cart-title">My Cart ({totalQty} item{totalQty !== 1 ? 's' : ''})</span>
        {ws && savings > 0 && (
          <span className="cart-savings-badge">Saving {formatINR(savings)}!</span>
        )}
      </div>

      {/* Items */}
      {cart.map((item) => (
        <div key={item.id} className="cart-item fade-in-up">
          <div className="cart-item-image">
            <span>{item.name.slice(0, 1)}</span>
            {item.image && <img src={item.image} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} />}
          </div>

          <div className="cart-item-body">
            <div className="cart-item-name">{item.name}</div>
            <div className="cart-item-unit">{item.unit}</div>

            <div className="cart-item-footer">
              {/* Stepper */}
              <div className="qty-stepper">
                <button
                  className="qty-btn"
                  aria-label={item.qty === 1 ? `Remove ${item.name}` : `Decrease ${item.name} quantity`}
                  onClick={() => item.qty === 1 ? onRemove(item.id) : onQtyChange(item.id, -1)}
                >
                  {item.qty === 1 ? '×' : '−'}
                </button>
                <span className="qty-value">{item.qty}</span>
                <button className="qty-btn" onClick={() => onQtyChange(item.id, 1)}>+</button>
              </div>

              {/* Price */}
              <div className="cart-item-price-block">
                <div className="cart-item-total">
                  {formatINR(effectivePrice(item, user) * item.qty)}
                </div>
                <div className="cart-item-each">
                  {formatINR(effectivePrice(item, user))} each
                </div>
                {ws && (
                  <div className="cart-item-strike">
                    {formatINR(item.rp * item.qty)}
                  </div>
                )}
              </div>
            </div>

            {user?.type === 'retailer' && (
              <div className="cart-item-limit">
                Maximum {item.max} units per order
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Bill */}
      <div className="bill-card fade-in-up">
        <div className="bill-card-title">Bill Summary</div>

        <div className="bill-row">
          <span className="bill-row-label">Subtotal</span>
          <span className="bill-row-value">{formatINR(total)}</span>
        </div>
        <div className="bill-row">
          <span className="bill-row-label">Delivery</span>
          <span className="bill-row-value bill-row-free">FREE</span>
        </div>
        {ws && savings > 0 && (
          <div className="bill-row">
            <span className="bill-row-label">Wholesale Savings</span>
            <span className="bill-row-value bill-row-save">−{formatINR(savings)}</span>
          </div>
        )}

        <div className="divider-dashed" />

        <div className="bill-total-row">
          <span className="bill-total-label">Total</span>
          <span className="bill-total-value">{formatINR(total)}</span>
        </div>

        <button
          className="btn btn-primary btn-full btn-lg"
          style={{ marginTop: 16, borderRadius: 'var(--r-lg)' }}
          onClick={onCheckout}
        >
          Proceed to Checkout →
        </button>
      </div>
    </div>
  );
}
