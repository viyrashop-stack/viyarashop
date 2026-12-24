import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

const products = [
  {
    id: 1,
    _id: 'fp-1',
    name: 'Titanium Smartwatch Pro',
    category: 'Smartwatch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    price: 27990,
    mrp: 59990,
    discount: 53,
    rating: 4.9,
    feature: 'AMOLED Always-On',
    badge: 'BESTSELLER',
    colors: ['#111111', '#F5B301', '#C5C5C5'],
    emi: 'EMI from ₹1,166/mo',
  },
  {
    id: 2,
    _id: 'fp-2',
    name: '5G Flagship Smartphone',
    category: 'Mobile Phone',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    price: 74999,
    mrp: 89999,
    discount: 17,
    rating: 4.8,
    feature: '4K Gimbal Camera',
    badge: 'LIMITED',
    colors: ['#111111', '#F5B301', '#EDEDED'],
    emi: 'EMI from ₹3,125/mo',
  },
  {
    id: 3,
    _id: 'fp-3',
    name: 'Next-Gen Gaming Console',
    category: 'Gaming Console',
    image: 'https://images.unsplash.com/photo-1606144042614-234e3d29c674?auto=format&fit=crop&w=600&q=80',
    price: 49990,
    mrp: 54990,
    discount: 9,
    rating: 4.7,
    feature: 'Ray-Traced 4K',
    badge: 'BESTSELLER',
    colors: ['#111111', '#FFFFFF', '#C5C5C5'],
    emi: 'EMI from ₹2,083/mo',
  },
  {
    id: 4,
    _id: 'fp-4',
    name: '4K Cinema Drone',
    category: '4K Drone',
    image: 'https://images.unsplash.com/photo-1507832456680-789b8ba411d7?auto=format&fit=crop&w=600&q=80',
    price: 124990,
    mrp: 149990,
    discount: 17,
    rating: 4.9,
    feature: '3-Axis Gimbal',
    badge: 'LIMITED',
    colors: ['#111111', '#F5B301', '#8B8B8B'],
    emi: 'EMI from ₹5,208/mo',
  },
  {
    id: 5,
    _id: 'fp-5',
    name: 'Analogue Chronograph Watch',
    category: 'Analogue Watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    price: 18990,
    mrp: 24990,
    discount: 24,
    rating: 4.6,
    feature: 'Sapphire Crystal',
    badge: 'BESTSELLER',
    colors: ['#111111', '#F5B301', '#C5C5C5'],
    emi: 'EMI from ₹791/mo',
  },
  {
    id: 6,
    _id: 'fp-6',
    name: '4K Ultra Mini Projector',
    category: 'Mini Projector',
    image: 'https://images.unsplash.com/photo-1585501712957-8b879a45d41e?auto=format&fit=crop&w=600&q=80',
    price: 34990,
    mrp: 44990,
    discount: 22,
    rating: 4.5,
    feature: 'Dolby Audio',
    badge: 'LIMITED',
    colors: ['#111111', '#F5B301', '#FFFFFF'],
    emi: 'EMI from ₹1,458/mo',
  },
  {
    id: 7,
    _id: 'fp-7',
    name: 'Handheld 3-Axis Gimbal',
    category: 'Handheld Gimbal',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80',
    price: 15990,
    mrp: 19990,
    discount: 20,
    rating: 4.7,
    feature: 'AI Tracking',
    badge: 'BESTSELLER',
    colors: ['#111111', '#F5B301', '#8B8B8B'],
    emi: 'EMI from ₹666/mo',
  },
  {
    id: 8,
    _id: 'fp-8',
    name: 'Mirrorless Pro Camera',
    category: 'Mirrorless Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b2440326?auto=format&fit=crop&w=600&q=80',
    price: 169990,
    mrp: 189990,
    discount: 11,
    rating: 4.9,
    feature: 'Full-Frame Sensor',
    badge: 'LIMITED',
    colors: ['#111111', '#F5B301', '#C5C5C5'],
    emi: 'EMI from ₹7,083/mo',
  },
  {
    id: 9,
    _id: 'fp-9',
    name: 'Liquid Retina Tablet',
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
    price: 54990,
    mrp: 59990,
    discount: 8,
    rating: 4.6,
    feature: 'M2 Chip',
    badge: 'BESTSELLER',
    colors: ['#111111', '#F5B301', '#EDEDED'],
    emi: 'EMI from ₹2,291/mo',
  },
  {
    id: 10,
    _id: 'fp-10',
    name: 'ANC Wireless Earbuds',
    category: 'ANC Earbuds',
    image: 'https://images.unsplash.com/photo-1572569511253-d78d979170a2?auto=format&fit=crop&w=600&q=80',
    price: 12990,
    mrp: 19990,
    discount: 35,
    rating: 4.8,
    feature: 'Active Noise Cancel',
    badge: 'LIMITED',
    colors: ['#111111', '#F5B301', '#FFFFFF'],
    emi: 'EMI from ₹541/mo',
  },
];

