import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import {MessageCircle} from 'lucide-react';
import {StoreProvider} from './context/StoreContext';
import {BUSINESS_INFO} from './data/siteData';
import {ScrollToTop} from './components/ScrollToTop';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {CartDrawer} from './components/CartDrawer';
import {SearchOverlay} from './components/SearchOverlay';
import {QuickViewModal} from './components/QuickViewModal';
import {ToastFeedback} from './components/ToastFeedback';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';
import {ServiceDetailPage} from './pages/ServiceDetailPage';
import {ShopPage} from './pages/ShopPage';
import {ProductDetailPage} from './pages/ProductDetailPage';
import {CartPage} from './pages/CartPage';
import {CheckoutPage} from './pages/CheckoutPage';
import {BookingPage} from './pages/BookingPage';
import {AboutPage} from './pages/AboutPage';
import {GalleryPage} from './pages/GalleryPage';
import {ContactPage} from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F8F3ED] text-[#302522]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:slug" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <ToastFeedback />

          {/* Sleek WhatsApp Studio Concierge Action */}
          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Poomagal Makeover Artist on WhatsApp"
            className="fixed bottom-4 right-4 z-30 h-10 px-4 bg-[#302522] text-[#FFFCF8] border border-[#C6A16B]/55 shadow-lg inline-flex items-center gap-2 text-xs font-medium hover:bg-[#463632] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#C6A16B]" />
            <span>Contact us</span>
          </a>
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
