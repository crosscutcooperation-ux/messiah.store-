import ProductCard from '../components/ProductCard';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import '../styles/product.css';

export default function CategoryPage({ catId, user, onAdd, onSubscribe, onProductInfo, onCatChange }) {
  const category = getCategoryById(catId);
  const products = getProductsByCategory(catId);

  return (
    <div className="catalog-page">
      <nav className="catalog-nav" aria-label="Departments">
        {CATEGORIES.map(({ id, name }) => (
          <button key={id} onClick={() => onCatChange(id)} aria-current={id === catId ? 'true' : undefined}>{name}</button>
        ))}
      </nav>
      <div className="catalog-heading">
        <h1 className="market-heading">{category.name}</h1>
        <p>{category.desc}</p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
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
    </div>
  );
}
