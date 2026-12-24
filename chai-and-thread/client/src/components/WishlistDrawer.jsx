import { Link, useNavigate } from 'react-router-dom';
import { rs } from '../api.js';
import { useApp } from '../context/AppContext.jsx';

export default function WishlistDrawer() {
  const {
    wishlist, toggleWishlist, isWishlisted, addToCart, setOpenWishlistDrawer, openWishlistDrawer,
  } = useApp();
  const nav = useNavigate();

  if (!openWishlistDrawer || !wishlist.length) return null;

  const moveToCart = (product) => {
    addToCart(product, { qty: 1 });
    setOpenWishlistDrawer(false);
  };

  return (
    <>
      <button className="veyra-wish-backdrop" onClick={() => setOpenWishlistDrawer(false)} aria-label="Close wishlist" />
      <aside className="veyra-wish-drawer" aria-label="Saved wishlist">
        <div className="veyra-wish-drawer-head">
          <span className="veyra-wish-drawer-kicker">SAVED FOR LATER</span>
          <h2 className="veyra-wish-drawer-title">Wishlist</h2>
          <button onClick={() => setOpenWishlistDrawer(false)} aria-label="Close wishlist">×</button>
        </div>

        <div className="veyra-wish-items">
          {wishlist.map((product, index) => {
            const img = product.image || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=75`;
            return (
              <div key={index} className="veyra-wish-item">
                <img className="veyra-wish-item-img" src={img} alt={product.name} loading="lazy" />
                <div className="veyra-wish-item-info">
                  <div className="veyra-wish-item-name">{product.name}</div>
                  <div className="veyra-wish-item-cat">{product.category}</div>
                  <div className="veyra-wish-item-price">{rs(product.price)}</div>
                </div>
                <div className="veyra-wish-item-actions">
                  <button className="veyra-wish-add" onClick={(e) => { e.stopPropagation(); moveToCart(product); }}>Add to Cart</button>
                  <button className="veyra-wish-remove" onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }} aria-label="Remove from wishlist">×</button>
                </div>
              </div>
            );
          })}
        </div>

        <button className="veyra-wish-continue" onClick={() => setOpenWishlistDrawer(false)}>
          Continue shopping
        </button>
      </aside>
    </>
  );
}
