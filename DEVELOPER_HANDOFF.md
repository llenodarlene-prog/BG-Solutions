# BG Solutions: Developer, Brand and Search Handover

Updated December 18, 2026. This repository is the review mockup for BG Solutions, BG Recruitment, BG Remote and BG Consult. The deployable web root is `dist/`. Preserve the approved copy unless a later client note explicitly replaces it.

## 1. Brand and visual system

- **Primary navy:** `#253959`. This value comes from the supplied BG Solutions logo and replaces every near-black or cooler navy used in earlier mockups.
- **Warm cream:** `#F2EDCF`.
- **White:** `#FFFFFF`.
- **Supporting text:** muted blue-grey such as `#5F6B79`. Do not use black for body copy, headings, borders or buttons when brand navy is suitable.
- **Logo files:** `dist/assets/bg-solutions-logo.png` for white headers; `dist/assets/bg-solutions-logo-light.png` for navy footers; `dist/assets/favicon.png`; and `dist/assets/bg-solutions-social.png` for social previews.
- **Header:** white, full navigation always visible, supplied BG Solutions logo at left, Contact Us as the navy action.
- **Every page hero:** navy background with white heading and supporting copy. Do not leave an empty image column. Heroes are centred, text-led and image-free.
- **Section flow:** alternate cream and white after the hero. Do not allow multiple consecutive cream sections. Forms stay white. Conversion bands and the footer use navy.
- **Cards:** white by default with navy headings. On hover, use navy with white text. Keep keyboard focus visible and do not hide essential information behind hover.
- **Buttons:** navy on white or cream surfaces; cream on navy surfaces. Never use black.
- **Images:** the final review direction removes editorial and hero photography. The approved logo and technical social-preview artwork are the only image assets required by the interface.

## 2. Brand positioning and approved offer

BG Solutions is the parent brand. It brings together:

1. **BG Recruitment:** skilled professionals recruited from the Philippines for Irish employers, with screening, employment permits, visas, documentation, travel and relocation support.
2. **BG Remote:** experienced professionals working remotely as part of the client's team, matched to its hours, tools and way of working.
3. **BG Consult:** practical operations, management and marketing support.

The approved recruitment sectors shown in the site are construction, engineering, mechanical, healthcare, logistics, hospitality, technology and agriculture. Keep the “Not on the list?” route for other enquiries. Recruitment copy uses “Hire Skilled Workers from the Philippines,” not “Hire Skilled Workers in Ireland.” The typical international recruitment timeline is four to five months and must be framed as typical, not guaranteed.

## 3. Voice and copy boundaries

- Clear, practical, reassuring and professional.
- Use Irish English conventions where relevant.
- Keep headings direct and conversion-focused, but do not use hype or unverified superlatives.
- Do not restore removed cost FAQs on BG Remote or other service pages.
- Do not change the approved copy merely to fit a design. Change layout and spacing first.
- Avoid claims about candidate availability, permit outcomes, processing times, licences, pricing or results unless BG Solutions confirms them.
- Treat all placeholder testimonials, vacancies, client logos and employment-agency licence details as requiring final verification before production.

## 4. Information architecture and conversion flow

The primary navigation is BG Recruitment, BG Remote, BG Consult, Jobseekers, About and Contact Us. BG Solutions' logo returns to the homepage; there is no separate Home menu item.

Each core page should follow this decision path:

1. Navy hero with the page's single H1 and primary action.
2. Clear service explanation and reasons to choose it.
3. Process or decision guidance in alternating cream and white sections.
4. FAQ answers that address actual questions and match structured data.
5. Centred navy conversion band where used.
6. The approved full enquiry form.
7. Navy footer with service, company, contact and social links.

The enquiry form is based on the BG Recruitment version. It includes name, work email, optional phone, company, optional website, industry, optional location, optional timeframe, optional call time and one notes field. Industry includes all eight approved sectors and `Other`. Selecting `Other` reveals the optional `Your Industry` input. Do not restore separate role or number-of-hires fields; request those details inside the notes prompt.

## 5. Current implementation map

- `dist/*/index.html`: static route output and visible approved copy.
- `dist/assets/site.css`: shared visual system, responsive layout, hover/focus and brand overrides.
- `dist/assets/site.js`: enquiry helper and interaction behaviour. The day/night toggle has been removed.
- `build-approved-copy-final.mjs`: source for the approved page copy.
- `build-day-night-final.mjs`: earlier layout/theme normalisation.
- `build-final-brand-seo.mjs`: final brand, logo and search metadata pass. Run this after any builder that rewrites HTML.
- `scripts/qa-seo.mjs`: deterministic metadata and route QA.
- `dist/robots.txt`, `dist/sitemap.xml`, `dist/llms.txt`, `dist/index.md`, `dist/_headers`, `dist/site.webmanifest` and `dist/404.html`: technical search and hosting resources.
- `.openai/hosting.json`: ChatGPT Sites static deployment configuration.

Local review:

```bash
node build-final-brand-seo.mjs
node scripts/qa-seo.mjs
python -m http.server 4173 --directory dist
```

## 6. On-page SEO requirements

