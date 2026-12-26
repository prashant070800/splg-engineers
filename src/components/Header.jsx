import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Award,
} from 'lucide-react';
import Logo from './Logo';
import { COMPANY_INFO, CATEGORIES, SITE_ASSETS } from '../data/siteData';

export default function Header({ onOpenQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 90);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = ({ isActive }) =>
    `block px-5 py-4 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-brand-red ${
      isActive ? 'bg-brand-red' : ''
    }`;

  return (
    <header className="w-full z-40">
      {/* Top Bar */}
      <div className="bg-brand-dark text-white text-xs border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="hidden sm:inline-flex items-center gap-2 font-medium text-gray-200">
              <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
              Welcome To {COMPANY_INFO.name}
            </span>
            <a
              href={`tel:${COMPANY_INFO.phoneHref}`}
              className="inline-flex items-center gap-1.5 text-gray-200 hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-brand-red" />
              {COMPANY_INFO.phoneDisplay}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.emails[0]}`}
              className="inline-flex items-center gap-1.5 text-gray-200 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-brand-red" />
              {COMPANY_INFO.emails[0]}
            </a>
          </div>
          <div className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-wider text-gray-400">
            Ports: {COMPANY_INFO.servicePorts.join(' · ')}
          </div>
        </div>
      </div>

      {/* Middle Brand & Certification Strip */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" aria-label="SPLG Engineers Home" className="focus:outline-none">
            <Logo variant="dark" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-3">
              {SITE_ASSETS.acceptBadge && (
                <img
                  src={SITE_ASSETS.acceptBadge}
                  alt="GST Registered"
                  className="h-11 w-11 object-contain"
                />
              )}
              <div className="leading-tight">
                <p className="font-sans text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {COMPANY_INFO.gstLabel}
                </p>
                <p className="font-sans text-sm font-semibold text-brand-dark">
                  {COMPANY_INFO.gstValue}
                </p>
              </div>
            </div>
            <div className="h-8 w-px bg-gray-200" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-brand-red">
                <Award className="h-6 w-6" />
              </div>
              <div className="leading-tight">
                <p className="font-sans text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {COMPANY_INFO.certLabel}
                </p>
                <p className="font-sans text-sm font-semibold text-brand-dark">
                  {COMPANY_INFO.certValue}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded border border-gray-200 p-2 text-brand-dark hover:border-brand-red hover:text-brand-red transition-colors"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Sticky Main Navigation Bar */}
      <nav
        aria-label="Main navigation"
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled ? 'bg-brand-dark/95 backdrop-blur shadow-lg' : 'bg-brand-charcoal'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <ul className="hidden lg:flex items-center">
            <li>
              <NavLink to="/" end className={navClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about/" className={navClass}>
                About
              </NavLink>
            </li>

            {/* Services Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                className={`flex items-center gap-1.5 px-5 py-4 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-brand-red ${
                  location.pathname.startsWith('/category') ||
                  location.pathname.startsWith('/product') ||
                  location.pathname === '/services'
                    ? 'bg-brand-red'
                    : ''
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full w-[420px] bg-white shadow-2xl border-t-4 border-brand-red p-4 grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}/`}
                      className="flex items-center gap-3 rounded p-2.5 hover:bg-red-50 transition-colors group"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-10 w-10 rounded-full object-cover shrink-0 border border-gray-200"
                      />
                      <span className="font-sans text-sm font-semibold text-brand-dark group-hover:text-brand-red leading-tight">
                        {cat.name}
                      </span>
                    </Link>
                  ))}
                  <div className="col-span-2 mt-1 border-t border-gray-100 pt-2 px-1">
                    <Link
                      to="/services/"
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-red hover:text-brand-red-dark"
                    >
                      View All 13 Services / Products
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </li>

            <li>
              <NavLink to="/gallery/" className={navClass}>
                Gallery
              </NavLink>
            </li>
            <li>
              <NavLink to="/blogs/" className={navClass}>
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact/" className={navClass}>
                Contact Us
              </NavLink>
            </li>
          </ul>

          <span className="lg:hidden py-3 text-xs font-semibold uppercase tracking-widest text-gray-200">
            Menu
          </span>

          <button
            type="button"
            onClick={() => onOpenQuote('Request a Quote')}
            className="inline-flex items-center gap-2 bg-brand-red px-5 py-3.5 sm:px-6 sm:py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-red-dark"
          >
            Request a Quote
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-brand-dark border-t border-white/10 px-4 py-4 space-y-1 shadow-xl">
            <Link to="/" className="block rounded px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-white hover:bg-brand-red">
              Home
            </Link>
            <Link to="/about/" className="block rounded px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-white hover:bg-brand-red">
              About
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex w-full items-center justify-between rounded px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-white hover:bg-white/10"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l border-brand-red/60 pl-3">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}/`}
                      className="block py-2 text-sm text-gray-300 hover:text-white"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link
                    to="/services/"
                    className="block py-2 text-xs font-semibold uppercase tracking-wider text-brand-red"
                  >
                    All Services →
                  </Link>
                </div>
              )}
            </div>

            <Link to="/gallery/" className="block rounded px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-white hover:bg-brand-red">
              Gallery
            </Link>
            <Link to="/blogs/" className="block rounded px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-white hover:bg-brand-red">
              Blog
            </Link>
            <Link to="/reviews/" className="block rounded px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-white hover:bg-brand-red">
              Reviews
            </Link>
            <Link to="/locations/" className="block rounded px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-white hover:bg-brand-red">
              Locations
            </Link>
            <Link to="/contact/" className="block rounded px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-white hover:bg-brand-red">
              Contact Us
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
