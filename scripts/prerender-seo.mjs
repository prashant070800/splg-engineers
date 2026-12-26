import fs from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://splgengineers.com';
const DIST = path.resolve('dist');
const TODAY = new Date().toISOString().slice(0, 10);

// Safely import siteData.js as a pure data module (replacing Vite's import.meta.env)
const rawSiteData = fs
  .readFileSync(path.resolve('src/data/siteData.js'), 'utf8')
  .replace(/import\.meta\.env\.[A-Z0-9_]+/g, '""');
const tmpModPath = path.resolve('scripts/.tmp-sitedata.mjs');
fs.writeFileSync(tmpModPath, rawSiteData, 'utf8');
let siteData;
try {
  siteData = await import(`file://${tmpModPath.replace(/\\/g, '/')}?t=${Date.now()}`);
} finally {
  fs.rmSync(tmpModPath, { force: true });
}

const { CATEGORIES, PRODUCTS, BLOGS, ABOUT_PARAGRAPHS, COMPANY_INFO, SERVICE_LOCATIONS } = siteData;

const templateHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function absUrl(p = '') {
  if (!p) return `${ORIGIN}/images/1771310586-6645-1.jpg`;
  if (p.startsWith('http')) return p;
  return `${ORIGIN}${p.startsWith('/') ? p : '/' + p}`;
}

function renderBlocksToHtml(blocks = []) {
  return blocks
    .map((b) => {
      if (b.type === 'heading') return `<h3>${escapeHtml(b.text)}</h3>`;
      if (b.type === 'list') {
        return `<ul>${b.items.map((it) => `<li>${escapeHtml(it)}</li>`).join('')}</ul>`;
      }
      return `<p>${escapeHtml(b.text)}</p>`;
    })
    .join('\n');
}

function buildPageHtml({ routePath, title, description, ogImage, jsonLd, noscriptHtml }) {
  const canonical = routePath === '/' ? `${ORIGIN}/` : `${ORIGIN}${routePath.endsWith('/') ? routePath : routePath + '/'}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeOgImg = escapeHtml(absUrl(ogImage));

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:image" content="${safeOgImg}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:image" content="${safeOgImg}" />`
  );

  if (jsonLd) {
    const ldScript = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
    html = html.replace('</head>', `    ${ldScript}\n  </head>`);
  }

  if (noscriptHtml) {
    html = html.replace(
      /<noscript>[\s\S]*?<\/noscript>/i,
      `<noscript><div style="max-width:900px;margin:0 auto;padding:24px;font-family:Arial,sans-serif;">${noscriptHtml}</div></noscript>`
    );
  }

  return html;
}

