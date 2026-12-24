import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { useSiteSettings } from '../context/SiteSettingsContext.jsx';

function ProfileIcon({ large = false }) {
  return (
    <svg className={`profile-icon${large ? ' profile-icon-large' : ''}`} viewBox="0 0 24 24" width={large ? 32 : 24} height={large ? 32 : 24} fill="none" aria-hidden="true" focusable="false">
      <circle cx="9.2" cy="7.2" r="3.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M3.5 19c.7-3.2 2.7-5 5.7-5s5 1.8 5.7 5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17.1" cy="16.1" r="4.15" fill="#121212" />
      <path d="m18 12.9-3 3.7h2.2l-.9 3 3.2-4h-2.2l.7-2.7Z" fill="#F4B41A" />
    </svg>
  );
}

function BagIcon({ count }) {
  return (
    <svg className="bag-svg-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" focusable="false">
      <rect x="4.5" y="7.5" width="15" height="12" rx="1.6" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M8 7.8c0 4.4 8 4.4 8 0" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18.1" cy="5.8" r="4.05" fill="#F5B301" stroke="#121212" strokeWidth="1.4" />
      <text x="18.1" y="5.9" fill="#121212" fontFamily="Arial, sans-serif" fontSize="5" fontWeight="700" textAnchor="middle" dominantBaseline="central">{count}</text>
    </svg>
  );
}

function HeartIcon({ filled = false, count = 0 }) {
  return (
    <svg className="heart-svg-icon" viewBox="0 0 24 24" width="24" height="24" fill={filled ? '#F5B301' : 'none'} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M20.84 4.49a5.45 5.45 0 0 0-7.68 0L12 10l-1.16-1.11a5.45 5.45 0 0 0-7.68 0A5.45 5.45 0 0 0 2 15.24a5.45 5.45 0 0 0 5.45 5.45L12 21.5l4.55-4.55A5.45 5.45 0 0 0 22 15.24a5.45 5.45 0 0 0-1.16-10.75Z" />
      {filled && <circle cx="12" cy="15" r="1" fill="#121212" />}
    </svg>
  );
}

