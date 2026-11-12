// ─────────────────────────────────────────────
//  Messiah Store · Account Page
// ─────────────────────────────────────────────
import { formatINR } from '../utils/helpers';
import '../styles/auth.css';

export default function AccountPage({ user, orders, onLogin, onLogout, onSubscribe }) {
  if (!user) {
    return (
      <div className="empty-state">
        <div className="empty-state-monogram">M</div>
        <div className="empty-state-title">Not Signed In</div>
        <div className="empty-state-desc" style={{ marginBottom: 24 }}>
          Sign in to view your orders and manage your account.
        </div>
        <button className="btn btn-primary btn-lg" onClick={onLogin}>
          Sign In / Register
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Profile card */}
      <div className="account-profile-card fade-in-up">
        <div className="apc-row">
          <div className="apc-avatar">{user.name[0].toUpperCase()}</div>
          <div>
            <div className="apc-name">{user.name}</div>
            <div className="apc-email">{user.email}</div>
          </div>
        </div>
        <div className="apc-badges">
          <span className="apc-badge apc-badge-dim">
            {user.type === 'retailer' ? 'Retailer' : 'Customer'}
          </span>
          {user.type === 'customer' && (
            <span className={`apc-badge ${user.subscribed ? 'apc-badge-gold' : 'apc-badge-dim'}`}>
              {user.subscribed ? 'Wholesale Member' : 'Free Account'}
            </span>
          )}
          {user.gst && (
            <span className="apc-badge apc-badge-blue">
              GST: {user.gst.toUpperCase()}
            </span>
          )}
        </div>
      </div>

      {/* Subscribe CTA */}
      {user.type === 'customer' && !user.subscribed && (
        <div className="account-sub-cta pressable fade-in-up" onClick={onSubscribe}>
          <div className="asub-title">Upgrade to Wholesale Access</div>
          <div className="asub-desc">Save 20–30% on every product with a subscription</div>
          <div className="asub-cta">Subscribe Now — from ₹299/month →</div>
        </div>
      )}

      {/* Retailer status */}
      {user.type === 'retailer' && (
        <div style={{
          background:    'var(--info-bg)',
          borderRadius:  'var(--r-lg)',
          padding:       '13px 16px',
          margin:        '0 14px 12px',
          border:        '1px solid #BFDBFE',
        }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--info)', fontFamily: 'var(--font-ui)' }}>
            Retailer Wholesale Active
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
            Your GST-verified account gives you automatic wholesale pricing on all orders.
          </div>
        </div>
      )}

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, margin: '0 14px 14px' }}>
        {[
          { label: 'Orders',   value: orders.length },
          { label: 'Items',    value: orders.reduce((s, o) => s + o.items.length, 0) },
          { label: 'Spent',    value: formatINR(orders.reduce((s, o) => s + o.total, 0)) },
        ].map((stat) => (
          <div key={stat.label} style={{
            background:    'var(--bg-card)',
            borderRadius:  'var(--r-lg)',
            padding:       '12px 8px',
            textAlign:     'center',
            boxShadow:     'var(--shadow-sm)',
          }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--brand-forest)',
                          fontFamily: 'var(--font-display)' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: 'var(--font-ui)',
                          marginTop: 2 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Orders */}
      <div className="orders-title">My Orders</div>

      {orders.length === 0 ? (
        <div style={{
          background:    'var(--bg-card)',
          borderRadius:  'var(--r-lg)',
          padding:       '20px',
          textAlign:     'center',
          color:         'var(--text-muted)',
          fontSize:      13,
          margin:        '0 14px',
          boxShadow:     'var(--shadow-sm)',
        }}>
          No orders yet. Start shopping!
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card fade-in-up">
            <div className="order-card-top">
              <span className="order-id">{order.id}</span>
              <span className="badge badge-success">{order.status}</span>
            </div>
            <div className="order-meta">
              {order.date} · {order.items.length} item{order.items.length !== 1 ? 's' : ''}
            </div>
            <div className="order-total">{formatINR(order.total)}</div>
          </div>
        ))
      )}

      {/* Sign out */}
      <button className="account-signout" onClick={onLogout}>Sign Out</button>
    </div>
  );
}
