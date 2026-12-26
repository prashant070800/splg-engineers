import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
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
    <HashRouter>
      <ScrollToTop />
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
    </HashRouter>
  );
}
