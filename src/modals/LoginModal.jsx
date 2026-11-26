// ─────────────────────────────────────────────
//  Messiah Store · Login / Register Modal
// ─────────────────────────────────────────────
import { useState } from 'react';
import { validateGSTIN } from '../utils/helpers';
import '../styles/auth.css';

export default function LoginModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState('login');     // 'login' | 'register'
  const [type, setType] = useState('customer');  // 'customer' | 'retailer'
  const [form, setForm] = useState({ name: '', email: '', password: '', gst: '' });
  const [err,  setErr]  = useState('');

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.email || !form.password) { setErr('Email and password are required.'); return; }
    if (mode === 'register') {
      if (!form.name) { setErr('Please enter your full name.'); return; }
      if (type === 'retailer') {
        if (!form.gst) { setErr('GST number is required for retailer registration.'); return; }
        if (!validateGSTIN(form.gst)) {
          setErr('Invalid GSTIN format. Example: 22AAAAA0000A1Z5'); return;
        }
      }
    }
    setErr('');
    onSuccess({
      type,
      name:       mode === 'register' ? form.name : form.email.split('@')[0],
      email:      form.email,
      gst:        type === 'retailer' ? form.gst.toUpperCase() : null,
      subscribed: false,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />

        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <div className="sheet-title">
              {mode === 'login' ? 'Welcome Back' : 'Create Account'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {mode === 'login' ? 'Sign in to your Messi Store account' : 'Join thousands of smart buyers'}
            </div>
          </div>
          <button onClick={onClose} style={{
            background: 'var(--bg-muted)', border: 'none', borderRadius: '50%',
            width: 32, height: 32, cursor: 'pointer', fontSize: 16, color: 'var(--text-muted)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>✕</button>
        </div>

        {/* Mode tabs */}
        <div className="auth-tabs">
          <button className={`auth-tab ${mode === 'login' ? 'active' : ''}`}    onClick={() => { setMode('login');    setErr(''); }}>Sign In</button>
          <button className={`auth-tab ${mode === 'register' ? 'active' : ''}`} onClick={() => { setMode('register'); setErr(''); }}>Register</button>
        </div>

        {/* Account type (register only) */}
        {mode === 'register' && (
          <>
            <div style={{ fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-ui)',
                          color: 'var(--text-muted)', marginBottom: 8, letterSpacing: 0.3 }}>
              ACCOUNT TYPE
            </div>
            <div className="account-type-grid">
              <div className={`account-type-card pressable ${type === 'customer' ? 'selected' : ''}`}
                onClick={() => setType('customer')}>
                <div className="account-type-icon">01</div>
                <div className="account-type-label">Customer</div>
                <div className="account-type-sub">Subscribe for wholesale pricing</div>
              </div>
              <div className={`account-type-card pressable ${type === 'retailer' ? 'selected' : ''}`}
                onClick={() => setType('retailer')}>
                <div className="account-type-icon">02</div>
                <div className="account-type-label">Retail Shop</div>
                <div className="account-type-sub">GST required · auto wholesale</div>
              </div>
            </div>

            {/* Info box */}
            <div className={`auth-info-box ${type}`}>
              {type === 'retailer'
                ? 'Retail shop owners get wholesale prices automatically upon GST verification. No subscription needed.'
                : 'Customer accounts see retail prices by default. Subscribe from ₹299/month to unlock wholesale pricing on everything.'}
            </div>
          </>
        )}

        {/* Fields */}
        {mode === 'register' && (
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input className="input" value={form.name}
              onChange={(e) => set('name', e.target.value)} placeholder="Your full name" />
          </div>
        )}

        <div className="input-group">
          <label className="input-label">Email Address</label>
          <input className="input" type="email" value={form.email}
            onChange={(e) => set('email', e.target.value)} placeholder="you@email.com" />
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>
          <input className="input" type="password" value={form.password}
            onChange={(e) => set('password', e.target.value)} placeholder="••••••••" />
        </div>

        {mode === 'register' && type === 'retailer' && (
          <div className="input-group">
            <label className="input-label">
              GSTIN <span style={{ color: 'var(--error)' }}>*</span>
            </label>
            <input
              className="input gst-input"
              value={form.gst}
              onChange={(e) => set('gst', e.target.value.toUpperCase())}
              placeholder="22AAAAA0000A1Z5"
              maxLength={15}
            />
            <div className="gst-hint">15-character GST Identification Number</div>
          </div>
        )}

        {err && <div className="alert alert-error">{err}</div>}

        <button className="btn btn-primary btn-full btn-lg" style={{ borderRadius: 'var(--r-lg)' }} onClick={handleSubmit}>
          {mode === 'login' ? 'Sign In' : `Register as ${type === 'retailer' ? 'Retailer' : 'Customer'}`}
        </button>

        <div className="auth-switch-text">
          {mode === 'login' ? (
            <>New here? <span className="auth-switch-link" onClick={() => { setMode('register'); setErr(''); }}>Create Account</span></>
          ) : (
            <>Already have an account? <span className="auth-switch-link" onClick={() => { setMode('login'); setErr(''); }}>Sign In</span></>
          )}
        </div>
      </div>
    </div>
  );
}
