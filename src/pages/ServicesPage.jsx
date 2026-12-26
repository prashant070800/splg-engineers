import React, { useState } from 'react';
import PageBanner from '../components/PageBanner';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data/siteData';

export default function ServicesPage({ onOpenQuote }) {
  const [filter, setFilter] = useState('all');

  const items =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.categorySlug === filter);

  return (
    <>
      <PageBanner
        title="Our Services & Products"
        breadcrumbs={[{ label: 'Services' }]}
        subtitle="Explore all 13 marine hydraulic, mechanical, automation, and dry dock engineering services."
      />

      <section className="bg-brand-gray py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                filter === 'all'
                  ? 'bg-brand-red text-white shadow'
                  : 'bg-white text-gray-700 hover:bg-brand-dark hover:text-white'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setFilter(cat.slug)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                  filter === cat.slug
                    ? 'bg-brand-red text-white shadow'
                    : 'bg-white text-gray-700 hover:bg-brand-dark hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {items.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {items.map((product) => (
                <ProductCard key={product.slug} product={product} onOpenQuote={onOpenQuote} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-10 text-center shadow-card">
              <p className="font-sans text-gray-600">
                Contact our engineering team directly for custom work in this division.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuote('Custom Engineering Service')}
                className="btn-primary mt-5"
              >
                Request a Quote
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
