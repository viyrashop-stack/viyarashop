import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { rs } from '../api.js';
import { useApp } from '../context/AppContext.jsx';

export default function CheckoutModal() {
  const {
    cart, subtotal, discount, total, confirmedOrder,     openCheckout, setOpenCheckout, setCheckoutStep, confirmOrder,
    promoCode, applyPromo,
  } = useApp();
  const nav = useNavigate();
  const [payment, setPayment] = useState('COD');
  const [placed, setPlaced] = useState(false);
  const [err, setErr] = useState('');

  if (!openCheckout) return null;

  const handlePlace = () => {
    if (!cart.length) { setErr('Your bag is empty.'); return; }
    confirmOrder();
    setPlaced(true);
  };

  const showReceipt = confirmedOrder && placed;

  return (
    <>
      <button className="veyra-checkout-backdrop" onClick={() => setOpenCheckout(false)} aria-label="Close checkout" />
      <aside className="veyra-checkout-modal" aria-label="Express checkout">
        <div className="veyra-checkout-head">
          <span className="veyra-checkout-kicker">EXPRESS CHECKOUT</span>
          <h2 className="veyra-checkout-title">{showReceipt ? 'Order Confirmed ✓' : 'Review &amp; Pay'}</h2>
          <button onClick={() => setOpenCheckout(false)} aria-label="Close checkout">×</button>
        </div>

        {showReceipt ? (
          <div className="veyra-checkout-receipt">
            <div className="veyra-checkout-receipt-badge">✓</div>
            <h3>Thank you for shopping with Veyra</h3>
            <p className="veyra-checkout-receipt-id">Order ID: <strong>{confirmedOrder.id}</strong></p>
            <p className="veyra-checkout-receipt-text">Your order has been confirmed and will ship within 24 hours. A confirmation has been sent to your email.</p>

            <div className="veyra-checkout-receipt-items">
              <strong>Items</strong>
              {confirmedOrder.items.map((item, i) => (
                <div key={i} className="veyra-checkout-receipt-item">
                  <span>{item.qty} × {item.name}</span>
                  <span>{rs(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="veyra-checkout-receipt-summary">
              <div className="veyra-checkout-sum-row"><span>Subtotal</span><span>{rs(confirmedOrder.subtotal)}</span></div>
              {confirmedOrder.discount && <div className="veyra-checkout-sum-row veyra-checkout-sum-discount"><span>VEYRA10 discount</span><span>−{rs(confirmedOrder.discount)}</span></div>}
              <div className="veyra-checkout-sum-row veyra-checkout-sum-final"><span>Total paid</span><span>{rs(confirmedOrder.total)}</span></div>
            </div>

            <div className="veyra-checkout-receipt-pay">
              <span className="veyra-checkout-pay-method">{payment}</span>
              <span className="veyra-checkout-pay-status">Secure</span>
            </div>

            <button className="veyra-checkout-continue" onClick={() => { setOpenCheckout(false); setCheckoutStep('payment'); setPlaced(false); nav('/'); }}>
              Continue shopping
            </button>
          </div>
        ) : (
          <div className="veyra-checkout-body">
            <div className="veyra-checkout-summary">
              <h4>Order summary ({cart.reduce((t, c) => t + c.qty, 0)} items)</h4>
              {cart.map((item, i) => (
                <div key={i} className="veyra-checkout-sum-item">
                  <span>{item.qty} × {item.product.name}</span>
                  <span>{rs(item.product.price * item.qty)}</span>
                </div>
              ))}
              <div className="veyra-checkout-sum-row"><span>Subtotal</span><span>{rs(subtotal)}</span></div>
              {promoCode && <div className="veyra-checkout-sum-row veyra-checkout-sum-discount"><span>VEYRA10 applied</span><span>−{rs(discount)}</span></div>}
              {!promoCode && (
                <div className="veyra-checkout-promo-inline">
                  <small>Have a promo code?</small>
                  <button className="veyra-checkout-promo-btn" onClick={() => { applyPromo('VEYRA10'); }}>Apply VEYRA10 (10% OFF)</button>
                </div>
              )}
              <div className="veyra-checkout-sum-row veyra-checkout-sum-final"><span>Total</span><span>{rs(total)}</span></div>
            </div>

            <div className="veyra-checkout-payment">
              <h4>Payment method</h4>
              <div className="veyra-checkout-payment-options">
                <label className={`veyra-checkout-payment-option ${payment === 'COD' ? 'active' : ''}`} onClick={() => setPayment('COD')}>
                  <span className="veyra-checkout-payment-icon">💵</span>
                  <span>Cash on Delivery</span>
                  <span className="veyra-checkout-payment-note">Pay when your order arrives</span>
                </label>
                <label className={`veyra-checkout-payment-option ${payment === 'UPI' ? 'active' : ''}`} onClick={() => setPayment('UPI')}>
                  <span className="veyra-checkout-payment-icon">📱</span>
                  <span>UPI</span>
                  <span className="veyra-checkout-payment-note">Paytm, PhonePe, Google Pay</span>
                </label>
                <label className={`veyra-checkout-payment-option ${payment === 'Card' ? 'active' : ''}`} onClick={() => setPayment('Card')}>
                  <span className="veyra-checkout-payment-icon">💳</span>
                  <span>Credit / Debit Card</span>
                  <span className="veyra-checkout-payment-note">Visa, Mastercard, RuPay</span>
                </label>
              </div>
              {err && <div className="veyra-checkout-err">{err}</div>}
              <button className="veyra-checkout-place-btn" onClick={handlePlace} disabled={!cart.length}>
                Place Order — {rs(total)}
              </button>
              <p className="veyra-checkout-note">100% secure checkout. No card details stored.</p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
