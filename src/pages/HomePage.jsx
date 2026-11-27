import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../data/categories';
import { PLANS } from '../data/plans';
import { PRODUCTS } from '../data/products';
import { formatINR } from '../utils/helpers';
import '../styles/pages.css';

const FEATURED = Object.values(PRODUCTS).map(([product]) => product);
const monthlyPrice = formatINR(PLANS[0].price);

export default function HomePage({ user, onCat, onSubscribe, onAdd, onProductInfo }) {
  return (
    <div className="home-page">
      <section className="market-section" id="market-categories" aria-labelledby="category-title">
        <h2 className="market-heading" id="category-title">Shop by category</h2>
        <ul className="market-categories">
          {CATEGORIES.map((category) => (
            <li key={category.id}>
              <button type="button" className="market-category" onClick={() => onCat(category.id)}>
                <img src={category.image} alt="" width="480" height="480" loading="lazy" />
                <span>{category.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="market-section" aria-labelledby="featured-title">
        <h2 className="market-heading" id="featured-title">Market picks</h2>
        <div className="product-grid">
          {FEATURED.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              user={user}
              onAdd={onAdd}
              onInfo={() => onProductInfo(product)}
              onSubscribe={onSubscribe}
            />
          ))}
        </div>
      </section>

      <section className="market-wholesale market-section" id="wholesale" aria-labelledby="wholesale-title" tabIndex={-1}>
        <div>
          <h2 className="market-heading" id="wholesale-title">How wholesale works</h2>
          {user?.type === 'retailer' ? (
            <p>Wholesale access is active for GSTIN {user.gst?.toUpperCase()}.</p>
          ) : user?.subscribed ? (
            <p>Wholesale prices are active on your account.</p>
          ) : (
            <button type="button" className="market-button" onClick={onSubscribe}>
              {user ? 'View subscription plans' : 'Sign in to get wholesale access'}
            </button>
          )}
        </div>
        <dl>
          <div><dt>Retail</dt><dd>Pay the retail price without a subscription.</dd></div>
          <div><dt>Subscription</dt><dd>Get wholesale prices from {monthlyPrice} a month, with no minimum quantity.</dd></div>
          <div><dt>GST shop owners</dt><dd>Register with your GSTIN for wholesale prices. Minimum quantities vary by item.</dd></div>
        </dl>
      </section>
    </div>
  );
}