export default function Navbar() {
  const [supportOpen, setSupportOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('menu');
  const [drawerSearch, setDrawerSearch] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [supportTopic, setSupportTopic] = useState('How can we help?');

  const {
    user, logout, count, wishlistCount,
    openCart, setOpenCart,
    openWishlistDrawer, setOpenWishlistDrawer,
    openContact, setOpenContact,
    toggleWishlist,
  } = useApp();

  const nav = useNavigate();
  const settings = useSiteSettings();

  return (
    <header className="veyra-header sticky-top">
      <div className="veyra-ticker storefront-ticker" aria-label="Store highlights">
        <div className="storefront-ticker-track">
          {settings.announcementActive ? <><span>{settings.announcement}</span><span aria-hidden="true">—</span><span>{settings.announcement}</span><span aria-hidden="true">—</span></> : <><span>5% extra on prepaid orders</span><span aria-hidden="true">—</span><span>Free shipping across India</span><span aria-hidden="true">—</span><span>7-day easy returns</span><span aria-hidden="true">—</span></>}
        </div>
      </div>
      <div className="container veyra-nav storefront-nav">
        <button className="mobile-menu storefront-mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}>MENU</button>
        <nav className="veyra-left-nav storefront-primary-nav" aria-label="Primary">
          <button className="mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}>☰</button>
          <Link to="/">Products</Link>
          <Link to="/">Year End Sale!</Link>
          <Link to="/">Why Us?</Link>
          <Link to="/">Bestseller</Link>
        </nav>
        <Link to="/" className="veyra-wordmark storefront-brand" aria-label={`${settings.branding.name} home`}>
          <span className="storefront-brand-mark" aria-hidden="true">
            {settings.branding.logo
              ? <img src={settings.branding.logo} alt={settings.branding.name} />
              : <svg viewBox="0 0 32 32" width="32" height="32" fill="none" focusable="false"><rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor" /><path d="M8 9.5 12.5 22h2.6l4.4-12.5h-2.8l-2.9 8.8-3-8.8H8Zm11.3 0v12.5H22V9.5h-2.7Z" fill="var(--bg-dark)" /></svg>}
          </span>
          <span className="storefront-brand-copy"><span>{settings.branding.tagline}</span><strong>{settings.branding.name}</strong></span>
        </Link>
        <div className="veyra-actions storefront-actions">
          {user && <NavLink to="/orders">Orders</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin">Studio</NavLink>}
          {user
            ? <button onClick={() => { logout(); nav('/'); }}>Sign out</button>
            : <>
                <Link to="/login" className="btn btn-outline-brand btn-sm me-2">Sign in</Link>
                <Link to="/register" className="btn btn-brand btn-sm">Register</Link>
              </>
          }
          <form className="header-search storefront-search" onSubmit={(event) => { event.preventDefault(); nav(`/?search=${encodeURIComponent(search.trim())}`); }}>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" aria-label="Search products" />
            <button type="submit" aria-label="Submit search">⌕</button>
          </form>

          <button className="veyra-wishlist storefront-icon-button" onClick={() => setOpenWishlistDrawer(true)} aria-label={`Wishlist (${wishlistCount})`}>
            <HeartIcon filled={wishlistCount > 0} />
            {wishlistCount > 0 && <span className="veyra-badge veyra-badge-wish">{wishlistCount}</span>}
          </button>

          <button className="veyra-cart storefront-cart" onClick={() => setOpenCart(true)} aria-label={`Open bag with ${count} items`}>
            <BagIcon count={count} />
          </button>

          <button className="profile-trigger storefront-icon-button" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen} aria-label="Open profile menu">
            <ProfileIcon />
            <span className="profile-avatar">{user ? (user.name || user.email || 'U').slice(0, 1).toUpperCase() : '◎'}</span>
            <span className="profile-label">{user?.name?.split(' ')[0] || 'Profile'}</span>
          </button>
          <button className="support-trigger storefront-support" onClick={() => setSupportOpen(true)} aria-label="Open customer support">Help</button>
          <button className="veyra-contact storefront-support" onClick={() => setOpenContact(true)} aria-label="Contact us">Contact Us</button>
        </div>
      </div>
      <svg className="storefront-wave-divider" viewBox="0 0 1200 16" width="1200" height="16" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="storefront-wave-pattern" width="60" height="16" patternUnits="userSpaceOnUse">
            <path d="M0 8 C10 2 20 2 30 8 C40 14 50 14 60 8 V16 H0 Z" fill="#F7E7C4" />
            <path d="M0 8 C10 2 20 2 30 8 C40 14 50 14 60 8" fill="none" stroke="#F5B301" strokeWidth="3" strokeLinecap="round" />
          </pattern>
        </defs>
        <rect width="1200" height="16" fill="#121212" />
        <rect width="1200" height="16" fill="url(#storefront-wave-pattern)" />
      </svg>
      {profileOpen && (
        <aside className="profile-panel" aria-label="Profile menu">
          <div className="profile-panel-head">
            <ProfileIcon large />
            <span className="profile-avatar" style={user?.avatar ? { backgroundImage: `url(${user.avatar})`, backgroundColor: 'transparent', color: '#111' } : {}}>{user ? (user.name || user.email || 'U').slice(0, 1).toUpperCase() : '◎'}</span>
            <div><small>{user ? 'YOUR VEYRA ACCOUNT' : 'WELCOME TO VEYRA'}</small><strong>{user?.name || 'Guest shopper'}</strong></div>
          </div>
          {user ? <>
            <Link to="/orders" onClick={() => setProfileOpen(false)}>My orders <span>↗</span></Link>
            {user.role === 'admin' && <Link to="/admin" onClick={() => setProfileOpen(false)}>Studio dashboard <span>↗</span></Link>}
            <button onClick={() => { logout(); setProfileOpen(false); nav('/'); }}>Sign out <span>↗</span></button>
          </> : <>
            <p>Sign in to view orders, save details and check out faster.</p>
            <Link to="/login" onClick={() => setProfileOpen(false)}>Sign in <span>↗</span></Link>
            <Link to="/register" onClick={() => setProfileOpen(false)}>Create account <span>↗</span></Link>
          </>}
        </aside>
      )}
      {menuOpen && <>
        <button className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
        <aside className="mobile-menu-panel" aria-label="Mobile navigation">
          <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">X</button>
          <div className="mobile-drawer-tabs" role="tablist" aria-label="Menu sections">
            <button type="button" className={drawerTab === 'menu' ? 'mobile-drawer-tab active' : 'mobile-drawer-tab'} onClick={() => setDrawerTab('menu')} role="tab" aria-selected={drawerTab === 'menu'}>MENU</button>
            <button type="button" className={drawerTab === 'categories' ? 'mobile-drawer-tab active' : 'mobile-drawer-tab'} onClick={() => setDrawerTab('categories')} role="tab" aria-selected={drawerTab === 'categories'}>CATEGORIES</button>
          </div>
          {drawerTab === 'menu' ? <div className="mobile-drawer-links" role="tabpanel">
            <Link to="/" onClick={() => setMenuOpen(false)}><span className="drawer-menu-icon" aria-hidden="true" />Today's Deals</Link>
            <Link to="/" onClick={() => setMenuOpen(false)}><span className="drawer-menu-icon" aria-hidden="true" />New Releases</Link>
            <Link to="/" onClick={() => setMenuOpen(false)}>Best Sellers</Link>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Your Account</Link>
            <Link to="/orders" onClick={() => setMenuOpen(false)}>Your Orders</Link>
            <Link to="/orders" onClick={() => setMenuOpen(false)}>Track Order</Link>
            <Link to="/" onClick={() => setMenuOpen(false)}>Wishlist</Link>
            <Link to="/" onClick={() => setMenuOpen(false)}>Customer Service</Link>
          </div> : <div className="mobile-drawer-categories" role="tabpanel">
            {['Tech', 'Phones', 'Fashion', 'Home', 'Beauty', 'Appliances', 'Fitness', 'Pantry'].map((category) => <Link key={category} to="/" onClick={() => setMenuOpen(false)}>{category}<span>↗</span></Link>)}
          </div>}
          <form className="mobile-drawer-search" onSubmit={(event) => { event.preventDefault(); nav(`/?search=${encodeURIComponent(drawerSearch.trim())}`); setMenuOpen(false); }}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.4" /><path d="m16 16 4.4 4.4" /></svg>
            <input value={drawerSearch} onChange={(event) => setDrawerSearch(event.target.value)} placeholder="Search" aria-label="Search products" />
          </form>
          <footer className="mobile-drawer-footer">
            <h2>Need help ?</h2>
            <p>Address: {settings.footer.address}</p>
            <p>Email: {settings.footer.email}</p>
            <p>Phone: {settings.footer.phone}</p>
          </footer>
        </aside>
        <aside className="legacy-mobile-menu-panel" aria-hidden="true">
          <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
          <span className="section-kicker">VEYRA / MENU</span>
          <Link to="/" onClick={() => setMenuOpen(false)}>Shop all <span>↗</span></Link>
          <Link to="/" onClick={() => setMenuOpen(false)}>New arrivals <span>↗</span></Link>
          <Link to="/" onClick={() => setMenuOpen(false)}>Best sellers <span>↗</span></Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)}>Your bag <span>↗</span></Link>
          <div className="mobile-menu-note">Thoughtful things for everyday living.</div>
        </aside>
      </>}
      {supportOpen && (
        <>
          <button className="support-backdrop" onClick={() => setSupportOpen(false)} aria-label="Close support" />
          <aside className="support-drawer" aria-label="Customer support">
            <div className="support-head">
              <div><small>VEYRA CARE</small><h2>How can we help?</h2></div>
              <button onClick={() => setSupportOpen(false)} aria-label="Close customer support">×</button>
            </div>
            <p className="support-status"><span /> Support team is online</p>
            <div className="support-message">
              <b>Veyra Care</b>
              <p>{supportTopic}</p>
            </div>
            <div className="support-options">
              <button onClick={() => setSupportTopic('Track an order — open My Orders and select the order you want to follow.')}>Track an order</button>
              <button onClick={() => setSupportTopic('Returns — eligible items can be returned within 7 days of delivery.')}>Start a return</button>
              <button onClick={() => setSupportTopic('Payments — we accept UPI, cards and cash on delivery.')}>Payment help</button>
              <button onClick={() => setSupportTopic('Product help — send the product name or code and our team will assist.')}>Product assistance</button>
            </div>
            <div className="support-contact">
              <span><small>Email</small><a href={`mailto:${settings.footer.email}`}>{settings.footer.email}</a></span>
              <span><small>Phone</small><a href={`tel:${settings.footer.phone.replace(/\s/g, '')}`}>{settings.footer.phone}</a></span>
            </div>
          </aside>
        </>
      )}
    </header>
  );
}
