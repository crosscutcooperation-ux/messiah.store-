// ─────────────────────────────────────────────
//  Messiah Store · Subscription Modal
// ─────────────────────────────────────────────
import { useState }                            from 'react';
import { PLANS, SUBSCRIPTION_BENEFITS, getPlanById } from '../data/plans';
import { formatINR }                           from '../utils/helpers';
import '../styles/auth.css';

export default function SubscriptionModal({ onClose, onSubscribe }) {
  const [selected, setSelected] = useState('quarterly');
  const plan = getPlanById(selected);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <div>
            <div className="sheet-title">Wholesale Access</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Save 20–30% on every product in every category.
            </div>
          </div>
          <button onClick={onClose} style={{
            background: 'var(--bg-muted)', border: 'none', borderRadius: '50%',
            width: 32, height: 32, cursor: 'pointer', fontSize: 16,
            color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>✕</button>
        </div>

        {/* Benefits */}
        <div className="sub-benefits" style={{ marginTop: 14 }}>
          {SUBSCRIPTION_BENEFITS.map((b) => (
            <span key={b} className="sub-benefit">✓ {b}</span>
          ))}
        </div>

        {/* Plans */}
        <div style={{ marginBottom: 12 }}>
          {PLANS.map((p) => (
            <div key={p.id}
              className={`plan-card pressable ${selected === p.id ? 'selected' : ''}`}
              onClick={() => setSelected(p.id)}
            >
              {p.tag && <span className="plan-tag">{p.tag}</span>}
              <div>
                <div className="plan-label">{p.label}</div>
                <div className="plan-desc">{p.desc}</div>
                {p.savings && <div className="plan-per-mo">≈ {formatINR(p.perMonth)}/mo · {p.savings}</div>}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="plan-price">{formatINR(p.price)}</div>
                {selected === p.id && <div className="plan-selected-tick">Selected ✓</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Demo note */}
        <div className="alert alert-warning" style={{ marginBottom: 12 }}>
          <b>Demo:</b> Clicking Subscribe activates wholesale pricing instantly — no real payment.
        </div>

        <button
          className="btn btn-primary btn-full btn-lg"
          style={{ borderRadius: 'var(--r-lg)' }}
          onClick={() => onSubscribe(selected)}
        >
          Subscribe Now — {formatINR(plan.price)}
        </button>

        <div style={{ textAlign: 'center', fontSize: 10, color: 'var(--text-muted)', marginTop: 10 }}>
          Cancel anytime. No questions asked.
        </div>
      </div>
    </div>
  );
}
