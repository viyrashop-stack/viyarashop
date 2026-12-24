import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api.js';
import FlagshipProductGrid from '../components/FlagshipProductGrid.jsx';

const fallbackProducts = [
  { _id: 'fallback-headphones', name: 'Noise Cancelling Headphones', category: 'Electronics', price: 3499, stock: 18, originalPrice: 4999, description: 'Wireless over-ear headphones with a 40-hour battery.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=640&q=75', color: '#e9e9e5' },
  { _id: 'fallback-phone', name: '5G Android Smartphone', category: 'Mobiles', price: 18999, stock: 12, originalPrice: 22999, description: '128GB storage, 50MP camera and all-day battery.', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=640&q=75', color: '#e2e5e7' },
  { _id: 'fallback-tote', name: 'Hand-block Tote', category: 'Fashion', price: 649, stock: 14, originalPrice: 899, description: 'Printed cotton tote for everyday use.', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=640&q=75', color: '#eee5d7' },
  { _id: 'fallback-airfryer', name: 'Air Fryer 4.2L', category: 'Appliances', price: 4499, stock: 9, originalPrice: 5999, description: 'Digital air fryer for faster, low-oil cooking.', image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=640&q=75', color: '#e5e1d8' },
  { _id: 'fallback-shirt', name: 'Slim Fit Cotton Shirt', category: 'Fashion', price: 899, stock: 24, originalPrice: 1299, description: 'Comfortable all-day cotton shirt in a regular fit.', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=640&q=75', color: '#e2e7df' },
  { _id: 'fallback-lamp', name: 'Soft Glow Table Lamp', category: 'Home', price: 1299, stock: 20, originalPrice: 1799, description: 'Warm ambient light for desks, side tables and shelves.', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=640&q=75', color: '#e9e1d7' },
  { _id: 'fallback-sneakers', name: 'Everyday Running Sneakers', category: 'Sports', price: 1499, stock: 16, originalPrice: 2199, description: 'Lightweight trainers with cushioned soles.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=640&q=75', color: '#e8ded7' },
  { _id: 'fallback-serum', name: 'Vitamin C Face Serum', category: 'Beauty', price: 599, stock: 28, originalPrice: 899, description: 'Brightening daily serum for clearer-looking skin.', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=640&q=75', color: '#f0dfd4' },
  { _id: 'fallback-coffee', name: 'Premium Coffee Beans 1kg', category: 'Grocery', price: 749, stock: 22, originalPrice: 999, description: 'Medium roast whole beans with chocolate notes.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=640&q=75', color: '#e3d5c6' },
  { _id: 'fallback-yogamat', name: 'Yoga Mat 6mm', category: 'Sports', price: 699, stock: 32, originalPrice: 999, description: 'Non-slip exercise mat with a carry strap.', image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=640&q=75', color: '#d6e1e1' },
  { _id: 'fallback-bedsheet', name: 'Cotton Bedsheet Set', category: 'Home', price: 1299, stock: 20, originalPrice: 1899, description: 'Double bedsheet set with two matching pillow covers.', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=640&q=75', color: '#dce5df' },
  { _id: 'fallback-speaker', name: 'Pocket Bluetooth Speaker', category: 'Electronics', price: 1199, stock: 15, originalPrice: 1699, description: 'Compact wireless sound for kitchens, desks and weekends.', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=640&q=75', color: '#dedede' }
];

function getFallbackProducts(search, category, sort) {
  const query = search.trim().toLowerCase();
  return fallbackProducts
    .filter((product) => category === 'All' || product.category === category)
    .filter((product) => !query || `${product.name} ${product.description}`.toLowerCase().includes(query))
    .sort((a, b) => sort === 'price_asc' ? a.price - b.price : sort === 'price_desc' ? b.price - a.price : 0);
}

export default function Shop() {
  const [params] = useSearchParams();
  const urlSearch = params.get('search') || '';
  const urlCategory = params.get('category') || 'All';
  const [heroSlide, setHeroSlide] = useState(0);
  const [products, setProducts] = useState(() => getFallbackProducts(urlSearch, 'All', ''));
  const [search, setSearch] = useState(urlSearch);
  const [category, setCategory] = useState(urlCategory);
  const [sort, setSort] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [banners, setBanners] = useState([]);

  const heroSlides = [
    { kicker: 'YEAR END SALE / VEYRA', title: <>Sale Upto<br /><em>40% off</em></>, text: 'Thoughtful tech, everyday essentials and small upgrades at a better price for a limited time.', offer: '40% OFF', note: 'selected picks', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1440&q=78' },
    { kicker: 'THE WEEKEND EDIT / 02', title: <>Make room for<br /><em>better living.</em></>, text: 'Small home upgrades, warm details and useful objects that earn their place.', offer: 'New in', note: 'home & living', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1440&q=78' },
    { kicker: 'THE DAILY RESET / 03', title: <>Move through<br /><em>your day better.</em></>, text: 'Everyday gear for slower mornings, clearer desks and the plans after work.', offer: '20% off', note: 'selected essentials', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1440&q=78' }
  ];

  useEffect(() => { const timer = setInterval(() => setHeroSlide((current) => (current + 1) % heroSlides.length), 6000); return () => clearInterval(timer); }, []);

useEffect(() => {
    api('/banners').then(setBanners).catch(() => setBanners([]));
  }, []);

  useEffect(() => {
    setSearch(urlSearch);
  }, [urlSearch]);
  useEffect(() => { setCategory(urlCategory); }, [urlCategory]);

  useEffect(() => {
    // Keep the catalogue populated while the optional API is unavailable or loading.
    setProducts(getFallbackProducts(search, category, sort));
    setLoading(false);
    const t = setTimeout(() => {
      const qs = new URLSearchParams({ search, category, sort }).toString();
      api('/products?' + qs)
        .then((remoteProducts) => setProducts(remoteProducts.length ? remoteProducts : getFallbackProducts(search, category, sort)))
        .catch(() => { setProducts(getFallbackProducts(search, category, sort)); setError(''); })
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(t);
  }, [search, category, sort]);

  const categories = [
    ['All', 'All picks'], ['Electronics', 'Tech'], ['Mobiles', 'Phones'],
    ['Fashion', 'Fashion'], ['Home', 'Home'], ['Beauty', 'Beauty'],
    ['Appliances', 'Appliances'], ['Sports', 'Fitness'], ['Grocery', 'Pantry']
  ];

  const discovery = [
    ['Mobiles', 'Phones', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=560&q=76'],
    ['Fashion', 'Style edit', 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=560&q=76'],
    ['Home', 'Living', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=560&q=76'],
    ['Appliances', 'Kitchen', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=560&q=76']
  ];

  return (
    <>
      <section className="market-hero promo-hero" aria-label="Featured campaigns">
        <div className="hero-background-layer promo-hero-background" aria-hidden="true">
          {heroSlides.map((slide, index) => <div key={slide.kicker} className={`hero-slide promo-hero-slide ${index === heroSlide ? 'active' : ''}`} style={{ '--hero-image': `url('${slide.image}')` }} />)}
        </div>
        <div className="promo-ribbon promo-ribbon-one" aria-hidden="true"><span>Sale Upto 40% off</span><span>Sale Upto 40% off</span><span>Sale Upto 40% off</span></div>
        <div className="promo-ribbon promo-ribbon-two" aria-hidden="true"><span>Sale Upto 40% off</span><span>Sale Upto 40% off</span><span>Sale Upto 40% off</span></div>
        <div className="market-hero-copy">
          <span>{heroSlides[heroSlide].kicker}</span>
          <h1>{heroSlides[heroSlide].title}</h1>
          <p>{heroSlides[heroSlide].text}</p>
          <div className="hero-actions">
            <button onClick={() => document.querySelector('.catalogue')?.scrollIntoView({ behavior: 'smooth' })}>Explore the edit <span>↗</span></button>
            <button className="hero-text-button" onClick={() => setCategory('All')}>See all products</button>
          </div>
        </div>
        <div className="market-hero-products" aria-hidden="true">
          <div className="hero-sale-card"><small>LIMITED-TIME EDIT</small><strong>{heroSlides[heroSlide].offer}</strong><span>{heroSlides[heroSlide].note}</span></div>
        </div>
        <div className="hero-slider-controls"><button onClick={() => setHeroSlide((heroSlide - 1 + heroSlides.length) % heroSlides.length)} aria-label="Previous campaign">←</button>{heroSlides.map((slide, index) => <button key={slide.kicker} className={index === heroSlide ? 'active' : ''} onClick={() => setHeroSlide(index)} aria-label={`Show campaign ${index + 1}`} />)}<button onClick={() => setHeroSlide((heroSlide + 1) % heroSlides.length)} aria-label="Next campaign">→</button></div>
      </section>

      {banners.length > 0 && <section className="admin-banner-strip" aria-label="Homepage banners">
        {banners.map((banner) => <a key={banner._id} href={banner.link || '#'} className="admin-banner-strip-item">
          <img src={banner.image} alt={banner.title} loading="lazy" />
          <span>{banner.title}</span>
        </a>)}
      </section>}

      <FlagshipProductGrid />

      <section className="veyra-benefits" aria-label="Shopping benefits">
        <div><span>✦</span><p><b>Free shipping</b><small>On every order over ₹999</small></p></div>
        <div><span>↺</span><p><b>Easy returns</b><small>7 days, no awkward questions</small></p></div>
        <div><span>◇</span><p><b>Secure checkout</b><small>UPI, cards and cash on delivery</small></p></div>
        <div><span>✉</span><p><b>Here to help</b><small>Real people, real support</small></p></div>
      </section>

      <section className="price-picks">
        <div className="section-heading-row"><div><span className="section-kicker">FIND YOUR PRICE</span><h2>Good picks, whatever the budget.</h2></div><button onClick={() => setCategory('All')}>View all ↗</button></div>
        <div className="price-grid">
          {['Under ₹999', 'Under ₹2,499', 'Under ₹4,999', 'Worth the splurge'].map((label, index) => (
            <button key={label} onClick={() => document.querySelector('.catalogue')?.scrollIntoView({ behavior: 'smooth' })} className={`price-pick price-pick-${index + 1}`}><span>{label}</span><small>Shop now&nbsp; ↗</small></button>
          ))}
        </div>
      </section>

      <section className="editorial-note">
        <span className="section-kicker">WHY VEYRA</span>
        <h2>Everyday products,<br /><em>considered properly.</em></h2>
        <p>We look for useful details, honest value and things you’ll be glad to keep around. No noise. Just a better way to shop the everyday.</p>
      </section>

      <section className="veyra-faq" aria-label="Frequently asked questions">
        <div><span className="section-kicker">NEED TO KNOW</span><h2>Questions,<br /><em>answered.</em></h2></div>
        <div className="faq-list">
          <details><summary>Do you deliver across India?</summary><p>Yes. We deliver to serviceable pin codes across India with tracking updates.</p></details>
          <details><summary>How long does delivery take?</summary><p>Most orders arrive within 3–7 business days after dispatch.</p></details>
          <details><summary>Can I return an item?</summary><p>Eligible items can be returned within 7 days of delivery.</p></details>
        </div>
      </section>

      <section className="veyra-trust-band">
        <div><span>✦</span><b>Shop with confidence</b><p>Thoughtful products, clear pricing and dependable support.</p></div>
        <div><span>✓</span><b>Veyra verified</b><p>Every product is checked before it reaches our catalogue.</p></div>
        <div><span>◎</span><b>Always human</b><p>Questions are answered by a real member of the Veyra team.</p></div>
      </section>

      <section className="review-section">
        <div className="section-heading-row"><div><span className="section-kicker">FROM THE VEYRA COMMUNITY</span><h2>Loved by people<br /><em>like you.</em></h2></div><div className="review-score"><b>4.8</b><span>★★★★★</span><small>Based on 2,000+ reviews</small></div></div>
        <div className="review-grid">
          <blockquote><span>★★★★★</span><p>“The quality feels much more considered than the price suggests. My desk finally looks and works better.”</p><footer>— Ananya, Mumbai</footer></blockquote>
          <blockquote><span>★★★★★</span><p>“Easy to browse, quick delivery and the product was exactly as described. I’ve already sent the link to friends.”</p><footer>— Rohan, Bengaluru</footer></blockquote>
          <blockquote><span>★★★★★</span><p>“Veyra has become my first stop for useful gifts. The packaging and support are both excellent.”</p><footer>— Meera, Pune</footer></blockquote>
        </div>
      </section>

      <section className="journal-section">
        <div className="section-heading-row"><div><span className="section-kicker">THE VEYRA JOURNAL</span><h2>Ideas worth<br /><em>keeping around.</em></h2></div><button>Read all stories ↗</button></div>
        <div className="journal-grid">
          {[
            ['How to make your desk work harder', 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=85', 'Workspace'],
            ['Five small upgrades for slower mornings', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85', 'Everyday'],
            ['The art of choosing useful gifts', 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=900&q=85', 'Guide']
          ].map(([title, image, tag]) => <article key={title}><img src={image} alt="" width="720" height="210" loading="lazy" decoding="async" /><span>{tag}</span><h3>{title}</h3><a href="#">Read story&nbsp; ↗</a></article>)}
        </div>
      </section>

      <section className="legacy-newsletter-section" aria-hidden="true">
        <span className="section-kicker">A LITTLE NOTE FROM VEYRA</span><h2>Good finds,<br /><em>sent occasionally.</em></h2><p>Join for new arrivals, useful ideas and private offers. No inbox clutter.</p><form onSubmit={(event) => event.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Your email address" required /><button type="submit">Subscribe&nbsp; ↗</button></form>
      </section>

      <footer className="legacy-veyra-footer" aria-hidden="true">
        <div className="footer-brand"><div className="veyra-wordmark">VEYRA</div><p>Everyday things, considered properly.</p><small>© 2026 Veyra. All rights reserved.</small></div>
        <div><h3>Shop</h3><a href="#">New arrivals</a><a href="#">Best sellers</a><a href="#">Tech</a><a href="#">Home</a></div>
        <div><h3>Help</h3><a href="#">Contact us</a><a href="#">Track order</a><a href="#">Shipping & returns</a><a href="#">FAQs</a></div>
        <div><h3>Stay in the loop</h3><p>New finds, better prices and no unnecessary noise.</p><div className="footer-signup"><input placeholder="Your email address" aria-label="Email address" /><button>→</button></div></div>
      </footer>
    </>
  );
}
