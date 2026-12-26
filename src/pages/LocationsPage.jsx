import React from 'react';
import { MapPin, Anchor } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { SERVICE_LOCATIONS, COMPANY_INFO } from '../data/siteData';

export default function LocationsPage() {
  return (
    <>
      <PageBanner
        title="Service Locations"
        breadcrumbs={[{ label: 'Locations' }]}
        subtitle="Rapid marine riding squad mobilization across ports and anchorages in UAE, India, Singapore, Egypt, and Oman."
      />

      <section className="bg-brand-gray py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {SERVICE_LOCATIONS.map((loc) => (
              <div
                key={loc.name}
                className="bg-white p-7 shadow-card border-t-4 border-brand-red flex flex-col"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-brand-red mb-4">
                  {loc.region === 'India' ? (
                    <MapPin className="h-5 w-5" />
                  ) : (
                    <Anchor className="h-5 w-5" />
                  )}
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-red">
                  {loc.region}
                </span>
                <h2 className="mt-1 font-display text-3xl font-bold uppercase text-brand-dark leading-tight">
                  {loc.name}
                </h2>
                <p className="mt-2 font-sans text-sm text-gray-600 leading-relaxed">
                  {loc.details}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white p-3 shadow-card overflow-hidden">
            <iframe
              title="SPLG Engineers Head Office Map"
              src={COMPANY_INFO.mapEmbedUrl}
              className="w-full h-96 border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
