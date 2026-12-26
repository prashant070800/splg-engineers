import React, { useState } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { GALLERY_IMAGES, PRODUCTS } from '../data/siteData';

export default function GalleryPage() {
  // Show the 4 main gallery photos plus a curated tab for All Field Photos (from all 13 services!)
  const [tab, setTab] = useState('gallery');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const productPhotos = PRODUCTS.flatMap((p) =>
    p.images.map((img, i) => ({
      id: `${p.slug}-${i}`,
      image: img,
      title: p.title,
    }))
  );

  const activeList = tab === 'gallery' ? GALLERY_IMAGES : productPhotos;

  return (
    <>
      <PageBanner
        title="Our Gallery"
        breadcrumbs={[{ label: 'Gallery' }]}
        subtitle="Real onboard, dry dock, and workshop project photography from SPLG Engineers."
      />

      <section className="bg-brand-gray py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <button
              type="button"
              onClick={() => setTab('gallery')}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                tab === 'gallery'
                  ? 'bg-brand-red text-white shadow'
                  : 'bg-white text-gray-700 hover:bg-brand-dark hover:text-white'
              }`}
            >
              Featured Gallery ({GALLERY_IMAGES.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('all')}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                tab === 'all'
                  ? 'bg-brand-red text-white shadow'
                  : 'bg-white text-gray-700 hover:bg-brand-dark hover:text-white'
              }`}
            >
              All Project &amp; Service Photos ({productPhotos.length})
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {activeList.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative h-56 sm:h-64 overflow-hidden bg-brand-dark shadow-card text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                  <span className="self-end flex h-9 w-9 items-center justify-center rounded-full bg-brand-red text-white">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium text-white line-clamp-2">
                    {item.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-red"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((p) => (p - 1 + activeList.length) % activeList.length);
            }}
            aria-label="Previous"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-red"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeList[lightboxIdx].image}
              alt={activeList[lightboxIdx].title}
              className="mx-auto max-h-[80vh] object-contain shadow-2xl"
            />
            <figcaption className="mt-3 font-display text-2xl uppercase text-white">
              {activeList[lightboxIdx].title}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((p) => (p + 1) % activeList.length);
            }}
            aria-label="Next"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-red"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}
