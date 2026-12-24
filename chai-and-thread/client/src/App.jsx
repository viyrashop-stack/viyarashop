import { Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Navbar from './components/Navbar.jsx';
import CategoryRail from './components/CategoryRail.jsx';
import Shop from './pages/Shop.jsx';
import ProductDetailPage from './components/ProductDetailPage.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import WishlistDrawer from './components/WishlistDrawer.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import ContactModal from './components/ContactModal.jsx';
import Auth from './pages/Auth.jsx';
import Cart from './pages/Cart.jsx';
import Orders from './pages/Orders.jsx';
import Admin from './pages/Admin.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { useApp } from './context/AppContext.jsx';

function Guard({ children, admin }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" />;
  if (admin && user.role !== 'admin') return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <>
        <Navbar />
        <CategoryRail />
        <main className="container py-4 storefront-main">
          <Routes>
            <Route path="/" element={<Shop />} />
            <Route path="/product" element={<ProductDetailPage />} />
            <Route path="/login" element={<Auth mode="login" />} />
            <Route path="/register" element={<Auth mode="register" />} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/orders" element={<Guard><Orders /></Guard>} />
            <Route path="/admin" element={<Guard admin><Admin /></Guard>} />
          </Routes>
        </main>
        <Footer />
        <CartDrawer />
        <WishlistDrawer />
        <CheckoutModal />
        <ContactModal />
      </>
    </GoogleOAuthProvider>
  );
}