const sitemapEntries = [];
function writeRoute(routeSpec) {
  const { routePath, priority = '0.8', changefreq = 'monthly' } = routeSpec;
  const canonical = routePath === '/' ? `${ORIGIN}/` : `${ORIGIN}${routePath.endsWith('/') ? routePath : routePath + '/'}`;
  sitemapEntries.push({ loc: canonical, priority, changefreq });

  if (routePath === '/') {
    // Keep root dist/index.html intact (already rich with LocalBusiness + FAQPage schema)
    return;
  }

  const dir = path.join(DIST, routePath.replace(/^\/+|\/+$/g, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildPageHtml(routeSpec), 'utf8');
}

// 1. Root Home
writeRoute({ routePath: '/', priority: '1.0', changefreq: 'weekly' });

// 2. Core Pages
writeRoute({
  routePath: '/about',
  priority: '0.8',
  title: 'About Us | SPLG Engineers — Marine & Hydraulic Specialists Since 2016',
  description:
    'Learn about SPLG Engineers in Mumbai: Seaman Book hydraulic riding squads, steering gear overhauling, deck cranes, VRCS retrofits, anchor windlasses, and dry dock support worldwide.',
  ogImage: '/images/1771317629-2567-s1.jpg',
  noscriptHtml: `<h1>About SPLG Engineers</h1>${ABOUT_PARAGRAPHS.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`,
});

writeRoute({
  routePath: '/services',
  priority: '0.9',
  changefreq: 'weekly',
  title: 'Marine & Hydraulic Engineering Services | SPLG Engineers',
  description:
    'Browse all 13 marine hydraulic, mechanical, automation, and dry dock engineering services offered by SPLG Engineers across India, UAE, Singapore, Egypt, and Oman.',
  ogImage: '/images/1771310586-6645-1.jpg',
  noscriptHtml: `<h1>Marine & Hydraulic Engineering Services</h1><ul>${PRODUCTS.map(
    (p) => `<li><a href="/product/${p.slug}/">${escapeHtml(p.title)}</a> — ${escapeHtml(p.summary)}</li>`
  ).join('')}</ul>`,
});

writeRoute({
  routePath: '/gallery',
  priority: '0.7',
  title: 'Project Gallery | SPLG Engineers — Onboard & Dry Dock Work',
  description:
    'Real onboard, dry dock, and workshop marine hydraulic engineering photographs from SPLG Engineers.',
  ogImage: '/images/1771327838-5992-pic4.jpg',
  noscriptHtml: `<h1>SPLG Engineers Project Gallery</h1><p>Photos of VRCS retrofits, steering gear overhauling, hydraulic actuators, pumps, cranes, winches, and main engine maintenance.</p>`,
});

writeRoute({
  routePath: '/blogs',
  priority: '0.8',
  changefreq: 'weekly',
  title: 'Marine Engineering Blog & Insights | SPLG Engineers',
  description:
    'Technical guides on steering gear overhauling, VRCS retrofitting, deck cranes, mooring winches, and ME Alpha Lubricator services.',
  ogImage: '/images/1771331487-6586-thum1.jpg',
  noscriptHtml: `<h1>Marine Engineering Blogs</h1><ul>${BLOGS.map(
    (b) => `<li><a href="/blog/${b.slug}/">${escapeHtml(b.title)}</a> — ${escapeHtml(b.excerpt)}</li>`
  ).join('')}</ul>`,
});

writeRoute({
  routePath: '/reviews',
  priority: '0.7',
  title: 'Client Reviews & Testimonials | SPLG Engineers',
  description:
    'Read verified client reviews from ship owners, fleet managers, and chief engineers who trust SPLG Engineers for dry dock and hydraulic services.',
  ogImage: '/images/1771310586-6645-1.jpg',
  noscriptHtml: `<h1>Client Reviews — SPLG Engineers</h1><p>Trusted marine and hydraulic repair partner for ship owners and fleet managers.</p>`,
});

writeRoute({
  routePath: '/locations',
  priority: '0.8',
  title: 'Service Locations — Mumbai, UAE, Singapore, Egypt & Oman | SPLG Engineers',
  description:
    'SPLG Engineers provides rapid marine riding squad mobilization from Mumbai across UAE, India, Singapore, Egypt, and Oman ports and anchorages.',
  ogImage: '/images/1771310586-6645-1.jpg',
  noscriptHtml: `<h1>SPLG Engineers Service Locations</h1><ul>${SERVICE_LOCATIONS.map(
    (l) => `<li><strong>${escapeHtml(l.name)}</strong> (${escapeHtml(l.region)}): ${escapeHtml(l.details)}</li>`
  ).join('')}</ul>`,
});

writeRoute({
  routePath: '/contact',
  priority: '0.9',
  title: 'Contact SPLG Engineers | Darukhana, Mazgaon, Mumbai',
  description: `Contact ${COMPANY_INFO.contactPerson} at SPLG Engineers: ${COMPANY_INFO.phoneDisplay}, ${COMPANY_INFO.emails[0]}. Workshop at ${COMPANY_INFO.address}.`,
  ogImage: '/images/1771310586-6645-1.jpg',
  noscriptHtml: `<h1>Contact SPLG Engineers</h1><p>${escapeHtml(COMPANY_INFO.contactPerson)} | ${escapeHtml(
    COMPANY_INFO.phoneDisplay
  )} | ${escapeHtml(COMPANY_INFO.emails.join(', '))}</p><p>${escapeHtml(COMPANY_INFO.address)}</p>`,
});

// 3. All 4 Category Pages
for (const cat of CATEGORIES) {
  const catProds = PRODUCTS.filter((p) => p.categorySlug === cat.slug);
  writeRoute({
    routePath: `/category/${cat.slug}`,
    priority: '0.8',
    title: `${cat.name} | SPLG Engineers — Marine & Industrial Services`,
    description: `Expert ${cat.name.toLowerCase()} by SPLG Engineers in Mumbai and ports worldwide. Dry dock and onboard marine riding squads available.`,
    ogImage: cat.image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${ORIGIN}/services/` },
        { '@type': 'ListItem', position: 3, name: cat.name, item: `${ORIGIN}/category/${cat.slug}/` },
      ],
    },
    noscriptHtml: `<h1>${escapeHtml(cat.name)} — SPLG Engineers</h1><ul>${catProds
      .map((p) => `<li><a href="/product/${p.slug}/">${escapeHtml(p.title)}</a></li>`)
      .join('')}</ul>`,
  });
}

// 4. All 13 Product / Service Detail Pages
for (const p of PRODUCTS) {
  const firstText = p.blocks.find((b) => b.type === 'p' && b.text.length > 40)?.text || p.summary;
  const metaDesc = `${p.title} by SPLG Engineers — ${firstText}`.slice(0, 160);
  const cover = p.images[0] || '/images/1771310586-6645-1.jpg';
  const cat = CATEGORIES.find((c) => c.slug === p.categorySlug);

  writeRoute({
    routePath: `/product/${p.slug}`,
    priority: '0.9',
    title: `${p.title} | SPLG Engineers`,
    description: metaDesc,
    ogImage: cover,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: p.title,
        description: metaDesc,
        image: p.images.map(absUrl),
        provider: {
          '@type': 'LocalBusiness',
          name: 'SPLG Engineers',
          url: `${ORIGIN}/`,
          telephone: '+91-7303132219',
        },
        areaServed: ['India', 'United Arab Emirates', 'Singapore', 'Egypt', 'Oman'],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${ORIGIN}/services/` },
          ...(cat
            ? [{ '@type': 'ListItem', position: 3, name: cat.name, item: `${ORIGIN}/category/${cat.slug}/` }]
            : []),
          {
            '@type': 'ListItem',
            position: cat ? 4 : 3,
            name: p.title,
            item: `${ORIGIN}/product/${p.slug}/`,
          },
        ],
      },
    ],
    noscriptHtml: `<h1>${escapeHtml(p.title)}</h1>${renderBlocksToHtml(p.blocks)}<p><a href="/contact/">Request a Quote</a> · Call ${escapeHtml(
      COMPANY_INFO.phoneDisplay
    )}</p>`,
  });
}

