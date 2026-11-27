import PriceBlock from '../components/PriceBlock';
import { getCategoryById } from '../data/categories';
import { effectivePrice, formatINR, hasWholesaleAccess } from '../utils/helpers';
import '../styles/product.css';

export default function ProductInfoPage({ product, user, onAdd, onBack, onSubscribe }) {
  if (!product) return null;

  const category = getCategoryById(product.cat);
  const wholesale = hasWholesaleAccess(user);

  return (
    <div className="catalog-page">
      <button className="detail-back" onClick={onBack}>Back to {category.name}</button>
      <article className={product.image ? 'product-detail product-detail-with-image' : 'product-detail'}>
        {product.image && <img src={product.image} alt="" width="480" height="480" />}
        <div className="detail-copy">
          <h1 className="market-heading">{product.name}</h1>
          <p className="detail-origin">{product.origin}</p>
          <p>{product.desc}</p>
          {product.tags?.length > 0 && <p className="detail-origin">{product.tags.join(' · ')}</p>}
          <div className="detail-pricing">
            <PriceBlock product={product} user={user} onSubscribe={onSubscribe} />
            {!wholesale && <p>Wholesale price saves {formatINR(product.rp - product.wp)} {product.unit}.</p>}
          </div>
          <button className="market-button" onClick={() => onAdd(product)}>
            Add to cart · {formatINR(effectivePrice(product, user))}
          </button>
        </div>
      </article>
    </div>
  );
}
