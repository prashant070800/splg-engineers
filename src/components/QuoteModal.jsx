import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, AlertCircle, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { submitInquiry } from '../utils/submitInquiry';

export default function QuoteModal({ isOpen, defaultSubject = '', onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: defaultSubject,
    message: '',
  });
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, subject: defaultSubject }));
    setBotcheck(false);
    setErrors({});
    setStatus({ type: 'idle', text: '' });
  }, [defaultSubject, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Name is required.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Valid email is required.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Valid phone number is required.';
    }
    if (!formData.subject.trim()) next.subject = 'Service or subject is required.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const result = await submitInquiry({
        formData,
        source: 'SPLG Engineers Request a Quote Modal',
        botcheck,
      });
      if (result.mode === 'preview') {
        setStatus({
          type: 'success',
          text: 'Quote validated (preview mode). Connect VITE_WEB3FORMS_ACCESS_KEY to enable live email delivery, or WhatsApp/call +91-7303132219.',
        });
      } else {
        setStatus({
          type: 'success',
          text: 'Quote request submitted! Our engineers will get back to you promptly.',
        });
      }
      setFormData({ name: '', email: '', phone: '', subject: defaultSubject, message: '' });
      setBotcheck(false);
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not send request right now. Please email splg@splgengineers.com or WhatsApp/call +91-7303132219.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white shadow-2xl overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-brand-dark px-6 py-5 text-white flex items-center justify-between border-b-4 border-brand-red">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">
              Fast Response
            </p>
            <h2
              id="quote-modal-title"
              className="font-display text-3xl font-bold uppercase leading-none mt-0.5"
            >
              Request a Quote / Call Back
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-red transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          {/* Hidden honeypot field for spam bots */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            className="hidden"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-name" className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                Name *
              </label>
              <input
                id="quote-name"
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData((p) => ({ ...p, name: e.target.value }));
                  if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                }}
                placeholder="Your full name"
                className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="quote-phone" className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                Phone / WhatsApp *
              </label>
              <input
                id="quote-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => {
                  setFormData((p) => ({ ...p, phone: e.target.value }));
                  if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                }}
                placeholder="+91-XXXXXXXXXX"
                className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="quote-email" className="block text-xs font-semibold uppercase text-gray-600 mb-1">
              Email Address *
            </label>
            <input
              id="quote-email"
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData((p) => ({ ...p, email: e.target.value }));
                if (errors.email) setErrors((p) => ({ ...p, email: '' }));
              }}
              placeholder="name@company.com"
              className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="quote-subject" className="block text-xs font-semibold uppercase text-gray-600 mb-1">
              Service / Vessel Subject *
            </label>
            <input
              id="quote-subject"
              type="text"
              value={formData.subject}
              onChange={(e) => {
                setFormData((p) => ({ ...p, subject: e.target.value }));
                if (errors.subject) setErrors((p) => ({ ...p, subject: '' }));
              }}
              placeholder="e.g., Steering Gear Overhaul at Mumbai"
              className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
            />
            {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
          </div>

          <div>
            <label htmlFor="quote-message" className="block text-xs font-semibold uppercase text-gray-600 mb-1">
              Scope / Port &amp; ETA (Optional)
            </label>
            <textarea
              id="quote-message"
              rows="3"
              value={formData.message}
              onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
              placeholder="Share port location, vessel ETA, and required technical work..."
              className="w-full border border-gray-300 px-3.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
            />
          </div>

          {status.text && (
            <div
              role="status"
              className={`flex items-start gap-2 rounded p-3 text-xs ${
                status.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              )}
              <span>{status.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full disabled:opacity-70"
          >
            <Send className="h-4 w-4" />
            {submitting ? 'Submitting...' : 'Submit Request'}
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <a
              href={`https://api.whatsapp.com/send?phone=917303132219&text=${encodeURIComponent(
                [
                  'Hi SPLG Engineers, I would like to request a quote:',
                  formData.name ? `Name: ${formData.name}` : null,
                  formData.subject ? `Service/Vessel: ${formData.subject}` : null,
                  formData.phone ? `Phone: ${formData.phone}` : null,
                  formData.email ? `Email: ${formData.email}` : null,
                  formData.message ? `Details: ${formData.message}` : null,
                ]
                  .filter(Boolean)
                  .join('\n')
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 px-4 py-2.5 font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Send on WhatsApp
            </a>
            <a
              href={`tel:${COMPANY_INFO.phoneHref}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-brand-dark px-4 py-2.5 font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-dark transition-colors hover:bg-brand-dark hover:text-white"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
