import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { submitInquiry } from '../utils/submitInquiry';

export default function ContactForm({ dark = false, defaultSubject = '', title, kicker }) {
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

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!formData.subject.trim()) next.subject = 'Please enter a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setStatus({ type: 'error', text: 'Please fix the highlighted fields.' });
      return;
    }
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });
    try {
      const result = await submitInquiry({
        formData,
        source: 'SPLG Engineers Contact Form',
        botcheck,
      });
      if (result.mode === 'preview') {
        setStatus({
          type: 'success',
          text: 'Validated (preview mode). Connect VITE_WEB3FORMS_ACCESS_KEY to receive live emails, or WhatsApp/call +91-7303132219.',
        });
      } else {
        setStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent. Our team will respond shortly.',
        });
      }
      setFormData({ name: '', email: '', phone: '', subject: defaultSubject, message: '' });
      setBotcheck(false);
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to send message right now. Please email splg@splgengineers.com or WhatsApp/call +91-7303132219.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = dark
    ? 'w-full bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-dark'
    : 'w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-500 focus:border-brand-red focus:outline-none';

  return (
    <div>
      {kicker && (
        <p
          className={`font-sans text-xs font-semibold uppercase tracking-[0.2em] ${
            dark ? 'text-red-100' : 'text-brand-red'
          }`}
        >
          {kicker}
        </p>
      )}
      {title && (
        <h2
          className={`mt-1 font-display text-4xl sm:text-5xl font-bold uppercase leading-none ${
            dark ? 'text-white' : 'text-brand-dark'
          }`}
        >
          {title}
        </h2>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name *"
              className={inputClass}
            />
            {errors.name && (
              <p className={`mt-1 text-xs ${dark ? 'text-yellow-200' : 'text-red-600'}`}>
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email *"
              className={inputClass}
            />
            {errors.email && (
              <p className={`mt-1 text-xs ${dark ? 'text-yellow-200' : 'text-red-600'}`}>
                {errors.email}
              </p>
            )}
          </div>
          <div>
            <input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone / Mobile Number *"
              className={inputClass}
            />
            {errors.phone && (
              <p className={`mt-1 text-xs ${dark ? 'text-yellow-200' : 'text-red-600'}`}>
                {errors.phone}
              </p>
            )}
          </div>
          <div>
            <input
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject *"
              className={inputClass}
            />
            {errors.subject && (
              <p className={`mt-1 text-xs ${dark ? 'text-yellow-200' : 'text-red-600'}`}>
                {errors.subject}
              </p>
            )}
          </div>
        </div>

        <div>
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message *"
            className={inputClass}
          />
          {errors.message && (
            <p className={`mt-1 text-xs ${dark ? 'text-yellow-200' : 'text-red-600'}`}>
              {errors.message}
            </p>
          )}
        </div>

        {status.text && (
          <div
            role="status"
            className={`flex items-start gap-2 rounded p-3 text-xs sm:text-sm ${
              status.type === 'success'
                ? dark
                  ? 'bg-emerald-900/80 text-emerald-50'
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : dark
                ? 'bg-brand-dark/90 text-yellow-200'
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

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className={`${dark ? 'btn-secondary' : 'btn-primary'} w-full sm:w-auto disabled:opacity-70`}
          >
            <Send className="h-4 w-4" />
            {submitting ? 'Sending...' : 'Submit Now'}
          </button>

          <a
            href={`https://api.whatsapp.com/send?phone=917303132219&text=${encodeURIComponent(
              [
                'Hi SPLG Engineers,',
                formData.name ? `Name: ${formData.name}` : null,
                formData.subject ? `Inquiry: ${formData.subject}` : null,
                formData.phone ? `Phone: ${formData.phone}` : null,
                formData.message ? `Message: ${formData.message}` : null,
              ]
                .filter(Boolean)
                .join('\n')
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-emerald-600 px-5 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>

          <a
            href={`tel:${COMPANY_INFO.phoneHref}`}
            className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 font-sans text-sm font-semibold uppercase tracking-wider transition-colors ${
              dark
                ? 'border-2 border-white/80 text-white hover:bg-white hover:text-brand-dark'
                : 'border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'
            }`}
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </div>
      </form>
    </div>
  );
}
