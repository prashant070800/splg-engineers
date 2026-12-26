import React from 'react';
import { Phone, Mail, MapPin, User, MessageCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ContactForm from '../components/ContactForm';
import { COMPANY_INFO } from '../data/siteData';

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        breadcrumbs={[{ label: 'Contact Us' }]}
        subtitle="Reach our Mumbai engineering desk for dry dock planning, spares, or urgent riding squad mobilization."
      />

      <section className="bg-brand-gray py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 shadow-card">
              <ContactForm kicker="Get In Touch" title="Contact Us for Expert Guidance" />
            </div>

            <div className="lg:col-span-5 bg-brand-dark p-8 sm:p-10 text-white shadow-xl flex flex-col justify-between">
              <div>
                <span className="inline-block border-l-4 border-brand-red pl-3 text-xs font-semibold uppercase tracking-[0.2em] text-red-200">
                  {COMPANY_INFO.name}
                </span>
                <h2 className="mt-2 font-display text-4xl font-bold uppercase leading-none">
                  Our Full Info
                </h2>

                <ul className="mt-7 space-y-5 text-sm">
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-red text-white">
                      <User className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400">Contact Person</p>
                      <p className="text-base font-medium text-white">{COMPANY_INFO.contactPerson}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-red text-white">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400">Phone / WhatsApp</p>
                      <a href={`tel:${COMPANY_INFO.phoneHref}`} className="text-base font-medium hover:text-brand-red">
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-red text-white">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400">Email Address</p>
                      {COMPANY_INFO.emails.map((email) => (
                        <a key={email} href={`mailto:${email}`} className="block text-sm sm:text-base font-medium hover:text-brand-red break-all">
                          {email}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-red text-white">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400">Address Info</p>
                      <p className="text-sm text-gray-200 leading-relaxed">{COMPANY_INFO.address}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href="https://splgengineers.com"
                  className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-brand-dark"
                >
                  splgengineers.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <iframe
          title="SPLG Engineers Location Map"
          src={COMPANY_INFO.mapEmbedUrl}
          className="w-full h-96 border-0"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
