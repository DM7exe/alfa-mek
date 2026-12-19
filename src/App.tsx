import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuoteModal } from './components/QuoteModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartCheckoutPage } from './pages/CartCheckoutPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { AdminOrdersPage } from './pages/AdminOrdersPage';
import { LoginPage } from './pages/LoginPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CgvPage, LegalNoticePage, PrivacyPage } from './pages/LegalPages';
import {
  BlogPage,
  CertificationsPage,
  ContactPage,
  DetectionFm200Page,
  FaqPage,
  FormationsPage,
  MaintenancePage,
} from './pages/ServicePages';

const HideOnAdmin: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin') || pathname.startsWith('/login')) return null;
  return <>{children}</>;
};

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-[#141617]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/a-propos" element={<AboutPage />} />
              <Route path="/boutique" element={<ShopPage />} />
              <Route path="/produit/:slug" element={<ProductDetailPage />} />
              <Route path="/panier" element={<CartCheckoutPage />} />
              <Route path="/suivi" element={<TrackOrderPage />} />
              <Route path="/admin" element={<AdminOrdersPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/simulateur" element={<CalculatorPage />} />
              <Route path="/maintenance" element={<MaintenancePage />} />
              <Route path="/formations" element={<FormationsPage />} />
              <Route path="/detection-fm200" element={<DetectionFm200Page />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/conseils" element={<BlogPage />} />
              <Route path="/conseils/:slug" element={<BlogPostPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cgv" element={<CgvPage />} />
              <Route path="/mentions-legales" element={<LegalNoticePage />} />
              <Route path="/confidentialite" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <HideOnAdmin>
            <WhatsAppFloat />
          </HideOnAdmin>
          <CartDrawer />
          <QuoteModal />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
