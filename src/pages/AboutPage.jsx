import '../styles/pages.css';

const TEAM = [
  { name: 'Arogya Mohan Raj', role: 'Founder & CEO' },
  { name: 'Mariya Mohan Raj', role: 'Head of Ops' },
  { name: 'Robin', role: 'Tech Lead' },
  { name: 'Riya', role: 'Advisor' },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <header className="about-intro">
        <h1 className="market-heading">About Messi Store</h1>
        <p>We sell dairy, meats, rice and spices to households and independent shops. Every product shows both the retail and wholesale price so you can compare before you order.</p>
      </header>
      <section className="about-row" aria-labelledby="about-pricing-title">
        <h2 id="about-pricing-title">Who can buy wholesale?</h2>
        <div>
          <p>Households can subscribe for wholesale pricing. Shop owners can register with a GSTIN and buy at wholesale prices without a subscription.</p>
          <p>Minimum order quantities for shop owners are listed on each product.</p>
        </div>
      </section>
      <section className="about-row" aria-labelledby="about-team-title">
        <h2 id="about-team-title">Our team</h2>
        <ul>
          {TEAM.map(({ name, role }) => <li key={name}><strong>{name}</strong><span>{role}</span></li>)}
        </ul>
      </section>
      <section className="about-row" aria-labelledby="about-contact-title">
        <h2 id="about-contact-title">Get in touch</h2>
        <div>
          <p>For bulk orders, partnerships, and other questions:</p>
          <p><a href="mailto:hello@messistore.in">hello@messistore.in</a><br />1800-123-4567 (toll-free)</p>
        </div>
      </section>
    </div>
  );
}
