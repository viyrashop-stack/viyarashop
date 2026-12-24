import { createContext, useContext, useEffect, useState } from 'react';

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

const PROMO_CODE = 'VEYRA10';
const PROMO_DISCOUNT = 10;

const productKey = (p) => p._id ?? p.id ?? p.name;

export function AppProvider({ children }) {
  const [user, setUser] = useState(read('user', null));
  const [cart, setCart] = useState(read('cart', []));
  const [wishlist, setWishlist] = useState(read('wishlist', []));
  const [promoCode, setPromoCode] = useState(null);
  const [toast, setToast] = useState('');

  const [openCart, setOpenCart] = useState(false);
  const [openWishlistDrawer, setOpenWishlistDrawer] = useState(false);
  const [openCheckout, setOpenCheckout] = useState(false);
  const [openContact, setOpenContact] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('payment');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => localStorage.setItem('cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2200); return () => clearTimeout(t); } }, [toast]);

  const login = ({ token, user: u }) => { localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(u)); setUser(u); };
  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); };

  const addToCart = (product, { qty = 1, color, variant } = {}) => {
    const key = productKey(product);
    const foundIndex = cart.findIndex((c) => productKey(c.product) === key && c.color === color && c.variant === variant);
    if (foundIndex >= 0) {
      setCart(cart.map((c, i) => i === foundIndex ? { ...c, qty: c.qty + qty } : c));
    } else {
      setCart([...cart, { product, qty, color, variant }]);
    }
    setToast(product.name + ' added to your Veyra Bag ✓');
  };

  const removeFromCart = (index) => setCart(cart.filter((_, i) => i !== index));
  const setQty = (index, qty) => setCart(cart.map((c, i) => i === index ? { ...c, qty } : c).filter((c) => c.qty > 0));
  const clearCart = () => setCart([]);

  const subtotal = cart.reduce((t, c) => t + (c.product.price ?? 0) * c.qty, 0);
  const discount = promoCode ? Math.round(subtotal * PROMO_DISCOUNT / 100) : 0;
  const total = subtotal - discount;
  const count = cart.reduce((t, c) => t + c.qty, 0);

  const toggleWishlist = (product) => {
    const key = productKey(product);
    const exists = wishlist.some((w) => productKey(w) === key);
    if (exists) {
      setWishlist(wishlist.filter((w) => productKey(w) !== key));
      setToast(product.name + ' removed from wishlist');
    } else {
      setWishlist([...wishlist, product]);
      setToast(product.name + ' added to wishlist ✓');
    }
  };
  const isWishlisted = (product) => wishlist.some((w) => productKey(w) === productKey(product));
  const wishlistCount = wishlist.length;

  const applyPromo = (code) => {
    if (code && code.trim() === PROMO_CODE) { setPromoCode({ code: PROMO_CODE, discountPercent: PROMO_DISCOUNT }); setToast('VEYRA10 applied — 10% OFF!'); return true; }
    setToast('Invalid promo code');
    return false;
  };
  const removePromo = () => { setPromoCode(null); setToast('Promo removed'); };

  const startCheckout = () => { setCheckoutStep('payment'); setOpenCheckout(true); setOpenCart(false); };
  const confirmOrder = () => {
    const order = {
      id: 'VY-' + Math.random().toString(36).substr(2, 8).toUpperCase(),
      items: cart.map((c) => ({ ...c.product, qty: c.qty })),
      subtotal, discount, total, createdAt: new Date().toISOString(),
    };
    setConfirmedOrder(order);
    setCheckoutStep('confirmed');
    clearCart();
    setPromoCode(null);
    setToast('Order confirmed! Thank you.');
  };

  const value = {
    user, login, logout, cart, wishlist, promoCode, toast,
    addToCart, removeFromCart, setQty, clearCart,
    toggleWishlist, isWishlisted, wishlistCount,
    applyPromo, removePromo,
    subtotal, discount, total, count,
    openCart, setOpenCart,
    openWishlistDrawer, setOpenWishlistDrawer,
    openCheckout, setOpenCheckout, checkoutStep, setCheckoutStep,
    confirmedOrder, setConfirmedOrder, startCheckout, confirmOrder,
    openContact, setOpenContact, setToast,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      {toast && <div className="veyra-toast" role="status" aria-label="Notification">{toast}</div>}
    </Ctx.Provider>
  );
}
