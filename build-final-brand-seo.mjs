import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const productionOrigin = 'https://www.bgrecruitment.ie';
const brandNavy = '#253959';
const brandCream = '#F2EDCF';
const buildVersion = '32';
const descriptionOverrides = new Map([
  ['/blogs/', 'Practical recruitment guides for Irish employers and Filipino professionals, covering hiring briefs, applications, relocation and working in Ireland.'],
  ['/blogs/prepare-a-vacancy-brief/', 'Learn how to prepare a clear vacancy brief covering the role, essential experience, working conditions, location and hiring requirements.'],
  ['/blogs/prepare-your-cv/', 'Learn what to include in a recruitment CV for roles in Ireland, from accurate experience and qualifications to licences and contact details.'],
  ['/blogs/questions-before-relocating/', 'Review practical questions to ask before relocating for a role in Ireland, including documents, travel, accommodation and employer support.'],
  ['/why-choose-us/', 'Learn how BG Recruitment supports Irish employers through candidate sourcing, screening, documentation, permits, visas, travel and relocation.'],
]);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function plainText(value = '') {
  return value.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

function routeFor(file) {
  const relative = path.relative(dist, file).split(path.sep).join('/');
  return relative === 'index.html' ? '/' : `/${relative.replace(/index\.html$/, '')}`;
}

function pageType(route) {
  if (route === '/about-the-team/') return 'AboutPage';
  if (route === '/contact-us/') return 'ContactPage';
  if (route === '/blogs/' || route === '/jobseekers/' || route === '/sectors/') return 'CollectionPage';
  return 'WebPage';
}

function labelForRoute(route, title) {
  return route === '/' ? 'BG Solutions' : title.split('|')[0].trim();
}

function faqNodes(html) {
  const questions = [];
  for (const match of html.matchAll(/<details[^>]*>[\s\S]*?<summary[^>]*>([\s\S]*?)<\/summary>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>[\s\S]*?<\/details>/gi)) {
    const name = plainText(match[1]);
    const answer = plainText(match[2]);
    if (name && answer) questions.push({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } });
  }
  return questions;
}

function serviceNode(route, title, description, canonical) {
  const serviceRoutes = new Set(['/bg-recruitment/','/bg-remote/','/bg-consult/','/bg-construction-solutions/','/engineering-recruitment/','/healthcare-recruitment/','/logistics-recruitment/','/mechanical-recruitment/','/recruitment-from-the-philippines/','/remote-work-recruitment/']);
  if (!serviceRoutes.has(route)) return null;
  return {
    '@type': 'Service', '@id': `${canonical}#service`, name: labelForRoute(route, title), description, url: canonical,
    provider: { '@id': `${productionOrigin}/#organization` }, areaServed: { '@type': 'Country', name: 'Ireland' },
  };
}

function schemaGraph({ route, title, description, canonical, html }) {
  const label = labelForRoute(route, title);
  const graph = [
    {
      '@type': 'Organization', '@id': `${productionOrigin}/#organization`, name: 'BG Solutions',
      alternateName: ['BG Recruitment', 'BG Remote', 'BG Consult'], url: `${productionOrigin}/`,
      logo: `${productionOrigin}/assets/bg-solutions-logo.png`, email: 'info@bgrecruitment.ie', telephone: '+35316917172',
      areaServed: [{ '@type': 'Country', name: 'Ireland' }, { '@type': 'Country', name: 'Philippines' }, { '@type': 'AdministrativeArea', name: 'European Union' }],
      address: { '@type': 'PostalAddress', streetAddress: 'New Street', addressLocality: 'Ballaghaderreen', addressRegion: 'County Roscommon', addressCountry: 'IE' },
      sameAs: ['https://ie.linkedin.com/company/bg-recruitment-ireland'],
      knowsAbout: ['International recruitment','Remote staffing','Business consulting','Marketing consulting','Employment permits and relocation support'],
    },
    { '@type': 'WebSite', '@id': `${productionOrigin}/#website`, url: `${productionOrigin}/`, name: 'BG Solutions', publisher: { '@id': `${productionOrigin}/#organization` }, inLanguage: 'en-IE' },
    {
      '@type': pageType(route), '@id': `${canonical}#webpage`, url: canonical, name: title, description,
      isPartOf: { '@id': `${productionOrigin}/#website` }, about: { '@id': `${productionOrigin}/#organization` },
      primaryImageOfPage: { '@id': `${productionOrigin}/assets/bg-solutions-social.png` }, inLanguage: 'en-IE',
    },
  ];
  if (route !== '/') graph.push({ '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`, itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'BG Solutions', item: `${productionOrigin}/` },
    { '@type': 'ListItem', position: 2, name: label, item: canonical },
  ] });
  const service = serviceNode(route, title, description, canonical);
  if (service) graph.push(service);
  const faqs = faqNodes(html);
  if (faqs.length) graph.push({ '@type': 'FAQPage', '@id': `${canonical}#faq`, url: canonical, mainEntity: faqs });
  return { '@context': 'https://schema.org', '@graph': graph };
}

