import { useEffect, useMemo, useState } from 'react';
import { api, rs } from '../api.js';

const categories = ['Electronics', 'Mobiles', 'Fashion', 'Home', 'Beauty', 'Appliances', 'Sports', 'Grocery', 'Kitchen', 'Clothing', 'Bags'];
const statuses = ['All', 'Pending', 'Shipped', 'Delivered'];
const blankProduct = { name: '', price: '', stock: '', category: 'Home', description: '', image: '', imagePublicId: '', emoji: '🎁', color: '#d7dcf5' };
const blankBanner = { title: '', image: '', imagePublicId: '', link: '', order: '0', active: true };
const dateLabel = (value) => new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value));
const apiBase = import.meta.env.VITE_API_URL;

export default function Admin() {
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [productForm, setProductForm] = useState(blankProduct);
  const [editingProduct, setEditingProduct] = useState(null);
  const [bannerForm, setBannerForm] = useState(blankBanner);
  const [editingBanner, setEditingBanner] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    try {
      const [o, p, b] = await Promise.all([api('/orders'), api('/products'), api('/banners')]);
      setOrders(o);
      setProducts(p);
      setBanners(b);
      setSelectedOrder((current) => (current ? o.find((item) => item._id === current._id) || null : null));
    } catch (e) { setErr(e.message); }
  };
  useEffect(() => { load(); }, []);

  const visibleOrders = useMemo(() => orders.filter((o) => {
    const text = `${o._id} ${o.user?.name || ''} ${o.user?.email || ''}`.toLowerCase();
    return (statusFilter === 'All' || o.status === statusFilter) && (!search || text.includes(search.toLowerCase()));
  }), [orders, statusFilter, search]);

  const uploadImage = async (file) => {
    if (!file) return null;
    const body = new FormData();
    body.append('image', file);
    const res = await fetch(`${apiBase}/api/uploads`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      body,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || 'Upload failed');
    return data;
  };

  const onImagePick = async (event, target) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const data = await uploadImage(file);
      if (target === 'product') setProductForm((f) => ({ ...f, image: data.url, imagePublicId: data.publicId }));
      else setBannerForm((f) => ({ ...f, image: data.url, imagePublicId: data.publicId }));
      setErr('');
    } catch (e) { setErr(e.message); } finally { setUploading(false); }
  };

  const setStatus = async (id, status) => {
    setBusy(true);
    try { await api(`/orders/${id}/status`, { method: 'PUT', body: { status } }); await load(); }
    catch (e) { setErr(e.message); } finally { setBusy(false); }
  };

  const saveProduct = async (e) => {
    e.preventDefault();
    if (productForm.name.trim().length < 2 || !(Number(productForm.price) > 0) || productForm.stock === '' || Number(productForm.stock) < 0)
      return setErr('Fill in a name, a price above 0 and the stock count.');
    setBusy(true);
    try {
      const payload = { ...productForm, price: Number(productForm.price), stock: Number(productForm.stock) };
      if (editingProduct) await api(`/products/${editingProduct._id}`, { method: 'PUT', body: payload });
      else await api('/products', { method: 'POST', body: payload });
      setProductForm(blankProduct);
      setEditingProduct(null);
      setErr('');
      await load();
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  };

  const saveBanner = async (e) => {
    e.preventDefault();
    if (bannerForm.title.trim().length < 2 || !bannerForm.image.trim()) return setErr('Add a title and an image.');
    setBusy(true);
    try {
      const payload = { ...bannerForm, order: Number(bannerForm.order || 0), active: bannerForm.active === true || bannerForm.active === 'true' };
      if (editingBanner) await api(`/banners/${editingBanner._id}`, { method: 'PUT', body: payload });
      else await api('/banners', { method: 'POST', body: payload });
      setBannerForm(blankBanner);
      setEditingBanner(null);
      setErr('');
      await load();
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  };

  const remove = async (id, kind) => {
    if (!window.confirm(kind === 'banner' ? 'Remove this banner?' : 'Remove this product from the catalogue?')) return;
    setBusy(true);
    try {
      if (kind === 'banner') await api('/banners/' + id, { method: 'DELETE' });
      else await api('/products/' + id, { method: 'DELETE' });
      setErr('');
      await load();
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  };

  const editProduct = (p) => {
    setEditingProduct(p);
    setProductForm({ name: p.name, price: p.price, stock: p.stock, category: p.category, description: p.description || '', image: p.image || '', imagePublicId: p.imagePublicId || '', emoji: p.emoji || '🎁', color: p.color || '#d7dcf5' });
    setTab('products');
    setErr('');
  };

  const editBanner = (b) => {
    setEditingBanner(b);
    setBannerForm({ title: b.title, image: b.image, imagePublicId: b.imagePublicId || '', link: b.link || '', order: b.order, active: b.active });
    setTab('banners');
    setErr('');
  };

  const revenue = orders.reduce((total, order) => total + order.total, 0);
  const pending = orders.filter((o) => o.status === 'Pending').length;
  const shipped = orders.filter((o) => o.status === 'Shipped').length;
  const delivered = orders.filter((o) => o.status === 'Delivered').length;

  return (
    <div className="admin-dashboard">
      <div className="admin-heading">
        <div><span className="section-kicker">VEYRA STUDIO / ADMIN</span><h1>Admin dashboard</h1><p>Add, edit and remove products and banners with live Cloudinary images.</p></div>
        <button className="admin-refresh" onClick={load}>↻ Refresh</button>
      </div>
      {err && <div className="admin-alert">{err}<button onClick={() => setErr('')}>×</button></div>}
      <div className="admin-metrics">
        <div><span>Total orders</span><strong>{orders.length}</strong><small>All time</small></div>
        <div><span>Revenue</span><strong>{rs(revenue)}</strong><small>Across all orders</small></div>
        <div><span>Needs action</span><strong>{pending}</strong><small>Pending orders</small></div>
        <div><span>Fulfilled</span><strong>{delivered}</strong><small>{shipped} currently shipping</small></div>
      </div>
      <div className="admin-tabs">
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>Orders <b>{orders.length}</b></button>
        <button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>Products <b>{products.length}</b></button>
        <button className={tab === 'banners' ? 'active' : ''} onClick={() => setTab('banners')}>Banners <b>{banners.length}</b></button>
      </div>

      {tab === 'orders' && <section className="admin-panel">
        <div className="admin-panel-head"><div><span className="section-kicker">FULFILMENT QUEUE</span><h2>Recent orders</h2></div>
          <div className="admin-tools"><input placeholder="Search orders" value={search} onChange={(e) => setSearch(e.target.value)} />
            {statuses.map((status) => <button key={status} className={statusFilter === status ? 'active' : ''} onClick={() => setStatusFilter(status)}>{status}</button>)}
          </div>
        </div>
        <div className="admin-order-list">
          {visibleOrders.map((order) => (
            <article className={`admin-order-row ${selectedOrder?._id === order._id ? 'selected' : ''}`} key={order._id} onClick={() => setSelectedOrder(order)}>
              <div className="order-number"><span>Order</span><strong>#{order._id.slice(-6).toUpperCase()}</strong><small>{dateLabel(order.createdAt)}</small></div>
              <div className="order-customer"><strong>{order.user?.name || 'Customer'}</strong><small>{order.user?.email || 'Guest checkout'}</small></div>
              <div className="order-items"><strong>{order.items?.reduce((n, item) => n + item.qty, 0) || 0} items</strong><small>{order.payment || 'Cash on delivery'}</small></div>
              <strong className="order-total">{rs(order.total)}</strong>
              <select value={order.status} disabled={busy} onClick={(e) => e.stopPropagation()} onChange={(e) => setStatus(order._id, e.target.value)}>{statuses.slice(1).map((status) => <option key={status}>{status}</option>)}</select>
              <span className="order-chevron">→</span>
            </article>
          ))}
          {!visibleOrders.length && <div className="admin-empty">No orders match this view.</div>}
        </div>
      </section>}

      {tab === 'products' && <section className="admin-panel">
        <div className="admin-panel-head"><div><span className="section-kicker">CATALOGUE</span><h2>Product inventory</h2></div><span className="admin-muted">{products.length} products in store</span></div>
        <div className="admin-product-grid">
          {products.map((product) => (
            <article key={product._id} className="admin-product-card">
              <div className="admin-product-image" style={{ background: product.color }}>{product.image ? <img src={product.image} alt="" /> : <span>{product.emoji}</span>}</div>
              <div><span>{product.category}</span><h3>{product.name}</h3><p>{rs(product.price)} · <b className={product.stock <= 3 ? 'low-stock' : ''}>{product.stock} in stock</b></p>
                <button onClick={() => editProduct(product)}>Edit</button> <button onClick={() => remove(product._id, 'product')}>Remove product</button>
              </div>
            </article>
          ))}
        </div>
        <form onSubmit={saveProduct} className="admin-add-product">
          <div><span className="section-kicker">{editingProduct ? 'EDIT PRODUCT' : 'NEW PRODUCT'}</span><h2>{editingProduct ? 'Update item' : 'Add to catalogue'}</h2></div>
          <input placeholder="Product name" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} />
          <input type="number" placeholder="Price" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} />
          <input type="number" placeholder="Stock" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })} />
          <select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <input className="wide-input" placeholder="Short description" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} />
          <label className="admin-upload">
            {uploading ? 'Uploading...' : 'Upload image'}
            <input type="file" accept="image/*" disabled={uploading} onChange={(e) => onImagePick(e, 'product')} />
          </label>
          {productForm.image && <div className="admin-upload-preview"><img src={productForm.image} alt="Preview" /></div>}
          <button disabled={busy || uploading}>{editingProduct ? 'Save changes ↗' : 'Add product ↗'}</button>
        </form>
      </section>}

      {tab === 'banners' && <section className="admin-panel">
        <div className="admin-panel-head"><div><span className="section-kicker">HOMEPAGE BANNERS</span><h2>Banner carousel</h2></div><span className="admin-muted">{banners.length} banners</span></div>
        <div className="admin-banner-grid">
          {banners.map((banner) => (
            <article key={banner._id} className="admin-banner-card">
              <img src={banner.image} alt="" />
              <div><h3>{banner.title}</h3><p>{banner.link || 'No link'} · order {banner.order} · {banner.active ? 'Active' : 'Hidden'}</p>
                <button onClick={() => editBanner(banner)}>Edit</button> <button onClick={() => remove(banner._id, 'banner')}>Remove</button>
              </div>
            </article>
          ))}
        </div>
        <form onSubmit={saveBanner} className="admin-add-product">
          <div><span className="section-kicker">{editingBanner ? 'EDIT BANNER' : 'NEW BANNER'}</span><h2>{editingBanner ? 'Update banner' : 'Add homepage banner'}</h2></div>
          <input placeholder="Banner title" value={bannerForm.title} onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })} />
          <input placeholder="Image URL (or upload below)" value={bannerForm.image} onChange={(e) => setBannerForm({ ...bannerForm, image: e.target.value })} />
          <input placeholder="Link (optional)" value={bannerForm.link} onChange={(e) => setBannerForm({ ...bannerForm, link: e.target.value })} />
          <input type="number" placeholder="Order" value={bannerForm.order} onChange={(e) => setBannerForm({ ...bannerForm, order: e.target.value })} />
          <label className="admin-check"><input type="checkbox" checked={bannerForm.active} onChange={(e) => setBannerForm({ ...bannerForm, active: e.target.checked })} /> Active</label>
          <label className="admin-upload">
            {uploading ? 'Uploading...' : 'Upload image'}
            <input type="file" accept="image/*" disabled={uploading} onChange={(e) => onImagePick(e, 'banner')} />
          </label>
          {bannerForm.image && <div className="admin-upload-preview"><img src={bannerForm.image} alt="Preview" /></div>}
          <button disabled={busy || uploading}>{editingBanner ? 'Save changes ↗' : 'Add banner ↗'}</button>
        </form>
      </section>}

      {selectedOrder && <aside className="order-detail">
        <button className="detail-close" onClick={() => setSelectedOrder(null)}>×</button>
        <span className="section-kicker">ORDER DETAILS</span><h2>#{selectedOrder._id.slice(-6).toUpperCase()}</h2>
        <p className="detail-date">Placed {dateLabel(selectedOrder.createdAt)}</p>
        <div className={`detail-status ${selectedOrder.status.toLowerCase()}`}>{selectedOrder.status}</div>
        <div className="detail-block"><span>Customer</span><strong>{selectedOrder.user?.name || 'Customer'}</strong><small>{selectedOrder.user?.email}</small></div>
        <div className="detail-block"><span>Delivery address</span><strong>{selectedOrder.shipping?.name}</strong><small>{selectedOrder.shipping?.address}, {selectedOrder.shipping?.pin}<br />{selectedOrder.shipping?.phone}</small></div>
        <div className="detail-block"><span>Items</span>{selectedOrder.items?.map((item) => <div className="detail-item" key={item.name}><span>{item.qty} × {item.name}</span><b>{rs(item.price * item.qty)}</b></div>)}</div>
        <div className="detail-total"><span>Total</span><strong>{rs(selectedOrder.total)}</strong></div>
      </aside>}
    </div>
  );
}