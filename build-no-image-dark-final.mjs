import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

for (const file of walk(dist).filter(file => file.endsWith('.html'))) {
  let html = fs.readFileSync(file, 'utf8');
  html = html
    .replace(/<img\b[^>]*>/gi, '')
    .replace(/<figure([^>]*)>\s*<\/figure>/gi, '')
    .replace(/\/assets\/site\.css(?:\?v=\d+)?"/g, '/assets/site.css?v=28"')
    .replace(/\/assets\/site\.js(?:\?v=\d+)?"/g, '/assets/site.js?v=28"');
  fs.writeFileSync(file, html);
}

const cssPath = path.join(dist, 'assets/site.css');
let css = fs.readFileSync(cssPath, 'utf8');
const marker = '/* DARK NO-IMAGE FINAL */';
const markerIndex = css.indexOf(marker);
if (markerIndex >= 0) css = css.slice(0, markerIndex).trimEnd();

css += `

/* DARK NO-IMAGE FINAL */
:root{
  --navy:#13233c;
  --navy-2:#1d3456;
  --navy-3:#28456f;
  --cream:#f2edcf;
  --sand:#d9cf9a;
  --paper:#13233c;
  --grey:#1d3456;
  --line:rgba(242,237,207,.20);
  --ink:#f8f5e5;
  --muted:#b8c3d2;
}
html{background:var(--navy);scroll-padding-top:86px}
body{background:var(--navy);color:var(--ink)}
img{display:none!important}
p{color:var(--muted)}
h1,h2,h3,h4,.field-label,strong{color:var(--ink)}
.wrap{max-width:1220px}
.section{padding:86px 0}
.eyebrow{color:var(--sand)!important;text-transform:uppercase;letter-spacing:.16em;font-size:10px}
.section-intro{max-width:none;margin:0 0 40px;text-align:left}
.section-intro h2{max-width:760px;color:var(--ink)!important}
.section-intro p{margin:0;max-width:720px;color:var(--muted)!important}
.icon{color:currentColor}

/* Header */
.header{background:rgba(19,35,60,.98);border-bottom:1px solid var(--line);backdrop-filter:blur(16px)}
.header .navrow{min-height:74px;grid-template-columns:auto 1fr;column-gap:42px}
.solutions-wordmark{color:var(--ink);font-weight:700;letter-spacing:-.02em}
.solutions-wordmark strong{color:var(--cream)}
.header .navlinks{justify-content:center;gap:6px!important;border:1px solid var(--line);border-radius:999px;padding:4px!important;max-width:650px;margin-left:auto}
.header .navlinks a{color:#d7deea;border-radius:999px;padding:8px 14px!important;font-size:10px;line-height:1.25;min-height:0!important}
.header .navlinks a:hover,.header .navlinks a[aria-current=page]{background:var(--cream);color:var(--navy)!important;text-decoration:none}
.header .nav-contact-link{background:transparent!important;color:#d7deea!important}
.header .nav-contact-link:hover,.header .nav-contact-link[aria-current=page]{background:var(--cream)!important;color:var(--navy)!important}
.menu-toggle,.header-contact{display:none!important}

/* Hero sections */
.page-hero,.approved-hero,.page-hero.dark,.contact-intro{background:var(--navy)!important;color:var(--ink);border-bottom:0}
.page-hero{padding:82px 0 76px}
.page-hero.split>.wrap,.contact-intro-grid{display:block!important}
.page-hero.split>.wrap>div,.contact-intro-grid>div:first-child{max-width:770px}
.page-hero h1,.approved-hero h1,.contact-approved h1{color:var(--cream)!important;font-size:clamp(48px,6.3vw,82px);line-height:.98;letter-spacing:-.065em;margin-bottom:28px}
.page-hero p,.approved-hero p,.contact-approved .lead{max-width:650px;color:var(--muted)!important;font-size:14px;line-height:1.8}
.page-hero .actions{margin-top:30px}
.approved-hero .expanded-photo,.contact-intro-grid img{display:none!important}
.btn{border-radius:999px;min-height:42px;padding:11px 20px}
.btn-primary{background:var(--cream);color:var(--navy)}
.btn-primary:hover{background:#fff9d9;color:var(--navy)}
.btn-outline{border-color:var(--cream)!important;color:var(--cream)!important}
.btn-outline:hover{background:var(--cream);color:var(--navy)!important}
.text-link{color:var(--cream)}

/* Alternating dark sections */
main>.section:nth-of-type(even),main>.support,main>.process,main>.industries,main>.faq{background:var(--navy-2)!important}
main>.section:nth-of-type(odd){background:var(--navy)!important}
.page-cta{background:var(--cream)!important;color:var(--navy);text-align:left;padding:68px 0}
.page-cta .wrap{display:flex;align-items:center;justify-content:space-between;gap:32px}
.page-cta h2{color:var(--navy)!important;max-width:700px}
.page-cta p{color:#4f5f73!important;margin:12px 0 0}
.page-cta .actions{margin-left:auto;flex:none}
.page-cta .btn-primary{background:var(--navy);color:var(--cream)}
.page-cta .btn-outline{border-color:var(--navy)!important;color:var(--navy)!important}

/* Cards, lists and service rows */
.solution-pillar-grid{display:grid;grid-template-columns:1fr;gap:0}
.solution-pillar{display:grid!important;grid-template-columns:minmax(220px,.55fr) 1fr!important;gap:32px;align-items:center;background:transparent!important;border:0!important;border-top:1px solid var(--line)!important;border-radius:0!important;padding:28px 0!important;color:var(--ink)}
.solution-pillar:last-child{border-bottom:1px solid var(--line)!important}
.solution-pillar>*{min-width:0}
.solution-pillar h3{font-size:30px;color:var(--cream)!important}
.solution-pillar p,.solution-pillar li{color:var(--muted)!important}
.solution-pillar .card-link{color:var(--cream)}
.approved-card-grid,.benefit-grid,.approved-four-grid,.approved-six-grid{gap:16px!important}
.approved-card,.benefit-card,.sector,.vacancy-list article,.contact-facts-grid>div,.expand-card,.step{background:var(--navy)!important;border:1px solid var(--line)!important;border-radius:16px!important;box-shadow:none!important;color:var(--ink)!important}
.approved-card h3,.benefit-card h3,.sector h3,.step h3,.expand-card h3{color:var(--cream)!important}
.approved-card p,.benefit-card p,.sector p,.step p,.expand-card p{color:var(--muted)!important}
.approved-card:first-child,.approved-card:nth-child(4n),.sector-other{background:var(--cream)!important;border-color:var(--cream)!important}
.approved-card:first-child h3,.approved-card:nth-child(4n) h3,.sector-other h3{color:var(--navy)!important}
.approved-card:first-child p,.approved-card:nth-child(4n) p,.sector-other p{color:#4f5f73!important}
.card-icon{display:none!important}
.copy-list{border-top-color:var(--line)!important}
.copy-list li{color:var(--muted)!important;border-bottom-color:var(--line)!important}
.approved-card:first-child .copy-list li,.approved-card:nth-child(4n) .copy-list li{color:#4f5f73!important;border-bottom-color:rgba(19,35,60,.15)!important}
.benefit-stack article{background:transparent;border:0;border-top:1px solid var(--line);border-radius:0;padding:18px 0}
.benefit-stack article:last-child{border-bottom:1px solid var(--line)}
.benefit-stack h3{color:var(--cream)}
.benefit-stack p{color:var(--muted)}
.two-column-story{gap:70px;align-items:start}
.two-column-story h2{color:var(--cream)}

/* Process, tables, vacancies and FAQs */
.approved-steps .step{padding:26px!important}
.approved-steps .num{background:transparent;color:var(--sand);border:0!important;border-top:1px solid var(--cream)!important;border-radius:0;padding:14px 0 0!important;width:100%;height:auto;display:block;text-align:left}
.approved-steps h3{color:var(--cream)!important}
.process-timeline{background:var(--navy-3);color:var(--cream);border-radius:14px}
.responsive-table{border:1px solid var(--line);border-radius:14px}
.responsive-table table,table{color:var(--ink);background:transparent}
.responsive-table thead th,thead th{background:var(--cream)!important;color:var(--navy)!important}
.responsive-table th,.responsive-table td,th,td{border-bottom-color:var(--line);color:var(--muted)}
.responsive-table tbody th,tbody th{color:var(--cream)}
.responsive-table tbody td:last-child,tbody td:last-child{background:rgba(255,255,255,.025)}
.vacancy-list{border-top-color:var(--line)}
.vacancy-list article{margin:12px 0;padding:22px 24px;border-bottom:1px solid var(--line)}
.vacancy-list h3{color:var(--cream)}
.vacancy-list li,.vacancy-list p{color:var(--muted)}
.faq-list{border-top:1px solid var(--line)}
.faq-list details{border-bottom:1px solid var(--line)}
.faq-list summary{color:var(--cream)}
.faq-list details p{color:var(--muted)}
.licence-note{border-top-color:var(--line);color:var(--muted)}
.profile-placeholder{background:transparent!important;border:1px solid var(--line)!important;color:var(--muted)!important}
.team-profiles .expand-card{background:transparent!important;border:0!important;border-top:1px solid var(--line)!important;border-radius:0!important;padding:22px 0!important}

/* Forms */
.universal-form-section,.section.support#enquire{background:var(--navy)!important}
.universal-enquiry-card,.employer-enquiry-card{background:var(--navy-2)!important;border:1px solid var(--line);border-radius:18px;box-shadow:none;color:var(--ink)}
.universal-enquiry-card .form-heading h2,.employer-enquiry-card .form-heading h2,.employer-enquiry-card .form-heading h3{color:var(--cream)!important}
.universal-enquiry-card .form-heading p,.employer-enquiry-card .form-heading p{color:var(--muted)!important}
.homepage-employer-form input,.homepage-employer-form select,.homepage-employer-form textarea{background:var(--navy)!important;border:1px solid var(--line)!important;color:var(--ink)!important;border-radius:8px}
.homepage-employer-form input::placeholder,.homepage-employer-form textarea::placeholder{color:#8898ad}
.homepage-employer-form select option{background:var(--navy);color:var(--ink)}
.homepage-employer-form .btn[type=submit]{background:var(--cream);color:var(--navy)}
.email-draft{background:var(--navy);border:1px solid var(--line)}

/* Contact */
.contact-approved{padding-top:84px!important}
.contact-facts-grid{grid-template-columns:repeat(4,1fr)}
.contact-facts-grid>div{background:var(--navy-2)!important}
.contact-facts-grid strong{color:var(--cream)}
.contact-facts-grid p,.contact-facts-grid a{color:var(--muted)}

/* Footer */
.footer{background:var(--navy-2);color:var(--ink);border-top:1px solid var(--line);padding-top:52px}
.footer-brand>a{background:transparent;padding:0}
.footer h3{color:var(--sand)}
.footer a,.footer address,.footer-brand p,.footer-bottom{color:var(--muted)}
.footer-bottom{border-top-color:var(--line)}

@media(max-width:1120px){
  .header .navrow{display:grid;grid-template-columns:1fr;row-gap:8px;padding:12px 24px}
  .header .navlinks{display:grid!important;grid-template-columns:repeat(4,1fr);max-width:none;width:100%;border-radius:16px;margin:0}
  .header .navlinks a{display:flex;align-items:center;justify-content:center;text-align:center}
  .contact-facts-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:760px){
  .wrap{padding:0 22px}
  .section{padding:64px 0}
  .page-hero{padding:60px 0}
  .page-hero h1,.approved-hero h1,.contact-approved h1{font-size:clamp(42px,13vw,62px)}
  .header .navlinks{grid-template-columns:1fr 1fr}
  .solution-pillar{grid-template-columns:1fr!important;gap:14px}
  .page-cta .wrap{display:block}
  .page-cta .actions{margin:24px 0 0}
  .contact-facts-grid{grid-template-columns:1fr}
  .two-column-story{grid-template-columns:1fr;gap:36px}
  .universal-enquiry-card,.employer-enquiry-card{padding:26px 20px!important}
}
`;

fs.writeFileSync(cssPath, css);
console.log('Applied the final dark, no-image design while preserving page copy.');
