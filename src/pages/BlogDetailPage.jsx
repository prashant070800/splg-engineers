import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { BLOGS } from '../data/siteData';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const blog = BLOGS.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <>
        <PageBanner title="Article Not Found" breadcrumbs={[{ label: 'Blogs', to: '/blogs/' }]} />
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <Link to="/blogs/" className="btn-primary">
            Back to Blogs
          </Link>
        </div>
      </>
    );
  }

  const recent = BLOGS.filter((b) => b.slug !== blog.slug);

  return (
    <>
      <PageBanner
        title={blog.title}
        breadcrumbs={[
          { label: 'Blogs', to: '/blogs/' },
          { label: blog.title },
        ]}
      />

      <section className="bg-brand-gray py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <article className="lg:col-span-8 bg-white shadow-card overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-72 sm:h-96 object-cover"
              />
              <div className="p-7 sm:p-10">
                <div className="flex flex-wrap items-center gap-5 text-xs text-gray-500 border-b border-gray-100 pb-4">
                  <span className="inline-flex items-center gap-1.5 text-brand-red font-semibold">
                    <User className="h-3.5 w-3.5" />
                    By {blog.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {blog.date}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-4xl font-bold uppercase text-brand-dark leading-tight">
                  {blog.title}
                </h2>

                <div className="mt-5 space-y-4 font-sans text-base leading-relaxed text-gray-700">
                  {blog.blocks.map((block, i) =>
                    block.type === 'list' ? (
                      <ul key={i} className="list-disc pl-6 space-y-1.5">
                        {block.items.map((it, j) => (
                          <li key={j}>{it}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i}>{block.text}</p>
                    )
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <Link
                    to="/blogs/"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-dark hover:text-brand-red"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to All Blogs
                  </Link>
                </div>
              </div>
            </article>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 shadow-card border-t-4 border-brand-red">
                <h3 className="font-display text-2xl font-bold uppercase text-brand-dark mb-4">
                  Recent Posts
                </h3>
                <ul className="space-y-4">
                  {recent.map((post) => (
                    <li key={post.slug} className="flex gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-16 w-20 object-cover shrink-0"
                      />
                      <div>
                        <span className="text-[11px] text-gray-500">{post.date}</span>
                        <Link
                          to={`/blog/${post.slug}/`}
                          className="block font-display text-xl font-semibold leading-tight text-brand-dark hover:text-brand-red"
                        >
                          {post.title}
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
