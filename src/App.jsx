import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import GalleryPage from './pages/GalleryPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ReviewsPage from './pages/ReviewsPage';
import LocationsPage from './pages/LocationsPage';
import ContactPage from './pages/ContactPage';
import { PRODUCTS, BLOGS, CATEGORIES } from './data/siteData';

/**
 * Preserves backwards compatibility for old hash links such as:
 * https://splgengineers.com/#/product/ig-and-boilers-control-system
 */
function LegacyHashRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#/')) {
      const target = hash.slice(1);
      window.history.replaceState(null, '', target);
      navigate(target, { replace: true });
    }
  }, [navigate]);

  return null;
}

function RouteMetaAndScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    let title = 'SPLG Engineers | Marine & Hydraulic Engineering Services in Mumbai & Worldwide';

    if (cleanPath === '/about') {
      title = 'About Us | SPLG Engineers — Marine & Hydraulic Specialists Since 2016';
    } else if (cleanPath === '/services' || cleanPath === '/all-products') {
      title = 'Marine & Hydraulic Engineering Services | SPLG Engineers';
    } else if (cleanPath === '/gallery') {
      title = 'Project Gallery | SPLG Engineers — Onboard & Dry Dock Work';
    } else if (cleanPath === '/blogs') {
      title = 'Marine Engineering Blog & Insights | SPLG Engineers';
    } else if (cleanPath === '/reviews') {
      title = 'Client Reviews & Testimonials | SPLG Engineers';
    } else if (cleanPath === '/locations') {
      title = 'Service Locations — Mumbai, UAE, Singapore, Egypt & Oman | SPLG Engineers';
    } else if (cleanPath === '/contact') {
      title = 'Contact Us | SPLG Engineers — Darukhana, Mazgaon, Mumbai';
    } else if (cleanPath.startsWith('/category/')) {
      const slug = cleanPath.replace('/category/', '');
      const cat = CATEGORIES.find((c) => c.slug === slug);
      if (cat) title = `${cat.name} | SPLG Engineers`;
    } else if (cleanPath.startsWith('/product/')) {
      const slug = cleanPath.replace('/product/', '');
      const prod = PRODUCTS.find((p) => p.slug === slug);
      if (prod) title = `${prod.title} | SPLG Engineers`;
    } else if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.replace('/blog/', '');
      const blog = BLOGS.find((b) => b.slug === slug);
      if (blog) title = `${blog.title} | SPLG Engineers Blog`;
    }

    document.title = title;
  }, [pathname]);

  return null;
}

export default function App() {
  const [quoteModal, setQuoteModal] = useState({ open: false, subject: '' });

  const openQuote = (subject = 'General Marine Engineering Inquiry') => {
    setQuoteModal({ open: true, subject });
  };

  const closeQuote = () => {
    setQuoteModal({ open: false, subject: '' });
  };

  return (
    <BrowserRouter>
      <LegacyHashRedirect />
      <RouteMetaAndScroll />
      <div className="min-h-screen flex flex-col bg-white text-gray-800">
        <Header onOpenQuote={openQuote} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenQuote={openQuote} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage onOpenQuote={openQuote} />} />
            <Route path="/all-products" element={<ServicesPage onOpenQuote={openQuote} />} />
            <Route path="/category/:slug" element={<CategoryPage onOpenQuote={openQuote} />} />
            <Route path="/product/:slug" element={<ProductDetailPage onOpenQuote={openQuote} />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <QuoteModal
          isOpen={quoteModal.open}
          defaultSubject={quoteModal.subject}
          onClose={closeQuote}
        />

        <FloatingActions onOpenQuote={openQuote} />
      </div>
    </BrowserRouter>
  );
}
