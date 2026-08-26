const DOMAIN = 'https://source-to-pay-erp-advisory.com';

const NAV_LINKS = [
  { href: '/pillar/contract-management-software', label: 'Contract Management' },
  { href: '/pillar/e-procurement-software', label: 'E-Procurement' },
  { href: '/pillar/strategic-sourcing-software', label: 'Sourcing' },
  { href: '/pillar/supplier-management-software', label: 'Suppliers' },
];

const FOOTER_COLUMNS = [
  {
    title: 'Pillar Guides',
    links: [
      ['/pillar/contract-management-software', 'Contract Management Software'],
      ['/pillar/e-procurement-software', 'E-Procurement Software'],
      ['/pillar/strategic-sourcing-software', 'Strategic Sourcing Software'],
      ['/pillar/supplier-management-software', 'Supplier Management Software'],
    ],
  },
  {
    title: 'Contract Systems',
    links: [
      ['/pillar/contract-management-application', 'Contract Management Application'],
      ['/pillar/oracle-fusion-contract-management', 'Oracle Fusion Contract Management'],
      ['/pillar/contract-management-app', 'Contract Management App'],
    ],
  },
  {
    title: 'Engage',
    links: [
      ['/erp-assessment', 'Book an Assessment'],
      ['/', 'Home'],
    ],
  },
];

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function nav() {
  return `<div class="announcement">Enterprise source-to-pay advisory &mdash; <strong>procurement, sourcing, supplier &amp; contract systems</strong></div>
<header class="nav">
  <div class="nav-inner">
    <a class="logo" href="/">S2P<span>·ERP</span></a>
    <nav class="nav-links">
      ${NAV_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join('\n      ')}
    </nav>
    <a class="nav-cta" href="/erp-assessment">Contact Us</a>
  </div>
</header>
<div class="nav-spacer"></div>`;
}

function footer() {
  return `<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <a class="logo" href="/">S2P<span>·ERP</span></a>
      <p>Independent advisory for enterprise source-to-pay, procurement, sourcing, supplier, and contract management system selection and implementation.</p>
    </div>
    ${FOOTER_COLUMNS.map((col) => `<div class="footer-col">
      <h4>${col.title}</h4>
      ${col.links.map(([href, label]) => `<a href="${href}">${label}</a>`).join('\n      ')}
    </div>`).join('\n    ')}
  </div>
  <div class="footer-bottom">
    <span>&copy; 2026 Source-to-Pay ERP Advisory.</span>
    <span>Independent advisory. Not affiliated with Oracle, SAP, Salesforce, or NetSuite.</span>
  </div>
</footer>`;
}

export function page({ title, description, path, jsonLd, bodyHtml }) {
  const canonical = `${DOMAIN}${path}`;
  const ldBlocks = jsonLd.map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`).join('\n');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="/assets/style.css">
${ldBlocks}
</head>
<body>
${nav()}
<main>
${bodyHtml}
</main>
${footer()}
</body>
</html>`;
}

export function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Source-to-Pay ERP Advisory',
    url: DOMAIN,
    description: 'Independent advisory for enterprise source-to-pay, procurement, sourcing, supplier, and contract management system selection and implementation.',
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${DOMAIN}${item.path}`,
    })),
  };
}

export function articleSchema({ headline, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url: `${DOMAIN}${path}`,
  };
}

export function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((qa) => ({
      '@type': 'Question',
      name: qa.q,
      acceptedAnswer: { '@type': 'Answer', text: qa.a },
    })),
  };
}

export { DOMAIN, escapeHtml };
