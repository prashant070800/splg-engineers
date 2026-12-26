import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import Logo from './Logo';
import { COMPANY_INFO, CATEGORIES } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-300 pb-16 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* About & Contact */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" aria-label="SPLG Engineers Home">
              <Logo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Hydraulic sailing Squad with Seaman book. Steering Gear System - Complete Dry dock Service of system including Cylinder Ram Seals renewal, Main Hydraulic Pumps &amp; complete Valve blocks...{' '}
              <Link to="/about/" className="text-brand-red hover:underline font-medium">
                Learn More
              </Link>
            </p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-red" />
                <a
                  href={`tel:${COMPANY_INFO.phoneHref}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              {COMPANY_INFO.emails.map((email) => (
                <li key={email} className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-brand-red" />
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {email}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-brand-red mt-0.5" />
                <span className="text-gray-400">{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Right Columns */}
          <div className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white border-b-2 border-brand-red inline-block pb-1 mb-4">
                  Useful Links
                </h3>
                <ul className="space-y-2 text-sm">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'About', to: '/about/' },
                    { label: 'Services', to: '/services/' },
                    { label: 'Gallery', to: '/gallery/' },
                    { label: 'Blog', to: '/blogs/' },
                    { label: 'Reviews', to: '/reviews/' },
                    { label: 'Locations', to: '/locations/' },
                    { label: 'Contact Us', to: '/contact/' },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
                      >
                        <ChevronRight className="h-3.5 w-3.5 text-brand-red" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-1 sm:col-span-2">
                <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white border-b-2 border-brand-red inline-block pb-1 mb-4">
                  Our Services
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        to={`/category/${cat.slug}/`}
                        className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
                      >
                        <ChevronRight className="h-3.5 w-3.5 text-brand-red" />
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Embedded Location Map in Footer (matching reference site) */}
            <div>
              <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white border-b-2 border-brand-red inline-block pb-1 mb-4">
                Reach Us
              </h3>
              <div className="overflow-hidden rounded border border-white/10">
                <iframe
                  title="SPLG Engineers Mumbai Map"
                  src={COMPANY_INFO.mapEmbedUrl}
                  className="h-52 w-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10 bg-black/40">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 py-5 text-xs text-gray-400 sm:px-6 lg:px-8">
          <p>© 2026 SPLG Engineers. All rights reserved.</p>
          <p className="text-gray-500">
            Made by{' '}
            <a
              href="https://hellops.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gray-300 hover:text-brand-red transition-colors"
            >
              Prashant
            </a>
            {' · '}
            <a
              href="https://hellops.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-red transition-colors"
            >
              hellops.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
