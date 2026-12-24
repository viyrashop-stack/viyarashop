import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { rs } from '../api.js';

export default function ProductCard({ product }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, setOpenCart } = useApp();
  const rating = (product._id?.charCodeAt(0) || 65) % 2 ? '4.3' : '4.5';
  const reviewCount = (product.stock + 42) * 7;
  const originalPrice = product.originalPrice || Math.round(product.price * 1.18);
  const discount = Math.max(0, Math.round((1 - product.price / originalPrice) * 100));
  const sku = product.sku || `VY-${String(product._id || '000000').slice(-6).toUpperCase()}`;
  const warranty = product.warranty || '1 year manufacturer warranty';
  const categoryImages = {
    Mobiles: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
    Electronics: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    Fashion: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b',
    Home: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6',
    Beauty: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348',
    Appliances: 'https://images.unsplash.com/photo-1556911220-bff31c812dba',
    Sports: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438',
    Grocery: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352'
  };

  const openProduct = () => {
    navigate('/product', { state: { product } });
  };

  const handleAddCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setOpenCart(true);
  };

  const handleWish = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article
      className={detailsOpen ? 'pcard details-open' : 'pcard'}
      onClick={openProduct}
      onMouseEnter={() => setDetailsOpen(true)}
      onMouseLeave={() => setDetailsOpen(false)}
      onFocus={() => setDetailsOpen(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDetailsOpen(false); }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && openProduct()}
      style={{ cursor: 'pointer' }}
    >
      <div className="product-art" style={{ background: product.color }}>
        <button className={`pcard-wish ${isWishlisted(product) ? 'active' : ''}`} aria-label={isWishlisted(product) ? 'Remove from wishlist' : 'Add to wishlist'} onClick={handleWish}>
          {isWishlisted(product) ? '♥' : '♡'}
        </button>
        {product.stock <= 5 && product.stock > 0 && <span className="stock-badge">Limited stock</span>}
        {product.stock === 0 && <span className="stock-badge sold">Currently unavailable</span>}
        {product.image
          ? <img src={product.image} alt={product.name} width="640" height="640" loading="lazy" decoding="async" />
          : categoryImages[product.category]
            ? <img src={`${categoryImages[product.category]}?auto=format&fit=crop&w=640&q=75`} alt={product.name} width="640" height="640" loading="lazy" decoding="async" />
            : <span className="product-emoji" aria-hidden="true">{product.emoji}</span>}
        <button className="quick-add" onClick={handleAddCart} disabled={product.stock === 0} aria-label={`Add ${product.name} to cart`}>
          {product.stock > 0 ? 'Add to cart' : 'Unavailable'}
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="rating"><b>{rating}</b> <span>★ ★ ★ ★ <i>★</i></span> <small>({reviewCount})</small></div>
        <p className="product-description">{product.description}</p>
        <strong>{rs(product.price)}</strong>
        <small className="delivery">FREE delivery by tomorrow</small>
      </div>

      <div
        className="quick-view"
        role="tooltip"
        aria-label={`Full details for ${product.name}`}
        style={detailsOpen ? { height: '260px', opacity: 1, padding: '14px 16px 16px', borderColor: '#d5cfbf', transform: 'translateY(0)', pointerEvents: 'auto', visibility: 'visible' } : { height: '0', opacity: 0, padding: '0 16px', visibility: 'hidden' }}
      >
        <div className="quick-view-top">
          <span>{product.category}</span>
          <b>{product.stock > 0 ? 'In stock' : 'Unavailable'}</b>
        </div>
        <h3>{product.name}</h3>
        <div className="quick-rating"><b>{rating} ★</b><span>{reviewCount} verified ratings</span></div>
        <p className="quick-description">{product.description}</p>
        <div className="quick-price">
          <strong>{rs(product.price)}</strong>
          {discount > 0 && <del>{rs(originalPrice)}</del>}
          {discount > 0 && <span>{discount}% off</span>}
        </div>
        <dl className="quick-specs">
          <div><dt>Availability</dt><dd>{product.stock > 0 ? `${product.stock} units ready` : 'Restocking soon'}</dd></div>
          <div><dt>Product code</dt><dd>{sku}</dd></div>
          <div><dt>Delivery</dt><dd>Tomorrow, free</dd></div>
          <div><dt>Returns</dt><dd>7-day easy return</dd></div>
          <div><dt>Warranty</dt><dd>{warranty}</dd></div>
        </dl>
        <button className="quick-view-cart" onClick={handleAddCart} disabled={product.stock === 0}>
          {product.stock > 0 ? 'Add to bag' : 'Currently unavailable'}
        </button>
      </div>
    </article>
  );
}
