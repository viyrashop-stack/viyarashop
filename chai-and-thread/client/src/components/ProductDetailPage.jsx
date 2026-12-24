import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { rs } from '../api.js';

export default function ProductDetailPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    product: _, addToCart, toggleWishlist, isWishlisted, setOpenCart, setOpenCheckout, setOpenContact,
  } = useApp();

  const product = location.state?.product || null;

  const [qty, setQtyLocal] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(new Set());

  const faqs = [
    { q: 'Is Cash on Delivery available?', a: 'Yes. Cash on Delivery is available for most pin codes across India. You can pay in cash when your order is delivered.' },
    { q: 'What is covered under the 1-year Veyra warranty?', a: 'The 1-year brand warranty covers manufacturing defects and hardware malfunctions under normal use. Accidental damage and liquid damage are not covered.' },
    { q: 'How fast is shipping across India?', a: 'In-stock items ship within 24 hours. Most orders arrive within 3–7 business days depending on your location.' },
    { q: 'Can I return or replace the product?', a: 'Yes. Eligible items can be returned or replaced within 7 days of delivery, provided the product is in original condition with packaging.' },
    { q: 'Do you offer No-Cost EMI?', a: 'Yes. No-Cost EMI is available on major credit cards and select debit cards. EMI starts from ₹666/month on this product.' },
  ];

  const variants = [
    { label: 'Standard Edition', price: product?.price ?? 0 },
    { label: 'Pro Combo', price: Math.round((product?.price ?? 0) * 1.12) },
  ];
  const colors = [
    { name: 'Titanium Black', hex: '#111111' },
    { name: 'Desert Gold', hex: '#F5B301' },
    { name: 'Crimson Red', hex: '#C53030' },
    { name: 'Silver', hex: '#E5E7EB' },
  ];
  const images = product?.image
    ? [
        product.image,
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
      ]
    : [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
      ];

  useEffect(() => { setQtyLocal(1); }, [product]);

  const price = product?.price ?? 0;
  const mrp = product?.mrp ?? Math.round(price * 1.18);
  const discount = product?.discount ?? Math.max(0, Math.round((1 - price / mrp) * 100));
  const emi = Math.round(price / 42);
  const idKey = product?._id ?? product?.id ?? 'pdp';
  const wishlisted = isWishlisted(product);

  const handleAddToCart = (e) => {
    if (e) e.stopPropagation();
    addToCart({ ...product, _id: idKey, stock: 99 }, { qty, color: selectedColor, variant: selectedVariant });
    setOpenCart(true);
  };

  const handleBuyNow = (e) => {
    if (e) e.stopPropagation();
    addToCart({ ...product, _id: idKey, stock: 99 }, { qty: 1, color: selectedColor, variant: selectedVariant });
    setOpenCheckout(true);
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const toggleFaq = (q) => {
    const next = new Set(openFaq);
    if (next.has(q)) next.delete(q);
    else next.add(q);
    setOpenFaq(next);
  };

  const backHome = () => { navigate('/', { replace: true }); };

  if (!product) {
    return (
      <section className="pdp-section" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <Link to="/" className="pdp-back" onClick={(e) => { e.preventDefault(); backHome(); }}>← Back to Home</Link>
          <h2 style={{ color: '#111111', marginTop: 16 }}>Product not found</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="pdp-section">
      <Link to="/" className="pdp-back" onClick={(e) => { e.preventDefault(); backHome(); }}>
        ← Back to Home
      </Link>

      <div className="pdp-container">
        <div className="pdp-hero">
          <div className="pdp-gallery">
            <div className="pdp-main-image" style={{ background: '#F7F7F8' }}>
              <img src={images[0]} alt={product.name} />
            </div>
            <div className="pdp-thumbnails">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`pdp-thumb ${i === 0 ? 'active' : ''}`}
                  onClick={() => { }}
                  style={{ borderImage: `url(${img}) 30 / 4px round` }}
                >
                  <img src={img} alt={`thumb ${i}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-buy-box">
            <div className="pdp-top-row">
              <span className="pdp-rating-pill">★ {product.rating ?? 4.9} | 240+ Reviews</span>
              <div className="pdp-actions-row">
                <button className="pdp-icon-btn" aria-label="Share">↗</button>
                <button
                  className={`pdp-icon-btn pdp-wish-btn ${wishlisted ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  {wishlisted ? '♥' : '♡'}
                </button>
              </div>
            </div>

            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-subtitle">{product.category} • {product.feature}</p>

            <div className="pdp-price-row">
              <span className="pdp-price">₹{price.toLocaleString('en-IN')}</span>
              <span className="pdp-mrp">₹{mrp.toLocaleString('en-IN')}</span>
              <span className="pdp-discount">{discount}% OFF</span>
            </div>
            <span className="pdp-tax">(Incl. of all taxes)</span>

            <div className="pdp-emi-banner">
              <span className="pdp-emi-text">Pay ₹{emi}/month via No-Cost EMI</span>
              <button className="pdp-emi-btn">Check EMI Plans</button>
            </div>

            <div className="pdp-stock">
              <span className="pdp-stock-dot"></span>
              <span className="pdp-stock-text">In Stock — Ships within 24 hours</span>
              <span className="pdp-viewers">18 people viewing this right now</span>
            </div>

            <div className="pdp-variants">
              <span className="pdp-variant-label">Choose Edition</span>
              <div className="pdp-variant-pills">
                {variants.map((v) => (
                  <button
                    key={v.label}
                    className={`pdp-variant-pill ${selectedVariant === v.label ? 'active' : ''}`}
                    onClick={() => setSelectedVariant(v.label)}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-colors">
              <span className="pdp-variant-label">Choose Color</span>
              <div className="pdp-color-swatches">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    className={`pdp-color-swatch ${selectedColor === c.name ? 'active' : ''}`}
                    style={{ backgroundColor: c.hex }}
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            <div className="pdp-coupon">
              <span className="pdp-coupon-text">Use Code VEYRA10 for extra 10% OFF at checkout</span>
              <button className="pdp-copy-btn" onClick={handleCopy}>{copied ? 'Copied! ✓' : 'Copy'}</button>
            </div>

            <div className="pdp-dual-actions">
              <button className="pdp-add-to-cart" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button className="pdp-buy-now" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>

            <div className="pdp-trust">
              <span className="pdp-trust-icon">✓</span>
              <span className="pdp-trust-text">100% Secure Checkout</span>
            </div>

            <div className="pdp-payment-icons">
              {['UPI', 'Visa', 'Mastercard', 'RuPay'].map((p) => (
                <span key={p} className="pdp-payment-pill">{p}</span>
              ))}
            </div>

            <button className="pdp-contact-btn" onClick={() => setOpenContact(true)} style={{ marginTop: 10, width: '100%', textAlign: 'left' }}>
              Contact Us
            </button>
          </div>
        </div>

        <div className="pdp-feature-banner">
          <div className="pdp-feature-image">
            <img src={images[images.length - 1]} alt={product.name} />
          </div>
          <div className="pdp-feature-copy">
            <span className="pdp-feature-kicker">Engineered for Excellence</span>
            <h2 className="pdp-feature-title">{product.name}</h2>
            <p className="pdp-feature-text">{product.feature} — precision-built for flagship performance, all-day endurance, and seamless connectivity. Veyra quality, inside and out.</p>
          </div>
        </div>

        <div className="pdp-trust-bar">
          {[
            { icon: '✦', title: '1 Year Brand Warranty', text: 'Manufacturer backed' },
            { icon: '↺', title: '7-Day Easy Replacement', text: 'No questions asked' },
            { icon: '✈', title: 'Free Express Delivery', text: 'Ships within 24h' },
            { icon: '☎', title: '24/7 Veyra Support', text: 'Real people helping' },
          ].map((t) => (
            <div key={t.title} className="pdp-trust-item">
              <span className="pdp-trust-item-icon">{t.icon}</span>
              <div>
                <div className="pdp-trust-item-title">{t.title}</div>
                <div className="pdp-trust-item-text">{t.text}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="pdp-specs">
          <h2 className="pdp-section-title">Specifications</h2>
          <div className="pdp-spec-table">
            <div className="pdp-spec-row"><span>Brand</span><span>Veyra</span></div>
            <div className="pdp-spec-row"><span>Model</span>{product.name}</div>
            <div className="pdp-spec-row"><span>Category</span>{product.category}</div>
            <div className="pdp-spec-row"><span>Key Feature</span>{product.feature}</div>
            <div className="pdp-spec-row"><span>Battery / Power</span>All-day battery with fast charging</div>
            <div className="pdp-spec-row"><span>Connectivity</span>Wi-Fi, Bluetooth 5.3, NFC</div>
            <div className="pdp-spec-row"><span>Box Contents</span>Product, charging cable, warranty card, quick-start guide</div>
            <div className="pdp-spec-row"><span>Warranty</span>1 year manufacturer warranty</div>
          </div>
        </div>

        <div className="pdp-description">
          <h2 className="pdp-section-title">Product Overview</h2>
          <p className="pdp-description-text">
            {product.name} brings {product.feature.toLowerCase()} to a flagship design built for everyday excellence. Whether you are upgrading your setup or buying your first {product.category.toLowerCase()}, this device delivers refined performance, a premium finish, and the reliability Veyra is known for.
          </p>
          <p className="pdp-description-text">
            Engineered with attention to detail, it combines a durable build with intuitive controls and long-lasting power. Backed by a 1-year brand warranty and 7-day easy replacement, you can shop with confidence.
          </p>
        </div>

        <div className="pdp-faq">
          <h2 className="pdp-section-title">Frequently Asked Questions</h2>
          <div className="pdp-faq-list">
            {faqs.map((f) => (
              <div key={f.q} className="pdp-faq-item">
                <button className="pdp-faq-question" onClick={() => toggleFaq(f.q)} aria-expanded={openFaq.has(f.q)}>
                  {f.q}
                  <span className="pdp-faq-arrow">{openFaq.has(f.q) ? '−' : '+'}</span>
                </button>
                {openFaq.has(f.q) && <p className="pdp-faq-answer">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pdp-sticky-bar">
        <div className="pdp-sticky-thumb">
          <img src={images[0]} alt={product.name} />
        </div>
        <div className="pdp-sticky-info">
          <span className="pdp-sticky-title">{product.name}</span>
          <span className="pdp-sticky-price">₹{price.toLocaleString('en-IN')}</span>
        </div>
        <div className="pdp-sticky-qty">
          <button className="pdp-qty-btn" onClick={() => setQtyLocal((q) => Math.max(1, q - 1))}>−</button>
          <span className="pdp-qty-val">{qty}</span>
          <button className="pdp-qty-btn" onClick={() => setQtyLocal((q) => q + 1)}>+</button>
        </div>
        <button className="pdp-sticky-add" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </section>
  );
}
