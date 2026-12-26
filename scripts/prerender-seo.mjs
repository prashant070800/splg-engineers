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

function truncateWords(text = '', maxLen = 155) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const trimmed = lastSpace > maxLen * 0.5 ? cut.slice(0, lastSpace) : cut;
  return trimmed.replace(/[,;:\-–—]+$/, '') + '…';
}

function shortTitle(title = '', suffix = ' | SPLG Engineers', maxLen = 60) {
  const full = `${title}${suffix}`;
  if (full.length <= maxLen) return full;
  const avail = maxLen - suffix.length;
  const cut = title.slice(0, Math.max(15, avail - 1));
  const lastSpace = cut.lastIndexOf(' ');
  const trimmed = lastSpace > avail * 0.5 ? cut.slice(0, lastSpace) : cut;
  return `${trimmed.replace(/[,;:\-–—&]+$/, '').trim()}…${suffix}`;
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

function extractBestDescription(blocks = [], fallback = '') {
  const longPara = blocks.find((b) => b.type === 'p' && b.text.length >= 55)?.text;
  if (longPara) return longPara;
  const firstListItem = blocks.find((b) => b.type === 'list' && b.items?.length)?.items[0];
  if (firstListItem) return firstListItem;
  return fallback;
}

// Reusable minimal LocalBusiness reference schema for subpages (no leaked FAQPage!)
const orgSchema = {
  '@type': 'LocalBusiness',
  '@id': `${ORIGIN}/#organization`,
  name: 'SPLG Engineers',
  url: `${ORIGIN}/`,
  telephone: '+91-7303132219',
  email: 'splg@splgengineers.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kolsa Bunder, 276/16/10, Reay Rd, Darukhana, Mazgaon',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '400010',
    addressCountry: 'IN',
  },
};

function buildPageHtml({
  routePath,
  title,
  description,
  ogType = 'website',
  ogImage,
  jsonLd,
  noscriptHtml,
}) {
  const canonical =
    routePath === '/'
      ? `${ORIGIN}/`
      : `${ORIGIN}${routePath.endsWith('/') ? routePath : routePath + '/'}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(truncateWords(description, 158));
  const safeOgImg = escapeHtml(absUrl(ogImage));

  let html = templateHtml;
  // Strip homepage-only JSON-LD so FAQPage never leaks onto subpages
  html = html.replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i, '');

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
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:type" content="${ogType}" />`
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

  const pageGraph = {
    '@context': 'https://schema.org',
    '@graph': [orgSchema, ...(Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [])],
  };
  html = html.replace(
    '</head>',
    `    <script type="application/ld+json">${JSON.stringify(pageGraph)}</script>\n  </head>`
  );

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
  const canonical =
    routePath === '/'
      ? `${ORIGIN}/`
      : `${ORIGIN}${routePath.endsWith('/') ? routePath : routePath + '/'}`;
  sitemapEntries.push({ loc: canonical, priority, changefreq });

  if (routePath === '/') {
    return;
  }

  const dir = path.join(DIST, routePath.replace(/^\/+|\/+$/g, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildPageHtml(routeSpec), 'utf8');
}

// 1. Root Home (uses rich dist/index.html with LocalBusiness + OfferCatalog + FAQPage)
writeRoute({ routePath: '/', priority: '1.0', changefreq: 'weekly' });

// 2. Core Pages
writeRoute({
  routePath: '/about',
  priority: '0.8',
  title: 'About Us | SPLG Engineers Mumbai',
  description:
    'Marine & hydraulic specialists in Mumbai since 2016: Seaman Book riding squads, steering gear, deck cranes, VRCS retrofits & dry dock repairs.',
  ogImage: '/images/1771317629-2567-s1.jpg',
  jsonLd: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'About Us', item: `${ORIGIN}/about/` },
    ],
  },
  noscriptHtml: `<h1>About SPLG Engineers</h1>${ABOUT_PARAGRAPHS.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`,
});

