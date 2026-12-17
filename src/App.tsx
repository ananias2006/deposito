import { useCallback, useEffect, useMemo, useState } from 'react';
import { INITIAL_CATEGORIES, STORE_INFO } from './data/seed';
import {
  AppRoute,
  CartItem,
  CustomerAccount,
  Product,
  StoreSettings,
} from './types/store';
import { initGoogleAnalytics, trackAnalyticsEvent } from './utils/analytics';
import { parseLocationToRoute, routeToUrl } from './utils/router';
import {
  loadAccount,
  loadCart,
  loadProducts,
  loadSettings,
  saveAccount,
  saveCart,
  saveNewsletterEntry,
  saveProducts,
  saveSettings,
} from './utils/storage';
import { calculateCartTotals } from './utils/storeLogic';
import { AboutAndTestimonials } from './components/AboutAndTestimonials';
import { AccountModal } from './components/AccountModal';
import { AdminManagerPage } from './components/AdminManagerPage';
import { BenefitsBar } from './components/BenefitsBar';
import { BrandsStrip } from './components/BrandsStrip';
import { CartDrawer } from './components/CartDrawer';
import { CatalogPage } from './components/CatalogPage';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProductsCarousel } from './components/FeaturedProductsCarousel';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroVideo } from './components/HeroVideo';
import { InfoPages } from './components/InfoPages';
import { ProductDetailPage } from './components/ProductDetailPage';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { WhyBuyBanner } from './components/WhyBuyBanner';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseLocationToRoute(window.location.pathname, window.location.search),
  );
  const [products, setProducts] = useState<Product[]>(() => loadProducts());
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [settings, setSettings] = useState<StoreSettings>(() => loadSettings());
  const [customer, setCustomer] = useState<CustomerAccount>(() => loadAccount());

  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseLocationToRoute(window.location.pathname, window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Initialize Google Analytics if measurement ID is configured
  useEffect(() => {
    initGoogleAnalytics(settings.gaMeasurementId);
  }, [settings.gaMeasurementId]);

  // Update SEO document title per view
  useEffect(() => {
    let title = `${STORE_INFO.name} | Materiais de Construção em Londrina - PR`;
    if (route.view === 'catalog') {
      title = route.onlyOffers
        ? `Ofertas | ${STORE_INFO.name}`
        : `Produtos | ${STORE_INFO.name}`;
    } else if (route.view === 'product') {
      const found = products.find((p) => p.slug === route.slug);
      if (found) title = `${found.name} | ${STORE_INFO.name}`;
    } else if (route.view === 'services') {
      title = `Serviços | ${STORE_INFO.name}`;
    } else if (route.view === 'about') {
      title = `Sobre Nós | ${STORE_INFO.name}`;
    } else if (route.view === 'contact') {
      title = `Contato | ${STORE_INFO.name}`;
    } else if (route.view === 'admin') {
      title = `Gerenciar Catálogo | ${STORE_INFO.name}`;
    }
    document.title = title;
  }, [route, products]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextUrl = routeToUrl(nextRoute);
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    trackAnalyticsEvent('page_view', { page_path: nextUrl });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? '' : curr));
    }, 2800);
  }, []);

  const handleSaveProducts = useCallback((updated: Product[]) => {
    setProducts(updated);
    saveProducts(updated);
  }, []);

  const handleSaveSettings = useCallback((updated: StoreSettings) => {
    setSettings(updated);
    saveSettings(updated);
  }, []);

  const handleSaveCustomer = useCallback((updated: CustomerAccount) => {
    setCustomer(updated);
    saveAccount(updated);
  }, []);

  const handleAddToCart = useCallback(
    (productId: string, quantity = 1) => {
      const target = products.find((p) => p.id === productId);
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        const next = existing
          ? prev.map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            )
          : [...prev, { productId, quantity }];
        saveCart(next);
        return next;
      });
      if (target) {
        trackAnalyticsEvent('add_to_cart', {
          item_id: target.sku,
          item_name: target.name,
          value: target.price * quantity,
        });
        showToast(`"${target.name}" adicionado ao carrinho.`);
      }
      setCartOpen(true);
    },
    [products, showToast],
  );

  const handleUpdateCartQuantity = useCallback((productId: string, quantity: number) => {
    setCart((prev) => {
      const next =
        quantity <= 0
          ? prev.filter((item) => item.productId !== productId)
          : prev.map((item) =>
              item.productId === productId ? { ...item, quantity } : item,
            );
      saveCart(next);
      return next;
    });
  }, []);

  const handleRemoveCartItem = useCallback((productId: string) => {
    setCart((prev) => {
      const next = prev.filter((item) => item.productId !== productId);
      saveCart(next);
      return next;
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
    saveCart([]);
  }, []);

  const handleSearchSubmit = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      trackAnalyticsEvent('search', { search_term: trimmed });
      navigate({ view: 'catalog', query: trimmed });
    },
    [navigate],
  );

  const handleNewsletterSubscribe = useCallback((email: string) => {
    saveNewsletterEntry(email);
    trackAnalyticsEvent('newsletter_signup', { method: 'footer' });
  }, []);

  const { totalItems, subtotal, resolvedItems } = useMemo(
    () => calculateCartTotals(cart, products),
    [cart, products],
  );

  const currentSearchQuery = route.view === 'catalog' ? route.query ?? '' : '';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A2433] overflow-x-hidden">
      <Header
        categories={INITIAL_CATEGORIES}
        cartCount={totalItems}
        searchQuery={currentSearchQuery}
        currentRoute={route}
        displayPhone={settings.displayPhone}
        customer={customer}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main className="flex-1">
        {route.view === 'home' && (
          <>
            {/* 3. HERO — Vídeo em tela cheia sem textos ou botões */}
            <HeroVideo
              desktopVideoUrl={settings.heroDesktopVideoUrl}
              mobileVideoUrl={settings.heroMobileVideoUrl}
              posterUrl={settings.heroPosterUrl}
            />

            {/* 4. Faixa de Benefícios */}
            <BenefitsBar />

            {/* 5. Categorias */}
            <CategoriesSection
              categories={INITIAL_CATEGORIES}
              onSelectCategory={(slug) =>
                navigate({ view: 'catalog', categorySlug: slug })
              }
            />

            {/* 6. Produtos em Destaque */}
            <FeaturedProductsCarousel
              products={products}
              onOpenProduct={(slug) => navigate({ view: 'product', slug })}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onViewAllProducts={() => navigate({ view: 'catalog' })}
            />

            {/* 7. Faixa Institucional Azul-Marinho */}
            <WhyBuyBanner />

            {/* 8 & 9. Sobre Nós + Depoimentos */}
            <AboutAndTestimonials
              reviews={settings.reviews}
              googlePlaceId={settings.googlePlaceId}
              onKnowStore={() => navigate({ view: 'about' })}
              onConfigureGoogle={() => navigate({ view: 'admin' })}
            />

            {/* 10. Marcas */}
            <BrandsStrip
              brands={settings.brands}
              onConfigureBrands={() => navigate({ view: 'admin' })}
            />
          </>
        )}

        {route.view === 'catalog' && (
          <CatalogPage
            products={products}
            categories={INITIAL_CATEGORIES}
            initialCategory={route.categorySlug}
            initialQuery={route.query}
            onlyOffers={route.onlyOffers}
            onNavigate={navigate}
            onOpenProduct={(slug) => navigate({ view: 'product', slug })}
            onAddToCart={(id) => handleAddToCart(id, 1)}
          />
        )}

        {route.view === 'product' && (
          <ProductDetailPage
            slug={route.slug}
            products={products}
            categories={INITIAL_CATEGORIES}
            whatsappDigits={settings.whatsappDigits}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {(route.view === 'services' ||
          route.view === 'about' ||
          route.view === 'contact' ||
          route.view === 'help') && (
          <InfoPages
            route={route}
            displayPhone={settings.displayPhone}
            whatsappDigits={settings.whatsappDigits}
            onNavigate={navigate}
          />
        )}

        {route.view === 'admin' && (
          <AdminManagerPage
            products={products}
            categories={INITIAL_CATEGORIES}
            settings={settings}
            onSaveProducts={handleSaveProducts}
            onSaveSettings={handleSaveSettings}
            onNavigate={navigate}
          />
        )}
      </main>

      {/* 11. Footer 5 Colunas */}
      <Footer
        displayPhone={settings.displayPhone}
        whatsappDigits={settings.whatsappDigits}
        onNavigate={navigate}
        onSubscribeNewsletter={handleNewsletterSubscribe}
      />

      {/* Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        items={resolvedItems}
        subtotal={subtotal}
        whatsappDigits={settings.whatsappDigits}
        customer={customer}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <AccountModal
        open={accountOpen}
        customer={customer}
        onClose={() => setAccountOpen(false)}
        onSaveCustomer={handleSaveCustomer}
        onOpenAdmin={() => navigate({ view: 'admin' })}
      />

      <WhatsAppFloatingButton whatsappDigits={settings.whatsappDigits} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 bg-[#061F49] text-white text-xs font-semibold px-4 py-3 rounded-sm shadow-lg border-b-2 border-[#F58220]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
