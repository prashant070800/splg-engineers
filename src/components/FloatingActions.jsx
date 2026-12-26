import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowUp, Home, Grid2x2, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export default function FloatingActions({ onOpenQuote }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <div className="hidden lg:flex fixed bottom-6 left-5 z-40 flex-col gap-3">
        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform hover:scale-110"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
        <a
          href={`tel:${COMPANY_INFO.phoneHref}`}
          aria-label="Call SPLG Engineers"
          title={`Call ${COMPANY_INFO.phoneDisplay}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white shadow-lg transition-transform hover:scale-110"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-20 lg:bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center bg-brand-dark text-white shadow-lg border border-white/15 transition-colors hover:bg-brand-red"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Mobile Bottom Quick Bar */}
      <nav
        aria-label="Mobile quick actions"
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 bg-brand-dark border-t border-white/15 text-white shadow-2xl"
      >
        <Link to="/" className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium hover:text-brand-red">
          <Home className="h-4 w-4" />
          Home
        </Link>
        <Link to="/services/" className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium hover:text-brand-red">
          <Grid2x2 className="h-4 w-4" />
          Products
        </Link>
        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold text-emerald-400"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => onOpenQuote('Mobile Quote Request')}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium hover:text-brand-red"
        >
          <Mail className="h-4 w-4" />
          Mail
        </button>
        <a
          href={`tel:${COMPANY_INFO.phoneHref}`}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium hover:text-brand-red"
        >
          <Phone className="h-4 w-4" />
          Call Us
        </a>
      </nav>
    </>
  );
}
