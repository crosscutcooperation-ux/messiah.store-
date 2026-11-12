// ─────────────────────────────────────────────
//  Messiah Store · Payment Page (Dummy)
// ─────────────────────────────────────────────
import { useState }                         from 'react';
import { formatINR }                        from '../utils/helpers';
import { formatCardNumber, formatExpiry }   from '../utils/helpers';
import '../styles/cart.css';
import '../styles/header.css';

export default function PaymentPage({ total, onSuccess, onBack, done, onDone }) {
  const [form, setForm] = useState({ holder: '', card: '', expiry: '', cvv: '' });
  const [err,  setErr]  = useState('');
  const [loading, setLoading] = useState(false);
  const [method, setMethod]   = useState('card'); // 'card' | 'upi'

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handlePay = () => {
    if (method === 'card') {
      if (!form.holder || !form.card || !form.expiry || !form.cvv) {
        setErr('Please fill all card details.'); return;
      }
      if (form.card.replace(/\s/g, '').length !== 16) {
        setErr('Enter a valid 16-digit card number.'); return;
      }
    }
    setErr('');
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(); }, 2200);
  };

  if (done) {
    return (
      <div className="order-success fade-in-up">
        <div className="order-success-mark" aria-hidden="true">✓</div>
        <div className="order-success-title">Order Placed!</div>
        <div className="order-success-desc">
          Your order has been confirmed and will be<br />delivered within 2–3 business days.
        </div>
        <button className="btn btn-primary btn-lg" onClick={onDone}>
          View My Orders →
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="page-back-bar">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-bar-title">Payment</span>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', margin: '14px 14px 0', gap: 4 }}>
        {['Address', 'Payment', 'Done'].map((step, i) => (
          <div key={step} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{
              width:       26, height:       26,
              borderRadius: '50%',
              background:  i === 1 ? 'var(--brand-forest)' : (i < 1 ? 'var(--success)' : 'var(--bg-muted)'),
              color:       i <= 1 ? '#fff' : 'var(--text-muted)',
              display:     'flex', alignItems: 'center', justifyContent: 'center',
              fontSize:    11, fontWeight: 800, fontFamily: 'var(--font-ui)',
            }}>{i < 1 ? '✓' : i + 1}</div>
            <div style={{ fontSize: 10, fontWeight: i === 1 ? 700 : 500,
                          color: i === 1 ? 'var(--brand-forest)' : 'var(--text-muted)',
                          fontFamily: 'var(--font-ui)', marginLeft: 5, flex: 1 }}>{step}</div>
            {i < 2 && <div style={{ width: 24, height: 1, background: 'var(--border)', marginRight: 5 }} />}
          </div>
        ))}
      </div>

      {/* Amount bar */}
      <div className="payment-amount-bar">
        <span className="pab-label">Amount Due</span>
        <span className="pab-value">{formatINR(total)}</span>
      </div>

      {/* Demo note */}
      <div className="alert alert-warning" style={{ margin: '0 14px 12px' }}>
        <b>Demo Mode:</b> Enter any card details — no real payment is processed.
      </div>

      {/* Payment method selector */}
      <div style={{ display: 'flex', gap: 8, padding: '0 14px', marginBottom: 12 }}>
        {[['card', 'Card'], ['upi', 'UPI']].map(([m, label]) => (
          <button key={m} onClick={() => setMethod(m)} style={{
            flex:          1,
            padding:       '10px',
            border:        `2px solid ${method === m ? 'var(--brand-forest)' : 'var(--border)'}`,
            borderRadius:  'var(--r-lg)',
            background:    method === m ? 'var(--brand-pale)' : 'var(--bg-card)',
            color:         method === m ? 'var(--brand-forest)' : 'var(--text-secondary)',
            fontWeight:    700, fontSize: 13,
            fontFamily:    'var(--font-ui)',
            cursor:        'pointer',
            transition:    'border-color 0.15s, background 0.15s',
          }}>{label}</button>
        ))}
      </div>

      {/* Card Form */}
      {method === 'card' && (
        <div className="payment-card-form fade-in-up">
          <div className="payment-form-title">Card Details</div>

          <div className="input-group">
            <label className="input-label">Cardholder Name</label>
            <input className="input" value={form.holder}
              onChange={(e) => set('holder', e.target.value)}
              placeholder="John Smith" />
          </div>

          <div className="input-group">
            <label className="input-label">Card Number</label>
            <input className="input input-mono" value={form.card}
              onChange={(e) => set('card', formatCardNumber(e.target.value))}
              placeholder="1234 5678 9012 3456" maxLength={19} />
          </div>

          <div className="input-row-2">
            <div className="input-group">
              <label className="input-label">Expiry</label>
              <input className="input" value={form.expiry}
                onChange={(e) => set('expiry', formatExpiry(e.target.value))}
                placeholder="MM/YY" maxLength={5} />
            </div>
            <div className="input-group">
              <label className="input-label">CVV</label>
              <input className="input" value={form.cvv} type="password"
                onChange={(e) => set('cvv', e.target.value.replace(/\D/g, '').slice(0, 3))}
                placeholder="•••" maxLength={3} />
            </div>
          </div>
        </div>
      )}

      {/* UPI Form */}
      {method === 'upi' && (
        <div className="payment-card-form fade-in-up">
          <div className="payment-form-title">UPI ID</div>
          <div className="input-group">
            <label className="input-label">Enter UPI ID</label>
            <input className="input" placeholder="yourname@upi" />
          </div>
          <div className="alert alert-info" style={{ marginTop: 0 }}>
            A payment request will be sent to your UPI app. (Demo — no real request sent.)
          </div>
        </div>
      )}

      {err && <div className="alert alert-error" style={{ margin: '0 14px' }}>{err}</div>}

      <div style={{ padding: '0 14px 28px' }}>
        <button
          className={`btn btn-primary btn-full btn-lg ${loading ? '' : ''}`}
          style={{ borderRadius: 'var(--r-lg)', marginTop: 8 }}
          onClick={handlePay}
          disabled={loading}
        >
          {loading
            ? <><span className="spinner" /> Processing…</>
            : `Pay ${formatINR(total)}`}
        </button>
        <div className="payment-security-note" style={{ marginTop: 10 }}>
          Secured by Messiah Store · SSL Encrypted
        </div>
      </div>
    </div>
  );
}
