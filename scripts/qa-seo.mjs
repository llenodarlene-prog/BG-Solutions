import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'index.html') files.push(full);
  }
}
walk(root);

const failures = [];
const titles = new Map();
const descriptions = new Map();
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  const redirect = /http-equiv="refresh"/i.test(html);
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1]?.trim();
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const checks = [
    ['title', Boolean(title)], ['canonical', /<link rel="canonical"/i.test(html)], ['robots', /<meta name="robots"/i.test(html)],
    ['Open Graph title', /property="og:title"/i.test(html)], ['Open Graph description', /property="og:description"/i.test(html)],
    ['Open Graph URL', /property="og:url"/i.test(html)], ['Twitter card', /name="twitter:card"/i.test(html)],
    ['JSON-LD', /type="application\/ld\+json"/i.test(html)], ['language', /<html lang="en-IE"/i.test(html) || redirect],
    ['one H1', redirect || h1Count === 1], ['description', redirect || Boolean(description)],
  ];
  for (const [name, ok] of checks) if (!ok) failures.push(`${rel}: missing/invalid ${name}`);
  if (!redirect && title) {
    if (titles.has(title)) failures.push(`${rel}: duplicate title also used by ${titles.get(title)}`);
    titles.set(title, rel);
  }
  if (!redirect && description) {
    if (descriptions.has(description)) failures.push(`${rel}: duplicate description also used by ${descriptions.get(description)}`);
    descriptions.set(description, rel);
  }
}
for (const required of ['robots.txt','sitemap.xml','llms.txt','index.md','site.webmanifest','_headers','404.html']) {
  if (!fs.existsSync(path.join(root, required))) failures.push(`missing ${required}`);
}
const css = fs.readFileSync(path.join(root, 'assets/site.css'), 'utf8');
if (!css.includes('--navy:#253959')) failures.push('site.css: exact BG navy #253959 not found');
if (!css.includes('--cream:#f2edcf')) failures.push('site.css: exact cream #F2EDCF not found');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`SEO QA passed for ${files.length} routes; ${titles.size} unique page titles and ${descriptions.size} unique descriptions.`);
