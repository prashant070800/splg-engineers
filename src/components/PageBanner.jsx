import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SITE_ASSETS } from '../data/siteData';

export default function PageBanner({ title, breadcrumbs = [], subtitle }) {
  return (
    <div className="relative overflow-hidden bg-brand-dark py-16 sm:py-20">
      <img
        src={SITE_ASSETS.statsBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-brand-dark/75" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-gray-300">
          <Link to="/" className="hover:text-brand-red transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="h-3.5 w-3.5 text-brand-red" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-brand-red transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-brand-red">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-white leading-none">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-gray-300">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
