// ─────────────────────────────────────────────
//  Messiah Store · Checkout Page
// ─────────────────────────────────────────────
import { useState }                                       from 'react';
import { formatINR, effectivePrice, cartTotal }           from '../utils/helpers';
import '../styles/cart.css';
import '../styles/header.css';

const FIELD_DEFS = [
  { key: 'line1', label: 'Street / Building', placeholder: '12, MG Road, Sector 4', full: true },
  { key: 'city',  label: 'City',              placeholder: 'Mumbai',                  full: false },
  { key: 'state', label: 'State',             placeholder: 'Maharashtra',             full: false },
  { key: 'pin',   label: 'Pincode',           placeholder: '400001',                  full: false },
  { key: 'phone', label: 'Phone Number',      placeholder: '9876543210',              full: false },
];

export default function CheckoutPage({ cart, user, onPay, onBack }) {
  const [addr, setAddr] = useState({ line1: '', city: '', state: '', pin: '', phone: '' });
  const [err,  setErr]  = useState('');

  const total = cartTotal(cart, user);

  const handleContinue = () => {
    if (!addr.line1 || !addr.city || !addr.pin || !addr.phone) {
      setErr('Please fill all required address fields.'); return;
    }
    if (addr.pin.length !== 6) {
      setErr('Pincode must be 6 digits.'); return;
    }
    setErr('');
    onPay(addr);
  };

  return (
    <div>
      <div className="page-back-bar">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-bar-title">Checkout</span>
      </div>

      <div style={{ padding: 14 }}>
        {/* Progress */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 18, gap: 4 }}>
          {['Address', 'Payment', 'Done'].map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{
                width:           26, height:       26,
                borderRadius:    '50%',
                background:      i === 0 ? 'var(--brand-forest)' : 'var(--bg-muted)',
                color:           i === 0 ? 'var(--gold)'          : 'var(--text-muted)',
                display:         'flex', alignItems: 'center', justifyContent: 'center',
                fontSize:        11, fontWeight: 800, fontFamily: 'var(--font-ui)',
              }}>{i + 1}</div>
              <div style={{ fontSize: 10, fontWeight: i === 0 ? 700 : 500,
                            color: i === 0 ? 'var(--brand-forest)' : 'var(--text-muted)',
                            fontFamily: 'var(--font-ui)', marginLeft: 5, flex: 1 }}>{step}</div>
              {i < 2 && <div style={{ width: 24, height: 1, background: 'var(--border)', marginRight: 5 }} />}
            </div>
          ))}
        </div>

        {/* Address form */}
        <div className="checkout-section fade-in-up">
          <div className="checkout-section-title">Delivery Address</div>

          {/* Full-width fields */}
          {FIELD_DEFS.filter((f) => f.full).map((f) => (
            <div key={f.key} className="input-group">
              <label className="input-label">{f.label}</label>
              <input
                className="input"
                value={addr[f.key]}
                onChange={(e) => setAddr((a) => ({ ...a, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
              />
            </div>
          ))}

          {/* 2-column rows */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {FIELD_DEFS.filter((f) => !f.full).map((f) => (
              <div key={f.key} className="input-group">
                <label className="input-label">{f.label}</label>
                <input
                  className="input"
                  value={addr[f.key]}
                  onChange={(e) => setAddr((a) => ({ ...a, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  maxLength={f.key === 'pin' ? 6 : undefined}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Order summary */}
        <div className="checkout-section fade-in-up fade-in-up-1">
          <div className="checkout-section-title">Order Summary ({cart.length} items)</div>
          {cart.map((item) => (
            <div key={item.id} className="order-summary-item">
              <span className="osi-name">{item.name} × {item.qty}</span>
              <span className="osi-price">{formatINR(effectivePrice(item, user) * item.qty)}</span>
            </div>
          ))}
          <div className="divider-dashed" />
          <div className="checkout-total-row">
            <span className="ctr-label">Total</span>
            <span className="ctr-value">{formatINR(total)}</span>
          </div>
        </div>

        {err && <div className="alert alert-error">{err}</div>}

        <button
          className="btn btn-primary btn-full btn-lg"
          style={{ borderRadius: 'var(--r-lg)' }}
          onClick={handleContinue}
        >
          Continue to Payment →
        </button>
      </div>
    </div>
  );
}
