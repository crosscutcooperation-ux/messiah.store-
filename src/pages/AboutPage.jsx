// ─────────────────────────────────────────────
//  Messiah Store · About Page
// ─────────────────────────────────────────────
import '../styles/pages.css';

const STATS = [
  { number: '50K+',  label: 'Happy Customers'   },
  { number: '5,000+',label: 'Retail Partners'   },
  { number: '25+',   label: 'Cities Served'     },
  { number: '99.2%', label: 'On-time Delivery'  },
];

const TEAM = [
  { name: 'Arogya Mohan Raj', role: 'Founder & CEO', initials: 'AR' },
  { name: 'Mariya Mohan Raj', role: 'Head of Ops', initials: 'MR' },
  { name: 'Robin', role: 'Tech Lead', initials: 'R' },
  { name: 'Riya', role: 'Advisor', initials: 'R' },
];

const VALUES = [
  {
    title: 'Farm to Table Integrity',
    desc:  'Every product is sourced directly from certified farms and manufacturers — no middlemen, no markups, no compromises on freshness.',
  },
  {
    title: 'Transparent Dual Pricing',
    desc:  'We show both retail and wholesale prices on every item. No hidden fees, no bait-and-switch — just honest pricing for everyone.',
  },
  {
    title: 'Supporting Local Trade',
    desc:  'Our retailer program empowers 5,000+ independent shop owners to access bulk pricing that was previously only available to large chains.',
  },
  {
    title: 'Sustainable Packaging',
    desc:  'All orders are packed in biodegradable materials. We offset 100% of our delivery carbon emissions through verified climate projects.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div className="about-hero fade-in-up">
        <div className="about-hero-monogram">MS</div>
        <div className="about-hero-title">About Messi Store</div>
        <div className="about-hero-sub">
          Bridging the gap between farms and families — delivering wholesale value to every kitchen.
        </div>
      </div>

      {/* Mission */}
      <div className="about-section fade-in-up fade-in-up-1">
        <div className="about-section-index">01</div>
        <div className="about-section-title">Our Mission</div>
        <div className="about-section-text">
          Messi Store was built with a single purpose: to give every household and small business access
          to the same wholesale prices that large supermarket chains have enjoyed for decades.
          <br /><br />
          We believe the price you pay for groceries shouldn't depend on the size of your wallet
          or the scale of your business. Whether you're a family of four or a neighbourhood kirana
          store, you deserve the best prices on the freshest produce.
        </div>
      </div>

      {/* Stats */}
      <div className="about-stats fade-in-up fade-in-up-2">
        {STATS.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div className="about-section fade-in-up fade-in-up-3">
        <div className="about-section-index">02</div>
        <div className="about-section-title">How It Works</div>
        <div className="about-section-text">
          <b>For Customers:</b> Browse, compare retail and wholesale prices side-by-side,
          and subscribe (from ₹299/month) to instantly unlock wholesale pricing on every item.
          Cancel any time — no lock-in.<br /><br />
          <b>For Retail Shop Owners:</b> Register with your GSTIN and get automatic wholesale
          access with per-item order limits designed for stock replenishment. No subscription
          required — your GST number is your proof of trade.<br /><br />
          Orders are fulfilled from our network of regional cold-chain warehouses and delivered
          within 24–48 hours.
        </div>
      </div>

      {/* Values */}
      <div style={{ padding: '4px 14px 8px' }}>
        <div style={{ fontSize: 13, fontWeight: 800, fontFamily: 'var(--font-ui)', marginBottom: 4 }}>
          Our Values
        </div>
      </div>
      <div className="about-section fade-in-up">
        <div className="about-values">
          {VALUES.map((v, index) => (
            <div key={v.title} className="value-row">
              <span className="value-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <div className="value-title">{v.title}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="about-team-card fade-in-up">
        <div className="about-section-title" style={{ fontSize: 18, marginBottom: 2 }}>
          The Team
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 0 }}>
          Built by people who care about food.
        </div>
        <div className="team-grid">
          {TEAM.map((m) => (
            <div key={m.name} className="team-member">
              <div className="team-avatar">{m.initials}</div>
              <div className="team-name">{m.name}</div>
              <div className="team-role">{m.role}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="about-contact-card fade-in-up">
        <div className="acc-title">Get in Touch</div>
        <div className="acc-desc">
          Questions, bulk enquiries, partnership proposals — our team responds within 4 hours on business days.
        </div>
        <div className="acc-email">hello@messistore.in</div>
        <div className="acc-phone">1800-123-4567 (Toll-free)</div>
      </div>
    </div>
  );
}
