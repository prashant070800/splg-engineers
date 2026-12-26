import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  PhoneCall,
  Mail,
  MessageCircle,
  CheckCircle2,
  X,
  ZoomIn,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES, COMPANY_INFO } from '../data/siteData';

export default function ProductDetailPage({ onOpenQuote }) {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [activeImg, setActiveImg] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setActiveImg(0);
    setZoomOpen(false);
  }, [slug]);

  if (!product) {
    return (
      <>
        <PageBanner title="Service Not Found" breadcrumbs={[{ label: 'Services', to: '/services/' }]} />
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <Link to="/services/" className="btn-primary">
            Back to All Services
          </Link>
        </div>
      </>
    );
  }

  const category = CATEGORIES.find((c) => c.slug === product.categorySlug);
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);
  const images = product.images.length > 0 ? product.images : ['/images/1771310586-6645-1.jpg'];

  const prevImg = () => setActiveImg((p) => (p - 1 + images.length) % images.length);
  const nextImg = () => setActiveImg((p) => (p + 1) % images.length);

  return (
    <>
      <PageBanner
        title={product.title}
        breadcrumbs={[
          { label: 'Services', to: '/services/' },
          ...(category ? [{ label: category.name, to: `/category/${category.slug}/` }] : []),
          { label: product.title },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Multi-Photo Gallery (matches sync1/sync2 on reference site) */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden bg-brand-gray border border-gray-200 shadow-card group">
                <img
                  src={images[activeImg]}
                  alt={`${product.title} photo ${activeImg + 1}`}
                  className="h-[340px] sm:h-[400px] w-full object-cover cursor-zoom-in"
                  onClick={() => setZoomOpen(true)}
                />
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="Zoom image"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand-dark/75 text-white hover:bg-brand-red transition-colors"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImg}
                      aria-label="Previous image"
                      className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center bg-brand-dark/75 text-white hover:bg-brand-red transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImg}
                      aria-label="Next image"
                      className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center bg-brand-dark/75 text-white hover:bg-brand-red transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImg(i)}
                      className={`overflow-hidden border-2 transition-all ${
                        i === activeImg
                          ? 'border-brand-red shadow'
                          : 'border-gray-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.title} thumbnail ${i + 1}`}
                        className="h-16 sm:h-20 w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details & Original Engineering Copy */}
            <div className="lg:col-span-7 bg-brand-gray p-7 sm:p-10 shadow-card border-t-4 border-brand-red">
              {category && (
                <Link
                  to={`/category/${category.slug}/`}
                  className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red hover:underline"
                >
                  {category.name}
                </Link>
              )}
              <h2 className="mt-1 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-tight">
                {product.title}
              </h2>

              <div className="mt-6 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-gray-700">
                {product.blocks.map((block, idx) => {
                  if (block.type === 'heading') {
                    return (
                      <h3
                        key={idx}
                        className="font-display text-2xl sm:text-3xl font-semibold uppercase text-brand-dark pt-2"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.type === 'list') {
                    return (
                      <ul key={idx} className="space-y-2.5 pt-1">
                        {block.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-red mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={idx}>{block.text}</p>;
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-300 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuote(product.title)}
                  className="btn-primary"
                >
                  <Mail className="h-4 w-4" />
                  Send Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote(`Call Back: ${product.title}`)}
                  className="btn-secondary"
                >
                  <PhoneCall className="h-4 w-4" />
                  Request Call Back
                </button>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-brand-gray py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-4xl font-bold uppercase text-brand-dark">
              Related Marine Services
            </h2>
            <Link to="/services/" className="text-xs font-semibold uppercase tracking-wider text-brand-red hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} onOpenQuote={onOpenQuote} />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Zoom */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-red"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={images[activeImg]}
            alt={product.title}
            className="max-h-[85vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
