import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/siteData';

export default function CategoryPage({ onOpenQuote }) {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug);
  const items = PRODUCTS.filter((p) => p.categorySlug === slug);

  if (!category) {
    return (
      <>
        <PageBanner title="Category Not Found" breadcrumbs={[{ label: 'Services', to: '/services/' }]} />
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <Link to="/services/" className="btn-primary">
            View All Services
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageBanner
        title={category.name}
        breadcrumbs={[
          { label: 'Services', to: '/services/' },
          { label: category.name },
        ]}
      />

      <section className="bg-brand-gray py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {items.map((product) => (
                <ProductCard key={product.slug} product={product} onOpenQuote={onOpenQuote} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-10 text-center shadow-card max-w-2xl mx-auto">
              <img
                src={category.image}
                alt={category.name}
                className="mx-auto h-48 w-48 rounded-full object-cover shadow-md mb-6"
              />
              <h2 className="font-display text-3xl font-bold uppercase text-brand-dark">
                {category.name}
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-gray-600">
                Our riding squads provide full onboard and dry dock solutions for {category.name.toLowerCase()}. Reach out with your vessel requirements for a tailored technical quotation.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuote(category.name)}
                  className="btn-primary"
                >
                  Request a Quote
                </button>
                <Link to="/services/" className="btn-secondary">
                  Browse All 13 Services
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