writeRoute({
  routePath: '/services',
  priority: '0.9',
  changefreq: 'weekly',
  title: 'Marine & Hydraulic Services | SPLG Engineers',
  description:
    'Explore all 13 marine hydraulic, mechanical, automation & dry dock engineering services by SPLG Engineers across India, UAE, Singapore, Egypt & Oman.',
  ogImage: '/images/1771310586-6645-1.jpg',
  jsonLd: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${ORIGIN}/services/` },
    ],
  },
  noscriptHtml: `<h1>Marine &amp; Hydraulic Engineering Services</h1><ul>${PRODUCTS.map(
    (p) => `<li><a href="/product/${p.slug}/">${escapeHtml(p.title)}</a> — ${escapeHtml(p.summary)}</li>`
  ).join('')}</ul>`,
});

writeRoute({
  routePath: '/gallery',
  priority: '0.7',
  title: 'Project Gallery | SPLG Engineers',
  description:
    'Real onboard, dry dock, and workshop marine hydraulic engineering photographs from SPLG Engineers.',
  ogImage: '/images/1771327838-5992-pic4.jpg',
  noscriptHtml: `<h1>SPLG Engineers Project Gallery</h1><p>Photos of VRCS retrofits, steering gear overhauling, hydraulic actuators, pumps, cranes, winches, and main engine maintenance.</p>`,
});

writeRoute({
  routePath: '/blogs',
  priority: '0.8',
  changefreq: 'weekly',
  title: 'Marine Engineering Blog | SPLG Engineers',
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
  title: 'Client Reviews | SPLG Engineers',
  description:
    'Verified reviews from ship owners, fleet managers, and chief engineers who trust SPLG Engineers for dry dock and hydraulic services.',
  ogImage: '/images/1771310586-6645-1.jpg',
  noscriptHtml: `<h1>Client Reviews — SPLG Engineers</h1><p>Trusted marine and hydraulic repair partner for ship owners and fleet managers.</p>`,
});

writeRoute({
  routePath: '/locations',
  priority: '0.8',
  title: 'Service Locations | SPLG Engineers',
  description:
    'Rapid marine riding squad mobilization from Mumbai across UAE, India, Singapore, Egypt, and Oman ports and anchorages.',
  ogImage: '/images/1771310586-6645-1.jpg',
  noscriptHtml: `<h1>SPLG Engineers Service Locations</h1><ul>${SERVICE_LOCATIONS.map(
    (l) => `<li><strong>${escapeHtml(l.name)}</strong> (${escapeHtml(l.region)}): ${escapeHtml(l.details)}</li>`
  ).join('')}</ul>`,
});

writeRoute({
  routePath: '/contact',
  priority: '0.9',
  title: 'Contact SPLG Engineers | Mazgaon, Mumbai',
  description: `Contact ${COMPANY_INFO.contactPerson} at SPLG Engineers: ${COMPANY_INFO.phoneDisplay}, ${COMPANY_INFO.emails[0]}. Workshop at Darukhana, Mazgaon, Mumbai 400010.`,
  ogImage: '/images/1771310586-6645-1.jpg',
  noscriptHtml: `<h1>Contact SPLG Engineers</h1><p>${escapeHtml(COMPANY_INFO.contactPerson)} | ${escapeHtml(
    COMPANY_INFO.phoneDisplay
  )} | ${escapeHtml(COMPANY_INFO.emails.join(', '))}</p><p>${escapeHtml(COMPANY_INFO.address)}</p>`,
});

// 3. All 4 Category Pages
for (const cat of CATEGORIES) {
  const catProds = PRODUCTS.filter((p) => p.categorySlug === cat.slug);
  const titleName = cat.name.replace(/\bwork\b/i, 'Work');
  writeRoute({
    routePath: `/category/${cat.slug}`,
    priority: '0.8',
    title: shortTitle(titleName, ' | SPLG Engineers', 60),
    description: `Expert marine ${cat.name.toLowerCase()} by SPLG Engineers in Mumbai and ports worldwide. Dry dock and onboard riding squads available.`,
    ogImage: cat.image,
    jsonLd: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${ORIGIN}/services/` },
        { '@type': 'ListItem', position: 3, name: titleName, item: `${ORIGIN}/category/${cat.slug}/` },
      ],
    },
    noscriptHtml: `<h1>${escapeHtml(titleName)} — SPLG Engineers</h1><ul>${catProds
      .map((p) => `<li><a href="/product/${p.slug}/">${escapeHtml(p.title)}</a></li>`)
      .join('')}</ul>`,
  });
}

// 4. All 13 Product / Service Detail Pages
for (const p of PRODUCTS) {
  const rawDesc = extractBestDescription(p.blocks, p.summary);
  const metaDesc = truncateWords(`${p.title} by SPLG Engineers — ${rawDesc}`, 158);
  const cover = p.images[0] || '/images/1771310586-6645-1.jpg';
  const cat = CATEGORIES.find((c) => c.slug === p.categorySlug);

  writeRoute({
    routePath: `/product/${p.slug}`,
    priority: '0.9',
    title: shortTitle(p.title, ' | SPLG Engineers', 60),
    description: metaDesc,
    ogImage: cover,
    jsonLd: [
      {
        '@type': 'Service',
        name: p.title,
        description: metaDesc,
        image: p.images.map(absUrl),
        provider: { '@id': `${ORIGIN}/#organization` },
        areaServed: ['India', 'United Arab Emirates', 'Singapore', 'Egypt', 'Oman'],
      },
      {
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

// 5. All 4 Blog Articles (og:type="article", unique descriptions, Article schema)
for (const b of BLOGS) {
  const metaDesc = truncateWords(b.excerpt, 158);
  writeRoute({
    routePath: `/blog/${b.slug}`,
    priority: '0.8',
    ogType: 'article',
    title: shortTitle(b.title, ' | SPLG Blog', 60),
    description: metaDesc,
    ogImage: b.image,
    jsonLd: [
      {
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
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${ORIGIN}/blogs/` },
          { '@type': 'ListItem', position: 3, name: b.title, item: `${ORIGIN}/blog/${b.slug}/` },
        ],
      },
    ],
    noscriptHtml: `<h1>${escapeHtml(b.title)}</h1><p>Published ${escapeHtml(b.date)}</p>${renderBlocksToHtml(b.blocks)}`,
  });
}

// 6. Write dist/404.html with noindex and NO homepage canonical
let html404 = templateHtml;
html404 = html404.replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i, '');
html404 = html404.replace(/<link\s+rel="canonical"[^>]*\/>\s*/i, '');
html404 = html404.replace(
  /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/i,
  '<meta name="robots" content="noindex, nofollow" />'
);
html404 = html404.replace(/<title>[\s\S]*?<\/title>/i, '<title>Page Not Found | SPLG Engineers</title>');
fs.writeFileSync(path.join(DIST, '404.html'), html404, 'utf8');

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

console.log(`Pre-rendered ${sitemapEntries.length} static SEO pages + noindex 404.html + sitemap.xml!`);