// 5. All 4 Blog Articles
for (const b of BLOGS) {
  const metaDesc = b.excerpt.slice(0, 160);
  writeRoute({
    routePath: `/blog/${b.slug}`,
    priority: '0.8',
    title: `${b.title} | SPLG Engineers Blog`,
    description: metaDesc,
    ogImage: b.image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: b.title,
      description: metaDesc,
      image: absUrl(b.image),
      datePublished: b.date,
      author: { '@type': 'Organization', name: 'SPLG Engineers' },
      publisher: {
        '@type': 'Organization',
        name: 'SPLG Engineers',
        logo: { '@type': 'ImageObject', url: `${ORIGIN}/images/1771308294-9583-logo-2.png` },
      },
      mainEntityOfPage: `${ORIGIN}/blog/${b.slug}/`,
    },
    noscriptHtml: `<h1>${escapeHtml(b.title)}</h1><p>Published ${escapeHtml(b.date)}</p>${renderBlocksToHtml(b.blocks)}`,
  });
}

// 6. Write dist/404.html fallback for SPA routes
fs.writeFileSync(path.join(DIST, '404.html'), templateHtml, 'utf8');

// 7. Write complete multi-page sitemap.xml (dist/sitemap.xml & public/sitemap.xml)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.resolve('public/sitemap.xml'), sitemapXml, 'utf8');

console.log(`Pre-rendered ${sitemapEntries.length} static SEO pages + 404.html + sitemap.xml!`);
