import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, User } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { BLOGS } from '../data/siteData';

export default function BlogsPage() {
  return (
    <>
      <PageBanner
        title="Our Blogs"
        breadcrumbs={[{ label: 'Blogs' }]}
        subtitle="Dry dock, hydraulic, VRCS, deck machinery, and marine engineering insights."
      />

      <section className="bg-brand-gray py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOGS.map((blog) => (
              <article
                key={blog.slug}
                className="flex flex-col bg-white shadow-card overflow-hidden group border-b-4 border-transparent hover:border-brand-red transition-all"
              >
                <Link to={`/blog/${blog.slug}/`} className="h-64 overflow-hidden block bg-gray-200">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1 text-brand-red font-semibold">
                      <User className="h-3.5 w-3.5" />
                      {blog.author}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {blog.date}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-bold uppercase text-brand-dark group-hover:text-brand-red leading-tight">
                    <Link to={`/blog/${blog.slug}/`}>{blog.title}</Link>
                  </h2>
                  <p className="mt-3 flex-1 font-sans text-sm text-gray-600 leading-relaxed">
                    {blog.excerpt}
                  </p>
                  <Link
                    to={`/blog/${blog.slug}/`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-red hover:text-brand-dark"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
