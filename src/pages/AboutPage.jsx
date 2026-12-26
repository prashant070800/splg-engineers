import React from 'react';
import PageBanner from '../components/PageBanner';
import StatsBand from '../components/StatsBand';
import { ABOUT_PARAGRAPHS, CORE_STRENGTHS, COMPANY_INFO } from '../data/siteData';

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        breadcrumbs={[{ label: 'About' }]}
        subtitle={`Marine, Hydraulic & Dry Dock Engineering Specialists — Serving Vessels Since ${COMPANY_INFO.sinceYear}`}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="section-kicker section-kicker-left">Welcome to SPLG Engineers</span>
          <div className="mt-5 space-y-4 font-sans text-sm sm:text-base leading-relaxed text-gray-700">
            {ABOUT_PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <StatsBand showHeader={false} />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {CORE_STRENGTHS.map((item, idx) => (
            <div
              key={item.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase text-brand-red leading-none">
                  {item.title}
                </h2>
                <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-gray-700">
                  {item.description}
                </p>
              </div>
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover shadow-xl"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
