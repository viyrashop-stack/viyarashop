import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, rs } from '../api.js';
import { useApp } from '../context/AppContext.jsx';

export default function Cart() {
  const { cart, setQty, total, clearCart, user, setToast } = useApp();
  const [f, setF] = useState({ name: user?.name || '', phone: '', address: '', pin: '', payment: 'Cash on delivery' });
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  if (!cart.length) return <div className="text-center py-5"><h2>Your bag is empty</h2><p className="text-secondary">Discover something for your everyday.</p><Link to="/" className="btn btn-brand">Continue shopping</Link></div>;

  const place = async (e) => {
    e.preventDefault();
    if (!user) return nav('/login');
    if (f.name.trim().length < 2) return setErr('Add the name for delivery.');
    if (!/^[6-9]\d{9}$/.test(f.phone)) return setErr('Phone should be 10 digits.');
    if (f.address.trim().length < 8) return setErr('Please add a fuller address.');
    if (!/^\d{6}$/.test(f.pin)) return setErr('PIN code is 6 digits.');
    try {
      await api('/orders', { method: 'POST', body: {
        items: cart.map((c) => ({ productId: c.product._id, qty: c.qty })),
        shipping: { name: f.name, phone: f.phone, address: f.address, pin: f.pin }, payment: f.payment } });
      clearCart(); setToast('Order placed. Thank you!'); nav('/orders');
    } catch (ex) { setErr(ex.message); }
  };

  return (
    <div className="row g-4">
      <div className="col-md-7">
        <h2 className="mb-3">Your bag</h2>
        {cart.map(({ product, qty }, index) => (
          <div key={index} className="d-flex align-items-center gap-3 bg-white border rounded-3 p-2 mb-2">
            <span style={{ fontSize: 34 }}>{product.emoji}</span>
            <div className="flex-grow-1"><b>{product.name}</b><div className="small text-secondary">{rs(product.price)}</div></div>
            <div className="btn-group btn-group-sm">
              <button type="button" className="btn btn-outline-secondary" onClick={() => setQty(index, qty - 1)}>−</button>
              <span className="btn btn-light disabled">{qty}</span>
              <button type="button" className="btn btn-outline-secondary" disabled={qty >= product.stock} onClick={() => setQty(index, qty + 1)}>+</button>
            </div>
          </div>
        ))}
        <h4 className="mt-3">Total: {rs(total)}</h4>
      </div>
      <form className="col-md-5" onSubmit={place}>
        <div className="bg-white border rounded-4 p-3">
          <h3 className="h4">Delivery details</h3>
          <input className="form-control mb-2" placeholder="Full name" value={f.name} onChange={set('name')} />
          <input className="form-control mb-2" placeholder="Phone (10 digits)" maxLength="10" value={f.phone} onChange={set('phone')} />
          <input className="form-control mb-2" placeholder="Address" value={f.address} onChange={set('address')} />
          <input className="form-control mb-2" placeholder="PIN code" maxLength="6" value={f.pin} onChange={set('pin')} />
          <select className="form-select mb-2" value={f.payment} onChange={set('payment')}><option>Cash on delivery</option><option>UPI on delivery</option></select>
          {err && <div className="text-danger small mb-2">{err}</div>}
          <button className="btn btn-brand w-100">{user ? 'Place order' : 'Log in to order'}</button>
        </div>
      </form>
    </div>
  );
}
