import { useEffect, useState } from 'react';
import { api, rs } from '../api.js';

export default function Orders() {
  const [orders, setOrders] = useState(null);
  useEffect(() => { api('/orders/my').then(setOrders).catch(() => setOrders([])); }, []);
  if (!orders) return <p>Loading…</p>;
  return (
    <>
      <h2 className="mb-3">Your orders</h2>
      {!orders.length && <p className="text-secondary">No orders yet. Your first one will show up here.</p>}
      {orders.map((o) => (
        <div key={o._id} className="bg-white border rounded-3 p-3 mb-3">
          <div className="d-flex justify-content-between"><b>#{o._id.slice(-6).toUpperCase()}</b><span className="badge text-bg-warning">{o.status}</span></div>
          <div className="small text-secondary mb-1">{new Date(o.createdAt).toLocaleDateString('en-IN')} · {o.payment}</div>
          {o.items.map((i, k) => <div key={k}>{i.name} × {i.qty}</div>)}
          <div className="fw-bold mt-1">{rs(o.total)}</div>
        </div>
      ))}
    </>
  );
}
