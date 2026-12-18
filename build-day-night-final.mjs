import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const toggle = '<button class="theme-toggle" type="button" aria-label="Switch to night mode" aria-pressed="false"><span class="theme-sun" aria-hidden="true">☀</span><span class="theme-moon" aria-hidden="true">☾</span></button>';
const themeInit = `<script>(function(){try{var t=localStorage.getItem('bg-theme');if(t==='dark')document.documentElement.dataset.theme='dark'}catch(e){}})();</script>`;

for (const file of walk(dist).filter((file) => file.endsWith('.html'))) {
  let html = fs.readFileSync(file, 'utf8');
  html = html
    .replace(/<a href="\/">Home<\/a>/g, '')
    .replace(/<button class="theme-toggle"[\s\S]*?<\/button>/g, '')
    .replace(/<script>\(function\(\)\{try\{var t=localStorage[\s\S]*?<\/script>/g, '')
    .replace(/<\/nav><a class="btn btn-primary header-contact" href="\/contact-us\/">Contact Us[\s\S]*?<\/button><\/div><\/header>/g, `<a class="nav-contact-link" href="/contact-us/">Contact Us</a></nav>${toggle}</div></header>`)
    .replace(/<\/nav><\/div><\/header>/g, `</nav>${toggle}</div></header>`)
    .replace(/<\/head>/g, `${themeInit}</head>`)
    .replace(/\/assets\/site\.css(?:\?v=\d+)?"/g, '/assets/site.css?v=30"')
    .replace(/\/assets\/site\.js(?:\?v=\d+)?"/g, '/assets/site.js?v=30"');
  fs.writeFileSync(file, html);
}

const cssPath = path.join(dist, 'assets/site.css');
let css = fs.readFileSync(cssPath, 'utf8');
for (const marker of ['/* DARK NO-IMAGE FINAL */', '/* DAY + NIGHT FINAL */']) {
  const index = css.indexOf(marker);
  if (index >= 0) css = css.slice(0, index).trimEnd();
}

css += `

/* DAY + NIGHT FINAL */
:root{
  color-scheme:light;
  --bg:#ffffff;
  --surface:#ffffff;
  --surface-alt:#f2edcf;
  --surface-strong:#e8e1b9;
  --text:#14233c;
  --heading:#14233c;
  --muted:#5d6878;
  --accent:#14233c;
  --accent-strong:#20395d;
  --accent-soft:#f2edcf;
  --line:rgba(20,35,60,.16);
  --shadow:0 18px 44px rgba(20,35,60,.08);
  --cream:#f2edcf;
  --navy:#14233c;
  --paper:#ffffff;
  --grey:#f8f6eb;
  --sand:#d8cf9d;
  --ink:#14233c;
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --bg:#14233c;
  --surface:#1c3151;
  --surface-alt:#203959;
  --surface-strong:#2b466d;
  --text:#f8f5e5;
  --heading:#f8f5e5;
  --muted:#bac5d3;
  --accent:#f2edcf;
  --accent-strong:#fff8d8;
  --accent-soft:#28456f;
  --line:rgba(242,237,207,.19);
  --shadow:none;
  --cream:#f2edcf;
  --navy:#14233c;
  --paper:#1c3151;
  --grey:#203959;
  --sand:#d9cf9a;
  --ink:#f8f5e5;
}
html{background:var(--bg);scroll-padding-top:100px}
body{background:var(--bg);color:var(--text);transition:background-color .25s ease,color .25s ease}
img{display:none!important}
p{color:var(--muted)}
h1,h2,h3,h4,strong,.field-label{color:var(--heading)}
.wrap{max-width:1220px}
.section{padding:92px 0;background:var(--bg)!important}
.section.support,.section.process,.section.industries,.section.faq,main>.section:nth-of-type(even){background:var(--surface-alt)!important}
.section-intro{max-width:820px;margin:0 auto 46px;text-align:center}
.section-intro h2{color:var(--heading)!important;max-width:none}
.section-intro p{color:var(--muted)!important;max-width:700px;margin:0 auto}
.eyebrow{color:var(--accent)!important;text-transform:uppercase;letter-spacing:.14em;font-size:11px}

/* Header and always-visible navigation */
.header{background:color-mix(in srgb,var(--surface) 94%,transparent);border-bottom:1px solid var(--line);backdrop-filter:blur(16px)}
.header .navrow{min-height:82px;display:grid;grid-template-columns:auto 1fr auto;align-items:center;column-gap:30px}
.solutions-wordmark{color:var(--text);font-weight:700;letter-spacing:-.02em}
.solutions-wordmark strong{color:var(--accent)}
.header .navlinks{position:static!important;display:flex!important;align-items:center;justify-content:center;gap:5px!important;border:1px solid var(--line)!important;border-radius:999px;padding:4px!important;max-width:660px;width:max-content;margin:auto;background:var(--surface)!important;white-space:nowrap}
.header .navlinks a{display:flex!important;align-items:center;justify-content:center;color:var(--muted);border-radius:999px;padding:9px 14px!important;font-size:11px;min-height:0!important}
.header .navlinks a:hover,.header .navlinks a[aria-current="page"]{background:var(--accent-soft);color:var(--text)!important;text-decoration:none}
.header .nav-contact-link{background:var(--accent)!important;color:var(--bg)!important}
:root:not([data-theme="dark"]) .header .nav-contact-link{color:#fff!important}
.theme-toggle{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--text);cursor:pointer;font-size:18px;line-height:1;transition:transform .2s ease,background .2s ease}
.theme-toggle:hover{transform:translateY(-2px);background:var(--accent-soft)}
.theme-moon{display:none}
:root[data-theme="dark"] .theme-sun{display:none}
:root[data-theme="dark"] .theme-moon{display:block}
.menu-toggle,.header-contact{display:none!important}

/* Full-width, centred text-only heroes */
.page-hero,.approved-hero,.page-hero.dark,.contact-intro{background:linear-gradient(180deg,var(--surface),var(--bg))!important;color:var(--text);border-bottom:1px solid var(--line);padding:96px 0 100px}
.page-hero.split>.wrap,.approved-hero>.wrap,.contact-intro-grid{display:block!important}
.page-hero.split>.wrap>div,.approved-hero>.wrap>div,.contact-intro-grid>div:first-child{max-width:1000px!important;margin:0 auto;text-align:center}
.page-hero h1,.approved-hero h1,.contact-approved h1{max-width:1000px;margin:0 auto 28px;color:var(--heading)!important;font-size:clamp(48px,6.2vw,82px);line-height:1.02;letter-spacing:-.055em;text-wrap:balance}
.page-hero p,.approved-hero p,.contact-approved .lead{max-width:720px;margin-left:auto;margin-right:auto;color:var(--muted)!important;font-size:16px;line-height:1.75}
.page-hero .actions,.approved-hero .actions{justify-content:center;margin-top:32px}
.approved-hero .expanded-photo,.contact-intro-grid img{display:none!important}
.btn{border-radius:999px;min-height:46px;padding:12px 22px}
.btn-primary{background:var(--accent);color:var(--bg)}
:root:not([data-theme="dark"]) .btn-primary{color:#fff}
.btn-primary:hover{background:var(--accent-strong);color:var(--bg)}
:root:not([data-theme="dark"]) .btn-primary:hover{color:#fff}
.btn-outline{border-color:var(--accent)!important;color:var(--accent)!important}
.btn-outline:hover{background:var(--accent);color:var(--bg)!important}
:root:not([data-theme="dark"]) .btn-outline:hover{color:#fff!important}
.text-link{color:var(--accent)}

/* Home services in one balanced row */
.solution-pillar-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.solution-pillar{display:flex!important;flex-direction:column!important;background:var(--surface)!important;border:1px solid var(--line)!important;border-radius:18px!important;padding:0!important;box-shadow:var(--shadow);color:var(--text);overflow:hidden}
.solution-pillar>div{padding:32px!important;display:flex;flex-direction:column;flex:1}
.solution-pillar h3{font-size:26px;color:var(--heading)!important}
.solution-pillar p,.solution-pillar li{color:var(--muted)!important}
.solution-pillar .card-link{color:var(--accent);margin-top:auto}

/* Interactive cards */
.approved-card-grid,.benefit-grid,.approved-four-grid,.approved-six-grid{gap:18px!important;align-items:stretch}
.approved-card,.benefit-card,.sector,.vacancy-list article,.contact-facts-grid>div,.expand-card,.step{background:var(--surface)!important;border:1px solid var(--line)!important;border-radius:16px!important;box-shadow:var(--shadow)!important;color:var(--text)!important;transition:background-color .22s ease,color .22s ease,transform .22s ease,border-color .22s ease}
.approved-card h3,.benefit-card h3,.sector h3,.step h3,.expand-card h3{color:var(--heading)!important}
.approved-card p,.benefit-card p,.sector p,.step p,.expand-card p{color:var(--muted)!important}
.approved-card:hover,.benefit-card:hover,.sector:hover{transform:translateY(-4px);background:var(--accent)!important;border-color:var(--accent)!important}
.approved-card:hover h3,.benefit-card:hover h3,.sector:hover h3,.approved-card:hover p,.benefit-card:hover p,.sector:hover p,.approved-card:hover li,.benefit-card:hover li,.sector:hover li{color:#fff!important}
:root[data-theme="dark"] .approved-card:hover,:root[data-theme="dark"] .benefit-card:hover,:root[data-theme="dark"] .sector:hover{background:var(--cream)!important;border-color:var(--cream)!important}
:root[data-theme="dark"] .approved-card:hover h3,:root[data-theme="dark"] .benefit-card:hover h3,:root[data-theme="dark"] .sector:hover h3,:root[data-theme="dark"] .approved-card:hover p,:root[data-theme="dark"] .benefit-card:hover p,:root[data-theme="dark"] .sector:hover p,:root[data-theme="dark"] .approved-card:hover li,:root[data-theme="dark"] .benefit-card:hover li,:root[data-theme="dark"] .sector:hover li{color:#173354!important}
.copy-list{border-top-color:var(--line)!important}
.copy-list li{color:var(--muted)!important;border-bottom-color:var(--line)!important}
.card-icon{display:none!important}
.two-column-story{gap:70px;align-items:start}
.two-column-story h2{color:var(--heading)}
.benefit-stack article{background:transparent;border:0;border-top:1px solid var(--line);padding:20px 0}
.benefit-stack article:last-of-type{border-bottom:1px solid var(--line)}

/* Centred CTAs */
.page-cta{background:var(--surface-strong)!important;color:var(--text);padding:72px 0;text-align:center}
.page-cta .wrap{display:block!important;max-width:760px}
.page-cta h2{color:var(--heading)!important;max-width:none;margin:0 auto 14px}
.page-cta p{color:var(--muted)!important;max-width:650px;margin:0 auto 26px}
.page-cta .actions{justify-content:center;margin:0!important}

/* Process steps and timeline */
.approved-steps{gap:18px!important;align-items:stretch;width:100%;max-width:none!important}
.approved-steps .step{padding:30px 24px!important;text-align:center;display:flex;flex-direction:column;align-items:center}
.approved-steps .num{width:auto!important;height:auto!important;border:0!important;background:transparent!important;color:var(--accent)!important;font-size:clamp(42px,4vw,58px)!important;font-weight:800;line-height:1;padding:0!important;margin:0 0 20px!important;text-align:center!important}
.approved-steps h3{color:var(--heading)!important;text-align:center}
.approved-steps p{color:var(--muted)!important;text-align:center}
.process-timeline{width:100%;box-sizing:border-box;background:var(--surface-strong)!important;color:var(--text)!important;border:1px solid var(--line);border-radius:16px;padding:22px 26px;margin:18px 0 0;font-size:14px;text-align:center}
.process-timeline strong{color:var(--heading)}

/* Team as two clean rows of three */
.team-profiles.approved-team{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:20px!important}
.team-profiles .expand-card{padding:28px!important;border:1px solid var(--line)!important;border-radius:16px!important;background:var(--surface)!important;min-height:150px;display:flex;flex-direction:column;justify-content:flex-end}
.team-profiles .profile-placeholder{display:none!important}

/* Tables, vacancies and FAQs */
.responsive-table{border:1px solid var(--line);border-radius:16px;background:var(--surface)}
.responsive-table table,table{color:var(--text);background:transparent}
.responsive-table thead th,thead th{background:var(--accent)!important;color:#fff!important}
.responsive-table th,.responsive-table td,th,td{border-bottom-color:var(--line);color:var(--muted)}
.responsive-table tbody th,tbody th{color:var(--heading)}
.vacancy-list{border-top-color:var(--line)}
.vacancy-list article{margin:12px 0;padding:24px;border-bottom:1px solid var(--line)}
.faq-list{border-top:1px solid var(--line)}
.faq-list details{border-bottom:1px solid var(--line)}
.faq-list summary{color:var(--heading)}
.faq-list details p{color:var(--muted)}
.licence-note{border-top-color:var(--line);color:var(--muted)}

/* Forms: consistent framed spacing on every page */
.universal-form-section,.section.support#enquire{background:var(--bg)!important}
.universal-enquiry-card,.employer-enquiry-card{max-width:940px;margin:auto;padding:42px!important;background:var(--surface)!important;border:1px solid var(--line)!important;border-radius:20px!important;box-shadow:var(--shadow)!important;color:var(--text)!important}
.universal-enquiry-card .form-heading,.employer-enquiry-card .form-heading{gap:28px;margin-bottom:30px}
.universal-enquiry-card .form-heading h2,.employer-enquiry-card .form-heading h2,.employer-enquiry-card .form-heading h3{color:var(--heading)!important}
.universal-enquiry-card .form-heading p,.employer-enquiry-card .form-heading p{color:var(--muted)!important}
.homepage-employer-form input,.homepage-employer-form select,.homepage-employer-form textarea{background:var(--bg)!important;border:1px solid var(--line)!important;color:var(--text)!important;border-radius:9px}
.homepage-employer-form input::placeholder,.homepage-employer-form textarea::placeholder{color:color-mix(in srgb,var(--muted) 75%,transparent)}
.homepage-employer-form select option{background:var(--surface);color:var(--text)}
.homepage-employer-form .btn[type="submit"]{background:var(--accent);color:#fff}
:root[data-theme="dark"] .homepage-employer-form .btn[type="submit"]{color:#13233c}
.email-draft{background:var(--bg);border:1px solid var(--line)}

/* Contact and footer */
.contact-approved{padding-top:96px!important}
.contact-facts-grid{grid-template-columns:repeat(4,1fr);gap:18px}
.contact-facts-grid>div{background:var(--surface)!important}
.contact-facts-grid strong{color:var(--heading)}
.contact-facts-grid p,.contact-facts-grid a{color:var(--muted)}
.footer{background:var(--accent-strong);color:#fff;border-top:1px solid var(--line);padding-top:52px}
:root[data-theme="dark"] .footer{background:#0d1b31}
.footer .solutions-wordmark,.footer .solutions-wordmark strong,.footer h3{color:#fff}
.footer a,.footer address,.footer-brand p,.footer-bottom{color:#d9e2ec}
.footer-bottom{border-top-color:rgba(255,255,255,.18)}

@media(max-width:1120px){
  .header .navrow{grid-template-columns:auto auto;row-gap:10px;padding:12px 24px}
  .header .navlinks{grid-column:1/-1;grid-row:2;display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));max-width:none;width:100%;border-radius:16px;margin:0}
  .theme-toggle{grid-column:2;grid-row:1;justify-self:end}
  .contact-facts-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:860px){
  .solution-pillar-grid{grid-template-columns:1fr}
  .solution-pillar>div{padding:28px!important}
  .team-profiles.approved-team{grid-template-columns:repeat(2,minmax(0,1fr))!important}
}
@media(max-width:760px){
  .wrap{padding:0 22px}
  .section{padding:68px 0}
  .page-hero,.approved-hero,.contact-intro{padding:72px 0}
  .page-hero h1,.approved-hero h1,.contact-approved h1{font-size:clamp(42px,12vw,62px)}
  .header .navlinks{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px!important}
  .header .navlinks a{border:1px solid var(--line);background:var(--surface);min-height:42px;padding:8px!important}
  .two-column-story{grid-template-columns:1fr;gap:36px}
  .team-profiles.approved-team{grid-template-columns:1fr!important}
  .contact-facts-grid{grid-template-columns:1fr}
  .universal-enquiry-card,.employer-enquiry-card{padding:28px 20px!important}
  .approved-steps .step{padding:26px 20px!important}
}
`;

fs.writeFileSync(cssPath, css);

const jsPath = path.join(dist, 'assets/site.js');
let js = fs.readFileSync(jsPath, 'utf8');
js = js.replace(
  /const menuButton=document\.querySelector\('\.menu-toggle'\),navigation=document\.querySelector\('\.navlinks'\);\nfunction closeMenu\(\)\{[^\n]+\}\nmenuButton\.addEventListener\([^\n]+\nnavigation\.querySelectorAll\([^\n]+\n/,
  `const menuButton=document.querySelector('.menu-toggle'),navigation=document.querySelector('.navlinks');\nif(menuButton&&navigation){\nfunction closeMenu(){navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation')}\nmenuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});\nnavigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navigation.classList.contains('open')){closeMenu();menuButton.focus()}});\n}`
);
const jsMarker = '/* DAY NIGHT THEME */';
const jsIndex = js.indexOf(jsMarker);
if (jsIndex >= 0) js = js.slice(0, jsIndex).trimEnd();
js += `\n\n${jsMarker}\n(function(){\n  var root=document.documentElement;\n  var button=document.querySelector('.theme-toggle');\n  if(!button)return;\n  function sync(){\n    var dark=root.dataset.theme==='dark';\n    button.setAttribute('aria-pressed',String(dark));\n    button.setAttribute('aria-label',dark?'Switch to daytime mode':'Switch to night mode');\n  }\n  button.addEventListener('click',function(){\n    var dark=root.dataset.theme==='dark';\n    if(dark){delete root.dataset.theme;}else{root.dataset.theme='dark';}\n    try{localStorage.setItem('bg-theme',dark?'light':'dark');}catch(e){}\n    sync();\n  });\n  sync();\n})();\n`;
fs.writeFileSync(jsPath, js);

console.log('Applied the final daytime/night-time no-image refinement without changing approved copy.');