export default function FlagshipProductGrid() {
  const [activeSlide, setActiveSlide] = useState(0);
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, setOpenCart } = useApp();

  const totalSlides = Math.ceil(products.length / 5);

  const prev = () => setActiveSlide((s) => (s === 0 ? totalSlides - 1 : s - 1));
  const next = () => setActiveSlide((s) => (s === totalSlides - 1 ? 0 : s + 1));

  const visible = products.slice(activeSlide * 5, activeSlide * 5 + 5);

  const openProduct = (p) => {
    navigate('/product', { state: { product: p } });
  };

  const handleAddBag = (e, p) => {
    e.stopPropagation();
    addToCart({ ...p, stock: 99 });
    setOpenCart(true);
  };

  return (
    <section className="flagship-section">
      <div className="flagship-container">
        <div className="flagship-header">
          <div className="flagship-controls">
            <button className="flagship-arrow flagship-prev" onClick={prev} aria-label="Previous">
              <span className="arrow-icon">&#10094;</span>
            </button>
            <div className="flagship-pagination">
              {Array.from({ length: totalSlides }, (_, i) => (
                <button
                  key={i}
                  className={`flagship-dot ${i === activeSlide ? 'active' : ''}`}
                  onClick={() => setActiveSlide(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
            <button className="flagship-arrow flagship-next" onClick={next} aria-label="Next">
              <span className="arrow-icon">&#10095;</span>
            </button>
          </div>
          <div className="flagship-hero">
            <span className="flagship-eyebrow">CURATED FLAGSHIPS</span>
            <h2 className="flagship-title">Trending Tech</h2>
          </div>
        </div>

        <div className="flagship-grid">
          {visible.map((p) => (
            <article key={p.id} className="flagship-card" onClick={() => openProduct(p)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && openProduct(p)} style={{ cursor: 'pointer' }}>
              <div className="flagship-image-stage">
                <button className={`flagship-wishlist ${isWishlisted(p) ? 'active' : ''}`} aria-label={isWishlisted(p) ? 'Remove from wishlist' : 'Add to wishlist'} onClick={(e) => { e.stopPropagation(); toggleWishlist(p); }}>
                  {isWishlisted(p) ? '♥' : '♡'}
                </button>
                <span className="flagship-badge">{p.badge}</span>
                <img src={p.image} alt={p.name} className="flagship-product-img" loading="lazy" />
              </div>
              <div className="flagship-strip">
                <span className="flagship-feature">{p.feature}</span>
                <div className="flagship-rating">
                  <span className="flagship-star">&#9733;</span>
                  <span className="flagship-score">{p.rating}</span>
                </div>
              </div>
              <div className="flagship-body">
                <div className="flagship-colors">
                  {p.colors.map((c, i) => (
                    <span key={i} className="flagship-color-dot" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <h3 className="flagship-title-product">{p.name}</h3>
                <div className="flagship-price-row">
                  <span className="flagship-price">₹{p.price.toLocaleString('en-IN')}</span>
                  <span className="flagship-mrp">₹{p.mrp.toLocaleString('en-IN')}</span>
                  <span className="flagship-discount">{p.discount}% OFF</span>
                </div>
                <div className="flagship-action-row">
                  <span className="flagship-emi">{p.emi}</span>
                  <span className="flagship-emi-pill">Buy on EMI</span>
                </div>
                <button className="flagship-add-to-bag" onClick={(e) => handleAddBag(e, p)}>
                  Add to Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
