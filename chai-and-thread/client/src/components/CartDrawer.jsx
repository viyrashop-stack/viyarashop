import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { rs } from '../api.js';
import { useApp } from '../context/AppContext.jsx';

export default function CartDrawer() {
  const {
    cart, setQty, removeFromCart,     subtotal, discount, total, count,
    applyPromo, promoCode, removePromo, setOpenCart, openCart, setToast,
  } = useApp();
  const nav = useNavigate();
  const [promo, setPromo] = useState(promoCode ? promoCode.code : '');
  const [promoMsg, setPromoMsg] = useState('');

  if (!openCart || !count) return null;

  const handlePromo = (e) => {
    e.preventDefault();
    if (!promo.trim()) return setPromoMsg('Enter a code');
    const ok = applyPromo(promo);
    if (ok) setPromoMsg('');
  };

  return (
    <>
      <button className="veyra-cart-backdrop" onClick={() => setOpenCart(false)} aria-label="Close cart drawer" />
      <aside className="veyra-cart-drawer" aria-label="Shopping cart">
        <div className="veyra-cart-drawer-head">
          <span className="veyra-cart-drawer-kicker">YOUR VEYRA BAG</span>
          <h2 className="veyra-cart-drawer-title">Shopping Cart</h2>
          <button onClick={() => setOpenCart(false)} aria-label="Close cart drawer">×</button>
        </div>

        <div className="veyra-cart-drawer-items">
          {cart.map((item, index) => {
            const p = item.product;
            const img = p.image || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=75`;
            return (
              <div key={index} className="veyra-cart-item">
                <img className="veyra-cart-item-img" src={img} alt={p.name} loading="lazy" />
                <div className="veyra-cart-item-info">
                  <div className="veyra-cart-item-name">{p.name}</div>
                  <div className="veyra-cart-item-meta">
                    {item.color && <span className="veyra-cart-item-chip">{item.color}</span>}
                    {item.variant && <span className="veyra-cart-item-chip">{item.variant}</span>}
                  </div>
                  <div className="veyra-cart-item-price">{rs(p.price)}</div>
                </div>
                <div className="veyra-cart-item-controls">
                  <button className="veyra-qty-btn" onClick={() => setQty(index, item.qty - 1)} aria-label="Decrease quantity">−</button>
                  <span className="veyra-qty-val">{item.qty}</span>
                  <button className="veyra-qty-btn" onClick={() => setQty(index, item.qty + 1)} aria-label="Increase quantity">+</button>
                  <button className="veyra-remove-btn" onClick={() => removeFromCart(index)} aria-label="Remove item">🗑</button>
                </div>
              </div>
            );
          })}
        </div>

        {promoCode && (
          <div className="veyra-cart-promo-applied">
            <span className="veyra-cart-promo-code">{promoCode.code}</span>
            <span className="veyra-cart-promo-discount">−{rs(discount)}</span>
            <button className="veyra-cart-promo-remove" onClick={removePromo} aria-label="Remove promo">Change</button>
          </div>
        )}

        {!promoCode && (
          <form className="veyra-cart-promo-form" onSubmit={handlePromo}>
            <input className="veyra-cart-promo-input" placeholder="Enter promo code" value={promo} onChange={(e) => setPromo(e.target.value)} />
            <button className="veyra-cart-promo-btn" type="submit">Apply</button>
            {promoMsg && <span className="veyra-cart-promo-msg">{promoMsg}</span>}
          </form>
        )}

        <div className="veyra-cart-drawer-totals">
          <div className="veyra-cart-total-row"><span>Subtotal</span><span>{rs(subtotal)}</span></div>
          {discount && <div className="veyra-cart-total-row veyra-cart-total-row-discount"><span>VEYRA10 discount</span><span>−{rs(discount)}</span></div>}
          <div className="veyra-cart-total-row veyra-cart-total-row-final"><span>Total</span><span>{rs(total)}</span></div>
        </div>

        <button className="veyra-cart-checkout-btn" onClick={() => { setOpenCart(false); nav('/cart'); }}>
          Proceed to Checkout ({count})
        </button>
        <button className="veyra-cart-continue-btn" onClick={() => setOpenCart(false)}>
          Continue shopping
        </button>
      </aside>
    </>
  );
}