function stripSearchMeta(html) {
  return html
    .replace(/<link rel="canonical"[^>]*>/gi, '')
    .replace(/<link rel="alternate"[^>]*hreflang[^>]*>/gi, '')
    .replace(/<link rel="alternate"[^>]*type="text\/markdown"[^>]*>/gi, '')
    .replace(/<meta property="og:[^"]+"[^>]*>/gi, '')
    .replace(/<meta name="twitter:[^"]+"[^>]*>/gi, '')
    .replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '');
}

function headMarkup({ route, title, description, canonical, html }) {
  const schema = schemaGraph({ route, title, description, canonical, html });
  const image = `${productionOrigin}/assets/bg-solutions-social.png`;
  const markdownAlternate = route === '/' ? '<link rel="alternate" type="text/markdown" href="/index.md">' : '';
  return [
    `<link rel="canonical" href="${canonical}">`, `<link rel="alternate" hreflang="en-IE" href="${canonical}">`,
    `<link rel="alternate" hreflang="x-default" href="${canonical}">`, markdownAlternate,
    '<meta property="og:type" content="website">','<meta property="og:locale" content="en_IE">','<meta property="og:site_name" content="BG Solutions">',
    `<meta property="og:title" content="${escapeHtml(title)}">`, `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${canonical}">`, `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200">','<meta property="og:image:height" content="630">','<meta property="og:image:alt" content="BG Solutions logo">',
    '<meta name="twitter:card" content="summary_large_image">', `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`, `<meta name="twitter:image" content="${image}">`,
    '<meta name="twitter:image:alt" content="BG Solutions logo">','<link rel="manifest" href="/site.webmanifest">',
    `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n');
}

const headerLogo = '<a class="solutions-wordmark" href="/" aria-label="BG Solutions home"><img class="brand-logo brand-logo-header" src="/assets/bg-solutions-logo.png" width="916" height="459" alt="BG Solutions"></a>';
const footerLogo = '<a class="solutions-wordmark" href="/" aria-label="BG Solutions home"><img class="brand-logo brand-logo-footer" src="/assets/bg-solutions-logo-light.png" width="916" height="459" alt="BG Solutions"></a>';

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
for (const file of htmlFiles) {
  let html = fs.readFileSync(file, 'utf8');
  const route = routeFor(file);
  const redirect = /http-equiv="refresh"/i.test(html);
  const title = plainText(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || 'BG Solutions');
  const description = descriptionOverrides.get(route) || plainText(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || 'Recruitment, remote staffing and business consulting for Irish employers.');
  const canonicalRoute = redirect ? '/bg-recruitment/' : route;
  const canonical = `${productionOrigin}${canonicalRoute}`;
  html = stripSearchMeta(html)
    .replace(/<script>\(function\(\)\{try\{var t=localStorage\.getItem\('bg-theme'\);[\s\S]*?<\/script>/g, '')
    .replace(/<button class="theme-toggle"[\s\S]*?<\/button>/g, '')
    .replace(/<meta name="robots" content="[^"]*">/i, '<meta name="robots" content="noindex,nofollow">')
    .replace(/<meta name="theme-color" content="[^"]*">/i, `<meta name="theme-color" content="${brandNavy}">`)
    .replace(/<link rel="icon"[^>]*>/i, '<link rel="icon" href="/assets/favicon.png" type="image/png">')
    .replace(/\/assets\/site\.css(?:\?v=\d+)?"/g, `/assets/site.css?v=${buildVersion}"`)
    .replace(/\/assets\/site\.js(?:\?v=\d+)?"/g, `/assets/site.js?v=${buildVersion}"`)
    .replace(/<a class="solutions-wordmark" href="\/" aria-label="BG Solutions home">[\s\S]*?<\/a>/g, headerLogo);
  const footerStart = html.indexOf('<footer');
  if (footerStart >= 0) {
    html = `${html.slice(0, footerStart)}${html.slice(footerStart).replace(headerLogo, footerLogo)}`;
  }
  if (!html.includes('name="robots"')) html = html.replace('</title>', '</title><meta name="robots" content="noindex,nofollow">');
  if (!html.includes('name="theme-color"')) html = html.replace('</title>', `</title><meta name="theme-color" content="${brandNavy}">`);
  if (!html.includes('rel="icon"')) html = html.replace('</title>', '</title><link rel="icon" href="/assets/favicon.png" type="image/png">');
  html = html.replace(/<meta name="description" content="[^"]*">/i, `<meta name="description" content="${escapeHtml(description)}">`);
  html = html.replace('</head>', `${headMarkup({ route: canonicalRoute, title, description, canonical, html })}</head>`);
  fs.writeFileSync(file, html);
}

const cssPath = path.join(dist, 'assets/site.css');
let css = fs.readFileSync(cssPath, 'utf8');
const marker = '/* FINAL BG BRAND + SEARCH HANDOFF */';
const markerIndex = css.indexOf(marker);
if (markerIndex >= 0) css = css.slice(0, markerIndex).trimEnd();
css = css.split('\n').filter((line) => !line.includes('theme-toggle') && !line.includes('theme-sun') && !line.includes('theme-moon') && !line.includes('[data-theme="dark"]')).join('\n').trimEnd();
css += `

${marker}
:root{--bg:#fff;--surface:#fff;--surface-alt:#f2edcf;--surface-strong:#e7dfb9;--text:#253959;--heading:#253959;--muted:#5f6b79;--accent:#253959;--accent-strong:#1b2b45;--accent-soft:#f2edcf;--line:rgba(37,57,89,.18);--shadow:0 18px 44px rgba(37,57,89,.10);--cream:#f2edcf;--navy:#253959;--paper:#fff;--grey:#f7f7f4;--sand:#d8cf9d;--ink:#253959}
html,body{background:var(--bg);color:var(--text)}
body,h1,h2,h3,h4,h5,h6,strong,label,.field-label,.section-intro h2,.two-column-story h2{color:#253959}
p,li,td,address{color:#5f6b79} a{color:#253959}
.brand-logo{display:block!important;object-fit:contain;width:auto}.brand-logo-header{height:58px}.brand-logo-footer{height:76px;filter:none}
.header{background:#fff!important;border-bottom:1px solid rgba(37,57,89,.16)}.header .navrow{display:flex!important;align-items:center!important;flex-wrap:nowrap!important;min-height:92px!important;gap:34px!important;padding-top:0!important;padding-bottom:0!important}.header .solutions-wordmark{flex:0 0 auto}.header .navlinks{position:static!important;display:flex!important;flex:1 1 auto!important;align-items:center!important;justify-content:flex-end!important;gap:6px!important;max-width:none!important;width:auto!important;margin:0!important;padding:4px!important;border:1px solid rgba(37,57,89,.18)!important;border-radius:999px!important;background:#fff!important;white-space:nowrap!important}.header .navlinks a{color:#5f6b79;padding:9px 13px!important}.header .navlinks a:hover,.header .navlinks a[aria-current="page"]{background:#f2edcf;color:#253959!important}.header .nav-contact-link{background:#253959!important;color:#fff!important}
.page-hero,.approved-hero,.page-hero.dark,.contact-intro,.legal-hero{background:#253959!important;color:#fff!important;border-bottom:0}
.page-hero h1,.approved-hero h1,.contact-approved h1,.legal-hero h1,.page-hero h2,.approved-hero h2,.page-hero .eyebrow,.approved-hero .eyebrow,.contact-intro .eyebrow,.legal-hero .eyebrow{color:#fff!important}
.page-hero p,.approved-hero p,.contact-approved .lead,.contact-intro p,.legal-hero p{color:#e4e9f1!important}
.page-hero .btn-primary,.approved-hero .btn-primary{background:#f2edcf;color:#253959!important}.page-hero .btn-primary:hover,.approved-hero .btn-primary:hover{background:#fff;color:#253959!important}.page-hero .btn-outline,.approved-hero .btn-outline{border-color:#fff!important;color:#fff!important}.page-hero .btn-outline:hover,.approved-hero .btn-outline:hover{background:#fff;color:#253959!important}
main>.section{background:#fff!important}main>.section:nth-of-type(even){background:#f2edcf!important}main>.section:nth-of-type(odd){background:#fff!important}main>.section.universal-form-section,main>.section.support#enquire,main>.section.quick-enquiry-section{background:#fff!important}
.section-intro .eyebrow,.section .eyebrow{color:#253959!important}.solution-pillar,.approved-card,.benefit-card,.sector,.step,.expand-card,.contact-facts-grid>div{background:#fff!important;color:#253959!important}.solution-pillar h3,.approved-card h3,.benefit-card h3,.sector h3,.step h3,.expand-card h3{color:#253959!important}.solution-pillar p,.solution-pillar li,.approved-card p,.benefit-card p,.sector p,.step p,.expand-card p{color:#5f6b79!important}.approved-card:hover,.benefit-card:hover,.sector:hover{background:#253959!important;border-color:#253959!important}.approved-card:hover h3,.benefit-card:hover h3,.sector:hover h3,.approved-card:hover p,.benefit-card:hover p,.sector:hover p,.approved-card:hover li,.benefit-card:hover li,.sector:hover li{color:#fff!important}
.page-cta,main>.page-cta{background:#253959!important;color:#fff!important}.page-cta h2,.page-cta .eyebrow{color:#fff!important}.page-cta p{color:#e4e9f1!important}.page-cta .btn-primary{background:#f2edcf;color:#253959!important}.page-cta .btn-primary:hover{background:#fff;color:#253959!important}
.universal-form-section,.section.support#enquire{background:#fff!important}.universal-enquiry-card,.employer-enquiry-card,.quick-enquiry-form{background:#fff!important;border-color:rgba(37,57,89,.20)!important;color:#253959!important}.homepage-employer-form input,.homepage-employer-form select,.homepage-employer-form textarea{background:#fff!important;color:#253959!important;border-color:rgba(37,57,89,.28)!important}.homepage-employer-form .btn[type="submit"]{background:#253959;color:#fff!important}
.footer{background:#253959!important;color:#fff;border-top:0}.footer h3,.footer a,.footer address,.footer-brand p,.footer-bottom{color:#fff!important}.footer .solutions-wordmark{display:inline-flex}.footer-bottom{border-top-color:rgba(255,255,255,.20)}.responsive-table thead th,thead th{background:#253959!important;color:#fff!important}.legal-toc,.legal-callout{background:#fff}
@media(max-width:900px){.header .navrow{display:grid!important;grid-template-columns:1fr!important;gap:10px!important;padding-top:12px!important;padding-bottom:12px!important}.header .solutions-wordmark{justify-self:center}.header .navlinks{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;width:100%!important;border-radius:16px!important}.header .navlinks a{white-space:normal!important;text-align:center!important;min-height:42px!important}.brand-logo-header{height:52px}.brand-logo-footer{height:68px}}
@media(max-width:560px){.header .navlinks{grid-template-columns:repeat(2,minmax(0,1fr))!important}.header .navlinks a{background:#fff!important;color:#253959!important}.header .nav-contact-link{background:#253959!important;color:#fff!important}}
`;
fs.writeFileSync(cssPath, css);

const jsPath = path.join(dist, 'assets/site.js');
let js = fs.readFileSync(jsPath, 'utf8');
const themeMarker = '/* DAY NIGHT THEME */';
const themeIndex = js.indexOf(themeMarker);
if (themeIndex >= 0) js = `${js.slice(0, themeIndex).trimEnd()}\n`;
fs.writeFileSync(jsPath, js);

const publicRoutes = htmlFiles.map(routeFor).filter((route) => route !== '/employers/').sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicRoutes.map((route) => `  <url><loc>${productionOrigin}${route}</loc><lastmod>2026-12-18</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `# BG Solutions review build. Page-level noindex remains until production launch approval.\nUser-agent: *\nAllow: /\n\nContent-Signal: search=yes, ai-input=yes, ai-train=no\n\nSitemap: ${productionOrigin}/sitemap.xml\n`);
fs.writeFileSync(path.join(dist, 'site.webmanifest'), JSON.stringify({ name:'BG Solutions', short_name:'BG Solutions', description:'Recruitment, remote staffing and business consulting for Irish employers.', start_url:'/', display:'standalone', background_color:'#ffffff', theme_color:brandNavy, icons:[{src:'/assets/favicon.png',sizes:'256x256',type:'image/png'}] }, null, 2));
fs.writeFileSync(path.join(dist, 'llms.txt'), `# BG Solutions\n\n> BG Solutions supports Irish employers through international recruitment, remote staffing and business consulting.\n\n## Core services\n- [BG Recruitment](${productionOrigin}/bg-recruitment/): Skilled workers recruited from the Philippines, including screening, permits, visas, travel and relocation coordination.\n- [BG Remote](${productionOrigin}/bg-remote/): Remote professionals matched to the employer's hours, tools and way of working.\n- [BG Consult](${productionOrigin}/bg-consult/): Practical operations, management and marketing support.\n\n## Key resources\n- [Jobseekers](${productionOrigin}/jobseekers/)\n- [About BG Solutions](${productionOrigin}/about-the-team/)\n- [Contact BG Solutions](${productionOrigin}/contact-us/)\n- [Recruitment guides](${productionOrigin}/blogs/)\n\n## Contact\n- Email: info@bgrecruitment.ie\n- Phone: +353 1 691 7172\n- Ireland office: New Street, Ballaghaderreen, County Roscommon\n\nConfirm current vacancies, processing times and service availability directly with BG Solutions.\n`);
fs.writeFileSync(path.join(dist, 'index.md'), `# BG Solutions\n\nBG Solutions helps Irish employers hire, scale and grow through international recruitment, remote staffing and business consulting.\n\n## Three Ways We Help Your Business\n\n### BG Recruitment\nBG Recruitment sources experienced professionals from the Philippines and supports screening, permits, visas, travel and relocation. [Learn about BG Recruitment](${productionOrigin}/bg-recruitment/).\n\n### BG Remote\nBG Remote matches experienced professionals to an employer's hours, tools and way of working without relocation. [Learn about BG Remote](${productionOrigin}/bg-remote/).\n\n### BG Consult\nBG Consult provides practical operations, management and marketing support for growing businesses. [Learn about BG Consult](${productionOrigin}/bg-consult/).\n\n## Contact\nTell BG Solutions what your business needs through the [contact page](${productionOrigin}/contact-us/), email info@bgrecruitment.ie or call +353 1 691 7172.\n`);
fs.writeFileSync(path.join(dist, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/\n  Link: </index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"\n\n/index.md\n  Content-Type: text/markdown; charset=utf-8\n\n/llms.txt\n  Content-Type: text/plain; charset=utf-8\n`);
fs.writeFileSync(path.join(dist, '404.html'), `<!doctype html><html lang="en-IE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page Not Found | BG Solutions</title><link rel="stylesheet" href="/assets/site.css?v=${buildVersion}"><link rel="icon" href="/assets/favicon.png" type="image/png"></head><body><main class="page-hero"><div class="wrap"><div><p class="eyebrow">404</p><h1>We Couldn't Find That Page.</h1><p>The page may have moved. Return to BG Solutions or contact our team.</p><div class="actions"><a class="btn btn-primary" href="/">Go to BG Solutions</a><a class="btn btn-outline" href="/contact-us/">Contact Us</a></div></div></div></main></body></html>`);
console.log(`Updated ${htmlFiles.length} HTML files with BG brand and search metadata.`);
