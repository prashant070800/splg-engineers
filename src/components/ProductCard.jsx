import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { CATEGORIES } from '../data/siteData';

export default function ProductCard({ product, onOpenQuote }) {
  const catName =
    CATEGORIES.find((c) => c.slug === product.categorySlug)?.name || 'Marine Engineering';
  const coverImage = product.images[0] || '/images/1771310586-6645-1.jpg';

  return (
    <article className="group flex flex-col bg-white border border-gray-200 border-b-4 border-b-transparent shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-b-brand-red hover:shadow-card-hover overflow-hidden">
      <Link to={`/product/${product.slug}/`} className="relative block h-56 overflow-hidden bg-gray-100">
        <img
          src={coverImage}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 bg-brand-dark/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
          {catName}
        </span>
        {product.images.length > 1 && (
          <span className="absolute right-3 bottom-3 bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white rounded">
            {product.images.length} Photos
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl sm:text-[26px] font-semibold uppercase leading-tight text-brand-dark group-hover:text-brand-red transition-colors">
          <Link to={`/product/${product.slug}/`}>{product.title}</Link>
        </h3>
        {product.summary && (
          <p className="mt-2 flex-1 font-sans text-sm text-gray-600 leading-relaxed line-clamp-2">
            {product.summary}
          </p>
        )}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-4">
          <Link
            to={`/product/${product.slug}/`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-dark hover:text-brand-red transition-colors"
          >
            Read More
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onOpenQuote(product.title)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-red hover:text-brand-red-dark transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            Request Call Back
          </button>
        </div>
      </div>
    </article>
  );
}
