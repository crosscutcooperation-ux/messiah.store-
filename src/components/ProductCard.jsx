import PriceBlock from './PriceBlock';
import '../styles/product.css';

export default function ProductCard({ product, user, onAdd, onInfo, onSubscribe }) {
  return (
    <article className="product-card">
      {product.image && (
        <button className="product-card-image-button" onClick={onInfo} aria-label={`View details for ${product.name}`}>
          <img src={product.image} alt="" loading="lazy" width="480" height="480" />
        </button>
      )}
      <div className="product-card-body">
        <h3><button className="product-card-name" onClick={onInfo}>{product.name}</button></h3>
        <p className="product-card-origin">{product.origin}</p>
        <PriceBlock product={product} user={user} onSubscribe={onSubscribe} />
        <button className="product-add-btn" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}>
          Add to cart
        </button>
      </div>
    </article>
  );
}