- One accurate, visible H1 per indexable page.
- Distinct title and meta description for every canonical route.
- Self-referencing production canonical, `en-IE` and `x-default` alternates.
- Descriptive headings that reflect visible section content.
- Crawlable initial HTML for important copy; do not rely on client-side rendering for core content.
- Descriptive internal links between parent services, sector pages, recruitment guides and relevant calls to action.
- No orphaned indexable pages.
- Preserve approved URLs where possible. Create permanent redirects for any changed production URL.
- Keep privacy and terms accessible but exclude them from keyword targeting.
- Add descriptive alt text only for meaningful images. Decorative assets use empty alt text. The brand logo alt is `BG Solutions`.
- Confirm Core Web Vitals, mobile rendering, form completion and analytics on the production host.

The review deployment intentionally uses `noindex,nofollow` to avoid staging duplication. Change to `index,follow` only on the final production domain after copy, forms, canonical URLs, redirects, schema and analytics are approved.

## 7. Structured data specification

Every page includes a JSON-LD graph using stable production IDs:

- `Organization` for BG Solutions with telephone, email, Ballaghaderreen address, service areas and the confirmed LinkedIn profile.
- `WebSite` for the canonical domain.
- `WebPage`, `AboutPage`, `ContactPage` or `CollectionPage` according to page purpose.
- `BreadcrumbList` on interior pages.
- `Service` on core and sector service pages.
- `FAQPage` only when the exact visible questions and answers are present in the HTML.

Do not add generic Facebook or Instagram URLs to `sameAs`; replace the footer placeholders and schema only when official profiles are confirmed. Do not add `Review`, `AggregateRating`, `JobPosting`, `LocalBusiness` or licence claims without complete, verified visible data. Schema must match the page, not compensate for missing copy.

## 8. AEO and GEO requirements

- Put a direct answer immediately below a specific question heading.
- Keep FAQ answers visible in the DOM and accessible by keyboard and touch.
- Explain who the service is for, what is handled, what the employer still decides and what varies.
- Keep entity naming consistent: BG Solutions is the parent; BG Recruitment, BG Remote and BG Consult are its three offers.
- Maintain `/index.md` and `/llms.txt` whenever the homepage or business facts change.
- Cite and link verifiable sources where regulations, permit processes or time-sensitive requirements are discussed.
- Do not claim guaranteed AI citations, rankings or rich results.
- Keep contact details, services and official profile links consistent across the website, Google Business Profile and external listings.

The static review includes a Markdown alternate and an `_headers` suggestion. Production must verify that the host actually emits the `Link` header and serves `/index.md` as `text/markdown`. Static files alone do not prove live header behaviour.

## 9. Technical SEO and launch checks

Before production release:

1. Confirm the final production hostname. Replace all canonicals, Open Graph URLs, sitemap URLs and schema IDs if it differs from `https://www.bgrecruitment.ie`.
2. Remove review `noindex,nofollow` only after sign-off.
3. Verify `robots.txt` and `sitemap.xml` return HTTP 200 and submit the sitemap in Google Search Console.
4. Test titles, descriptions, canonicals, social tags, one H1, structured data and FAQ parity on every route.
5. Test redirects from all retired URLs and confirm there are no redirect chains.
6. Test mobile navigation, keyboard focus, contrast, form validation, success state and delivery to the correct inbox.
7. Connect GA4 and Search Console. Track completed enquiries, not button clicks alone.
8. Check Core Web Vitals, unused assets, caching, compression and font loading.
9. Verify the final social preview image and official social URLs.
10. Record a launch crawl and keep the report with the release notes.

## 10. Off-page SEO plan

Off-page SEO cannot be completed by adding code to this repository. The implementation owner should coordinate these ongoing actions:

- Verify and complete the Google Business Profile with the same name, address, phone, hours, service descriptions and landing pages used on the website.
- Correct core Irish business and recruitment-directory citations. Keep NAP and URLs consistent.
- Confirm official LinkedIn, Facebook and Instagram profiles, then replace placeholder links and add verified profiles to `sameAs`.
- Build links through real employer partnerships, industry associations, recruitment resources, Irish business publications, relevant chambers and useful contributed content.
- Publish evidence-led recruitment and employer guides that answer high-intent questions and attract natural citations.
- Request genuine reviews through a documented process and respond to them consistently. Never manufacture or gate reviews.
- Track referring domains, brand mentions, local pack visibility, non-brand queries and qualified enquiries monthly.

Do not buy bulk directory links, automate irrelevant placements or promise rankings. Every placement should be relevant, editorially defensible and attributable.

## 11. Ownership and release decisions

- **Client/content owner:** approves copy, service scope, sector claims, team roles, testimonials, vacancies, licence details, official social accounts and form routing.
- **Developer:** owns responsive implementation, accessibility, redirects, security headers, live forms, analytics, production metadata and live-response tests.
- **SEO owner:** checks intent, page uniqueness, internal links, schema parity, sitemap, indexing, Search Console and measurement.
- **Release owner:** signs off only after the evidence for the launch checklist is recorded.

## 12. Open items before production

- Confirm whether `https://www.bgrecruitment.ie` remains the final canonical domain for the BG Solutions parent brand.
- Confirm the second Dublin office's full street address before adding it to Organization schema.
- Confirm official Facebook and Instagram URLs.
- Confirm the employment-agency licence number and how it should appear.
- Replace placeholder testimonials, vacancies and client logos with approved information or remove them.
- Connect the forms to a production form handler with spam protection, privacy consent and success/error reporting.
- Keep the final daytime-only presentation. Do not restore the earlier night-mode toggle.

This handover is a source of truth for implementation, not proof that every placeholder fact is approved. Update it whenever a client decision changes the service, content or release requirements.
