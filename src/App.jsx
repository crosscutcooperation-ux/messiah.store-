// ═══════════════════════════════════════════════════
//  Messiah Store · App.jsx
//  Central router + state manager
// ═══════════════════════════════════════════════════
import { useState, useCallback } from 'react';

// Layout
import Header    from './components/Header';
import BottomNav from './components/BottomNav';

// Pages
import HomePage       from './pages/HomePage';
import CategoryPage   from './pages/CategoryPage';
import ProductInfoPage from './pages/ProductInfoPage';
import CartPage       from './pages/CartPage';
import CheckoutPage   from './pages/CheckoutPage';
import PaymentPage    from './pages/PaymentPage';
import AccountPage    from './pages/AccountPage';
import AboutPage      from './pages/AboutPage';
import VertexHero     from './components/VertexHero';

// Modals
import LoginModal        from './modals/LoginModal';
import SubscriptionModal from './modals/SubscriptionModal';

// Utils
import {
  cartTotal,
  generateOrderId,
  todayString,
} from './utils/helpers';

export default function App() {
  // ── Auth ──────────────────────────────────────
  const [user,       setUser]      = useState(null);

  // ── Navigation ────────────────────────────────
  const [page,       setPage]      = useState('home');   // home|cat|product|cart|checkout|pay|account|about
  const [activeCat,  setActiveCat] = useState('dairy');
  const [activeProduct, setActiveProduct] = useState(null);

  // ── Cart ──────────────────────────────────────
  const [cart,       setCart]      = useState([]);

  // ── Orders ────────────────────────────────────
  const [orders,     setOrders]    = useState([]);

  // ── Payment state ─────────────────────────────
  const [payDone,    setPayDone]   = useState(false);
  const [payAddr,    setPayAddr]   = useState(null);

  // ── Modals ────────────────────────────────────
  const [showLogin,  setShowLogin] = useState(false);
  const [showSub,    setShowSub]   = useState(false);

  // ══════════════════════════════════════════════
  //  Navigation helpers
  // ══════════════════════════════════════════════
  const goTo = useCallback((p) => {
    setPage(p);
    if (p !== 'pay') setPayDone(false);
    window.scrollTo(0, 0);
  }, []);

  const handleNav = (tabId) => {
    if (tabId === 'cat')  { goTo('cat'); return; }
    if (tabId === 'cart') { goTo('cart'); return; }
    goTo(tabId);
  };

  // ══════════════════════════════════════════════
  //  Auth handlers
  // ══════════════════════════════════════════════
  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    goTo('home');
  };

  // ══════════════════════════════════════════════
  //  Subscription handler
  // ══════════════════════════════════════════════
  const handleSubscribe = () => {
    setUser((u) => ({ ...u, subscribed: true }));
    setShowSub(false);
  };

  const openSubscribe = () => {
    if (!user) { setShowLogin(true); return; }
    if (user.type === 'retailer') return; // retailers don't subscribe
    setShowSub(true);
  };

  // ══════════════════════════════════════════════
  //  Cart handlers
  // ══════════════════════════════════════════════
  // AFTER
const addToCart = (product) => {
  if (!user) { setShowLogin(true); return; }
  setCart((prev) => {
    const existing = prev.find((i) => i.id === product.id);
    if (existing) {
      const newQty = existing.qty + 1;
      return prev.map((i) =>
        i.id === product.id ? { ...i, qty: newQty } : i
      );
    }
    // retailers start at min qty, customers start at 1
    const startQty = user.type === 'retailer' ? product.min : 1;
    return [...prev, { ...product, qty: startQty }];
  });
};

const updateQty = (productId, delta) => {
  setCart((prev) =>
    prev.map((item) => {
      if (item.id !== productId) return item;
      const newQty = item.qty + delta;
      const minQty = user?.type === 'retailer' ? item.min : 1;
      if (newQty < minQty) return item; // blocks going below min
      return { ...item, qty: newQty };
    })
  );
};

  const removeItem = (productId) =>
    setCart((prev) => prev.filter((i) => i.id !== productId));

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // ══════════════════════════════════════════════
  //  Checkout / Payment handlers
  // ══════════════════════════════════════════════
  const handleCheckout = () => {
    if (!user) { setShowLogin(true); return; }
    goTo('checkout');
  };

  const handleProceedToPayment = (addr) => {
    setPayAddr(addr);
    goTo('pay');
  };

  const handlePaymentSuccess = () => {
    // Record the order
    const newOrder = {
      id:     generateOrderId(),
      items:  [...cart],
      total:  cartTotal(cart, user),
      date:   todayString(),
      status: 'Confirmed',
      addr:   payAddr,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setPayDone(true);
  };

  // ══════════════════════════════════════════════
  //  Product info helpers
  // ══════════════════════════════════════════════
  const openProductInfo = (product) => {
    setActiveProduct(product);
    goTo('product');
  };

  // ══════════════════════════════════════════════
  //  Render
  // ══════════════════════════════════════════════
  return (
    <div className={page === 'home' ? 'app-shell app-shell-home' : 'app-shell'}>
      {/* ── Fixed Header ── */}
      <Header
        user={user}
        cartCount={cartCount}
        onCart={() => goTo('cart')}
        onLogin={() => setShowLogin(true)}
        page={page}
        onNav={handleNav}
        onLogo={() => goTo('home')}
      />

      {/* ── Page Content ── */}
      <main className="page-content">
        {page === 'home' && (
          <>
            <VertexHero onProductInfo={openProductInfo} />
            <HomePage
              user={user}
              onCat={(id) => { setActiveCat(id); goTo('cat'); }}
              onSubscribe={openSubscribe}
              onAdd={addToCart}
              onProductInfo={openProductInfo}
            />
          </>
        )}

        {page === 'cat' && (
          <CategoryPage
            catId={activeCat}
            user={user}
            onAdd={addToCart}
            onSubscribe={openSubscribe}
            onProductInfo={openProductInfo}
            onCatChange={(id) => setActiveCat(id)}
          />
        )}

        {page === 'product' && (
          <ProductInfoPage
            product={activeProduct}
            user={user}
            onAdd={addToCart}
            onBack={() => goTo('cat')}
            onSubscribe={openSubscribe}
          />
        )}

        {page === 'cart' && (
          <CartPage
            cart={cart}
            user={user}
            onQtyChange={updateQty}
            onRemove={removeItem}
            onCheckout={handleCheckout}
          />
        )}

        {page === 'checkout' && (
          <CheckoutPage
            cart={cart}
            user={user}
            onPay={handleProceedToPayment}
            onBack={() => goTo('cart')}
          />
        )}

        {page === 'pay' && (
          <PaymentPage
            total={cartTotal(cart.length ? cart : orders[0]?.items || [], user)}
            onSuccess={handlePaymentSuccess}
            onBack={() => goTo('checkout')}
            done={payDone}
            onDone={() => goTo('account')}
          />
        )}

        {page === 'account' && (
          <AccountPage
            user={user}
            orders={orders}
            onLogin={() => setShowLogin(true)}
            onLogout={handleLogout}
            onSubscribe={openSubscribe}
          />
        )}

        {page === 'about' && <AboutPage />}
      </main>

      {/* ── Fixed Bottom Nav ── */}
      <BottomNav
        page={page}
        cartCount={cartCount}
        onNav={handleNav}
      />

      {/* ── Modals ── */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {showSub && (
        <SubscriptionModal
          onClose={() => setShowSub(false)}
          onSubscribe={handleSubscribe}
        />
      )}
    </div>
  );
}
