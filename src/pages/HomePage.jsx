import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Plus,
  Minus,
  Quote,
  Star,
  Calendar,
  Headphones,
  ZoomIn,
} from 'lucide-react';
import {
  HERO_SLIDES,
  CATEGORIES,
  ABOUT_PARAGRAPHS,
  SITE_ASSETS,
  COMPANY_INFO,
  PRODUCTS,
  CORE_STRENGTHS,
  GALLERY_IMAGES,
  TESTIMONIALS,
  BLOGS,
  FAQS,
} from '../data/siteData';
import ProductCard from '../components/ProductCard';
import StatsBand from '../components/StatsBand';
import ContactForm from '../components/ContactForm';

export default function HomePage({ onOpenQuote }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [strengthIdx, setStrengthIdx] = useState(0);
  const [testiIdx, setTestiIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(FAQS[0].id);

  useEffect(() => {
    const t = setInterval(() => {
      setSlideIdx((p) => (p + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(t);
  }, []);

  const currentStrength = CORE_STRENGTHS[strengthIdx];
  const currentTesti = TESTIMONIALS[testiIdx];
  const featuredBlog = BLOGS[0];
  const otherBlogs = BLOGS.slice(1);

  return (
    <>
      {/* 1. HERO SLIDER */}
      <section className="relative h-[520px] sm:h-[600px] lg:h-[660px] w-full overflow-hidden bg-brand-dark">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === slideIdx;
          return (
            <div
              key={slide.title}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-700 ${
                active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/60 to-brand-dark/20" />
              <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
                <div className={`max-w-2xl ${active ? 'animate-fade-up' : ''}`}>
                  <div className="border-l-4 border-brand-red pl-4 mb-4">
                    <p className="font-display text-2xl sm:text-3xl font-medium uppercase tracking-wider text-brand-red">
                      {slide.kicker}
                    </p>
                  </div>
                  {idx === 0 ? (
                    <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.98] text-white">
                      {slide.title}
                    </h1>
                  ) : (
                    <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.98] text-white">
                      {slide.title}
                    </h2>
                  )}
                  <p className="mt-4 max-w-xl font-sans text-base sm:text-lg leading-relaxed text-gray-200">
                    {slide.subtitle}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link to="/contact/" className="btn-primary">
                      Read More
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/services/"
                      className="inline-flex items-center gap-2 border-2 border-white/80 bg-white/10 px-6 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-brand-dark transition-all"
                    >
                      All Services
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 z-30 -translate-y-1/2 h-11 w-11 items-center justify-center bg-brand-dark/70 text-white hover:bg-brand-red transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 z-30 -translate-y-1/2 h-11 w-11 items-center justify-center bg-brand-dark/70 text-white hover:bg-brand-red transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 gap-2">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setSlideIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === slideIdx ? 'w-9 bg-brand-red' : 'w-2.5 bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. OUR EXPERTISE CIRCLES */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="section-kicker section-kicker-left">Our Expertise</span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-none">
              Smart Automation Services for Modern Industries
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}/`}
                className="group flex flex-col items-center text-center"
              >
                <div className="h-36 w-36 sm:h-40 sm:w-40 rounded-full p-2 border-2 border-dashed border-gray-300 transition-all group-hover:border-brand-red group-hover:scale-105">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full rounded-full object-cover shadow"
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold uppercase text-brand-dark group-hover:text-brand-red transition-colors">
                  {cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WELCOME / ABOUT */}
      <section className="bg-white py-16 lg:py-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="hidden sm:block absolute -left-4 -top-4 h-36 w-36 border-t-8 border-l-8 border-brand-red z-0" aria-hidden="true" />
                <img
                  src={SITE_ASSETS.aboutSide}
                  alt="SPLG Engineers"
                  className="relative z-10 w-full h-[400px] sm:h-[460px] object-cover shadow-2xl"
                />
                <div className="absolute -bottom-5 right-4 sm:-right-5 z-20 bg-brand-red px-7 py-5 text-white shadow-xl border-4 border-white">
                  <span className="block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-red-100">
                    Since
                  </span>
                  <strong className="block font-display text-5xl font-bold leading-none">
                    {COMPANY_INFO.sinceYear}
                  </strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 mt-4 lg:mt-0">
              <span className="section-kicker section-kicker-left">Welcome to</span>
              <h2 className="mt-2 font-display text-5xl sm:text-6xl font-bold uppercase text-brand-dark leading-none">
                {COMPANY_INFO.name}
              </h2>
              <div className="mt-6 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-gray-600">
                {ABOUT_PARAGRAPHS.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8">
                <Link to="/about/" className="btn-secondary">
                  Know More About SPLG Engineers
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES / PRODUCTS SHOWCASE */}
      <section className="bg-brand-gray py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="section-kicker section-kicker-left">Our Services</span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-none">
                Comprehensive Marine Engineering Solutions
              </h2>
            </div>
            <Link to="/services/" className="btn-primary shrink-0">
              More Detail ({PRODUCTS.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTS.slice(0, 6).map((product) => (
              <ProductCard key={product.slug} product={product} onOpenQuote={onOpenQuote} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. STATS BAND */}
      <StatsBand showHeader />

      {/* 6. MISSION / WHY US / QUALITY POLICY */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
            <div className="lg:col-span-5">
              <span className="section-kicker section-kicker-left">Our Core Strengths</span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-none">
                Why Choose Our Marine Engineering Services
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="font-sans text-sm sm:text-base text-gray-600 leading-relaxed">
                We deliver professional Marine &amp; Hydraulic Engineering solutions including dry dock support, steering gear overhauling, deck machinery repairs, VRCS retrofitting, and auxiliary engine services.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap border-b border-gray-200 mb-8">
            {CORE_STRENGTHS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStrengthIdx(idx)}
                className={`px-6 py-3.5 font-display text-2xl font-semibold uppercase tracking-wide border-b-4 -mb-[1px] transition-all ${
                  idx === strengthIdx
                    ? 'border-brand-red text-brand-red'
                    : 'border-transparent text-gray-500 hover:text-brand-dark'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 bg-brand-dark text-white shadow-card overflow-hidden">
            <div className="lg:col-span-7 min-h-[300px]">
              <img
                src={currentStrength.image}
                alt={currentStrength.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-center p-8 sm:p-12">
              <h3 className="font-display text-4xl font-bold uppercase text-brand-red leading-none">
                {currentStrength.title}
              </h3>
              <p className="mt-4 font-sans text-sm sm:text-base text-gray-300 leading-relaxed">
                {currentStrength.description}
              </p>
              <div className="mt-7">
                <Link to="/about/" className="btn-primary">
                  More Detail
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW */}
      <section className="bg-brand-gray py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="section-kicker">Our Gallery</span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-none">
              Project Gallery
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_IMAGES.map((g) => (
              <Link
                key={g.id}
                to="/gallery/"
                className="group relative h-64 sm:h-72 overflow-hidden bg-brand-dark shadow-card"
              >
                <img
                  src={g.image}
                  alt={g.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-75"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white">
                    <ZoomIn className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link to="/gallery/" className="btn-primary">
              Know More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS & CONTACT FORM */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="section-kicker section-kicker-left">What Our Clients Say</span>
                <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-none">
                  Happy Customers &amp; Clients
                </h2>

                <div className="mt-8 bg-brand-gray p-8 border-l-4 border-brand-red shadow-card">
                  <Quote className="h-9 w-9 text-brand-red/30 mb-3" />
                  <p className="font-sans text-base sm:text-lg italic leading-relaxed text-gray-700">
                    “{currentTesti.quote}”
                  </p>
                  <div className="mt-4 flex gap-1">
                    {Array.from({ length: currentTesti.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
                    <span className="font-display text-2xl font-bold uppercase text-brand-dark">
                      {currentTesti.name}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setTestiIdx((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                        }
                        aria-label="Previous review"
                        className="flex h-9 w-9 items-center justify-center bg-white border border-gray-300 hover:bg-brand-red hover:text-white transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setTestiIdx((p) => (p + 1) % TESTIMONIALS.length)}
                        aria-label="Next review"
                        className="flex h-9 w-9 items-center justify-center bg-white border border-gray-300 hover:bg-brand-red hover:text-white transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Link to="/reviews/" className="btn-primary">
                  Know More
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-brand-red p-7 sm:p-10 shadow-2xl">
              <ContactForm dark kicker="Get in Touch" title="Contact Us for Expert Guidance" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. BLOGS */}
      <section className="bg-brand-gray py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="section-kicker section-kicker-left">Marine Engineering Blogs</span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-none">
                Dry Dock, Hydraulic &amp; Marine Service Insights
              </h2>
            </div>
            <Link to="/blogs/" className="btn-primary shrink-0">
              All Blogs
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {featuredBlog && (
              <article className="lg:col-span-6 flex flex-col bg-white shadow-card overflow-hidden group">
                <Link to={`/blog/${featuredBlog.slug}/`} className="h-64 overflow-hidden block">
                  <img
                    src={featuredBlog.image}
                    alt={featuredBlog.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="text-brand-red font-semibold">By {featuredBlog.author}</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {featuredBlog.date}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase text-brand-dark group-hover:text-brand-red leading-tight">
                    <Link to={`/blog/${featuredBlog.slug}/`}>{featuredBlog.title}</Link>
                  </h3>
                  <p className="mt-2 flex-1 font-sans text-sm text-gray-600 line-clamp-3">
                    {featuredBlog.excerpt}
                  </p>
                  <Link
                    to={`/blog/${featuredBlog.slug}/`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-red hover:text-brand-dark"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            )}

            <div className="lg:col-span-6 flex flex-col gap-5 justify-between">
              {otherBlogs.map((blog) => (
                <article
                  key={blog.slug}
                  className="flex-1 bg-white p-6 shadow-card border-l-4 border-brand-red flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="text-brand-red font-semibold">By {blog.author}</span>
                      <span>{blog.date}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold uppercase text-brand-dark hover:text-brand-red leading-tight">
                      <Link to={`/blog/${blog.slug}/`}>{blog.title}</Link>
                    </h3>
                  </div>
                  <Link
                    to={`/blog/${blog.slug}/`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-dark hover:text-brand-red"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="section-kicker">Frequently Asked Questions</span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-none">
              Find Answers About Our Marine, Hydraulic &amp; Dry Dock Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id} className="border border-gray-200 bg-brand-gray">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="font-display text-2xl font-semibold uppercase text-brand-dark">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-brand-dark text-white">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-gray-200 bg-white px-6 py-4 text-sm text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-4 bg-brand-red p-8 text-white shadow-xl">
              <Headphones className="h-10 w-10 mb-4 text-red-100" />
              <h3 className="font-display text-4xl font-bold uppercase leading-none">
                Need any help!
              </h3>
              <p className="mt-3 text-sm text-red-100 leading-relaxed">
                Get expert assistance for dry dock operations, hydraulic overhauling, deck machinery repairs and main engine auxiliary systems.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuote('Technical Support Inquiry')}
                className="btn-secondary w-full mt-6"
              >
                Request a Quote
                <ChevronRight className="h-4 w-4" />
              </button>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
