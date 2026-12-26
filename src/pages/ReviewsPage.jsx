import React, { useState } from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { TESTIMONIALS } from '../data/siteData';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(TESTIMONIALS);
  const [form, setForm] = useState({ name: '', rating: 5, quote: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.quote.trim()) return;
    setReviews((prev) => [
      { id: `user-${Date.now()}`, name: form.name.trim(), rating: form.rating, quote: form.quote.trim() },
      ...prev,
    ]);
    setForm({ name: '', rating: 5, quote: '' });
    setSubmitted(true);
  };

  return (
    <>
      <PageBanner
        title="Client Reviews"
        breadcrumbs={[{ label: 'Reviews' }]}
        subtitle="Feedback from ship owners, fleet managers, and chief engineers."
      />

      <section className="bg-brand-gray py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white p-7 shadow-card border-l-4 border-brand-red">
                <Quote className="h-8 w-8 text-brand-red/30 mb-3" />
                <p className="font-sans text-base italic text-gray-700 leading-relaxed">
                  “{r.quote}”
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="font-display text-2xl font-bold uppercase text-brand-dark">
                    {r.name}
                  </span>
                  <div className="flex gap-1">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white p-8 shadow-card border-t-4 border-brand-red">
              <h2 className="font-display text-3xl font-bold uppercase text-brand-dark">
                Write Your Review
              </h2>
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                    Rating
                  </label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, rating: n }))}
                        aria-label={`${n} stars`}
                      >
                        <Star
                          className={`h-6 w-6 ${
                            n <= form.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                    Your Review *
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={form.quote}
                    onChange={(e) => setForm((p) => ({ ...p, quote: e.target.value }))}
                    placeholder="Share your experience with SPLG Engineers..."
                    className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                  />
                </div>
                {submitted && (
                  <p className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 p-3 border border-emerald-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Thank you for your review! (Stored in local preview state.)
                  </p>
                )}
                <button type="submit" className="btn-primary w-full">
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
