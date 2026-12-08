# Moroccan Nila Powder — implementation audit and review handoff

Scope: source ZIP supplied by the owner, the previous engineering requirements, and image assets supplied/generated in the conversation. This is a source-level review and remediation, not a live-site ranking audit or a production release certification.

## Existing implementation and status

| Requirement | Finding / status after changes |
|---|---|
| Next.js project | Existing Next.js App Router / TypeScript / Tailwind / next-intl retained. |
| Main pages | Home, Products, Benefits, Private Label, Blog and Contact are present, plus privacy and terms. |
| Catalog | Six products and corresponding route data; 24 localized product entries. Existing URLs and IDs retained. |
| Blog | Eight existing articles, not four; 32 localized article entries. Existing article texts, slugs and related links retained, subject to editorial verification. |
| Languages | EN, FR, AR, ES; message key parity, translated product/article entries and image paths passed static checks. Browser RTL and localized routes still require testing. |
| Design | Shared neutral background on principal sections, one Latin font family (Plus Jakarta Sans), IBM Plex Sans Arabic, uniform square product imagery and localized title overlays. Existing site identity preserved. |
| Hero | 3 slides, 5-second timer, localized controls, pause, hover/focus, viewport/tab visibility, reduced motion and touch swipe logic added. Browser behavior not tested. |
| Catalog controls | Existing category filters preserved; search, result count and empty state added. |
| Blog controls | Existing featured article, search, category filtering and responsive grid retained; image references updated. |
| SEO | Canonicals, hreflang, metadata, robots, sitemap and JSON-LD were present. Removed fabricated InStock Offer markup and unverified material/origin/area claims from schema, omitted arbitrary social image dimensions and dynamic sitemap timestamps, escaped JSON-LD script content. Search visibility not measured. |
| Contact | Original browser submission contained an embedded Web3Forms access key; original local API returned a success ID without sending. Now the client uses a validated server endpoint, and success requires the provider's success response. Missing key returns 503; mock tests passed. Live delivery not tested. |
| Competitor research and GEO | No auditable research deliverable or search data located in supplied source. Existing content architecture provides a starting point. Competitor rankings, keyword volumes, AI citations and live performance remain unverified. |

## Images

- `public/images/original-nila/`: original uploaded photograph + ten source-photo crop variants; variants are not separate product photographs.
- `public/images/catalog/`: six distinct catalog assets. Raw Nila uses the original uploaded photograph. The other five use generated concept compositions, not verified photographs of the final product. Product cards and detail pages display localized illustration disclosures. English titles from generated concept images were cropped away; overlay titles are rendered from translated product data instead.
- `public/images/blog/`: five distinct raw-material photo crops, plus the two editorial images that were already in the project; the packaging concept supplies the eighth article image. Raw photos are ingredient illustrations, not evidence of laboratory testing. Existing editorial photo provenance is not verified.
- `public/images/private-label-concept.webp`: a packaging concept, not a photograph of the company's actual packaging. Concept caption visible on relevant commercial pages.
- `docs/image-references/`: six previous titled product concepts, additional packaging concepts, and generated raw variants archived separately. Do not represent these as authentic photographs. Replace the five catalog concepts with verified product photos before commercial publication.
- Original payment/shipping image files are reused instead of recreated SVG versions. Verify active commercial relationships before displaying them publicly.

## Critical content verification before production

The original data asserted precise claims without supplied batch documents: 80–120 or 325 mesh, a mineral/botanical matrix and INCI, finished-formula ingredients, heavy-metal/microbiology limits, pH and use rates, laboratory and GMP capabilities, 5/25 kg bulk MOQ, 100-unit MOQ, lead times, 36-month shelf life and export documentation. Technical product fields are now marked as on request; descriptions are cautious and product-specific; prominent home, benefits and private-label promises and dosage/packaging tables were reduced. Original product titles/slugs were preserved, including the unverified 325 mesh designation; obtain evidence or rename with redirects before launch. The existing long-form blog, legal text and remaining marketing headings/claims still require human review. Do not treat this package as regulatory approval or verification of ingredient identity. Confirm physical availability of all six products, especially botanical indigo, mask base, scrub and soap, before making them available for inquiries. Verify the exact identity and permitted cosmetic use of the raw blue material, rather than infer identity from color.

Owner checklist: actual INCI/ingredient identity for each product; source/region; batch COA, SDS and TDS if available; purity and contaminant evidence; true mesh grade; packaging and MOQ; production / storage / stability; response times; factory and office locations; certification scope; supplier/shipping/payment relationships; image ownership; privacy/legal terms and external form provider data handling. Verify genuine author credentials and publication dates, and scientific/regulatory references in all eight articles. Replace repetitive cautious content with substantive verified product-specific information after receiving documents.

## SEO and GEO next steps

Run the full competitor and market research on https://moroccancosmetic.com/, https://zineglob.com/, https://soukcosmetics.com/, https://cosmeticsofmorocco.com/. Document actual URLs, date, evidence, keyword/search intent by language, content gaps and differentiation from sister domains. Check official Google Search guidance and Search Status Dashboard at execution time; do not invent rankings or traffic. Connect authorized Google Search Console and GA4 for baseline and subsequent monitoring; use actual browser and Lighthouse tests, inspect canonical/hreflang and sitemap HTTP responses, validate rich results (Product schema without offers/reviews is not a promise of rich-result eligibility), test mobile and accessibility. Review root rewrite /en and canonical policy, alternate slug handling, indexability, migrated legacy URL inventory and whether staging is excluded. Review client bundle impact of full product/blog data imported by the language switcher. Legal and business claims require owner sign-off.

## Tests performed here

- TypeScript `tsc --noEmit`: PASS (using TypeScript and JS/type dependencies from supplied archive).
- `npm run check:content`: PASS — 6 products / 8 articles per locale, 24 product and 32 article localized records, 38 source image references, related IDs, translation key parity.
- Contact API: PASS for invalid request, honeypot, absent config (503), simulated provider refusal (502), simulated success (200 with reference). No email or data was sent to provider in these tests.
- Production build: BLOCKED. Archive contained Windows-native Next SWC/Tailwind modules; Linux native SWC download failed with EAI_AGAIN (registry.npmjs.org DNS unavailable). Fresh npm ci also did not complete. No browser, visual, performance, Lighthouse, live form or end-to-end route tests performed.
- Lint: NOT RUN; original `lint` script calls ESLint but package manifest has no ESLint dependencies/config. Set up compatible lint configuration in development if desired.

## Local run / deployment handoff

1. Extract into a **new folder** (keep the original project as backup).
2. Run `npm ci` with working npm access on your computer. The archive intentionally excludes `node_modules`, `.next`, `.env.local`, and other generated/private files.
3. Copy `.env.example` to `.env.local`. Obtain/rotate the Web3Forms access key exposed in the original source and set `WEB3FORMS_ACCESS_KEY` in the local/server environment. Do not commit it. The contact form does not work without configuration. Test delivery to the intended inbox and add production-level rate limiting/CAPTCHA if needed; honeypot alone is not strong spam protection.
4. Run `npm run typecheck`, `npm run check:content`, `npm run dev`. Review `http://localhost:3000` and EN/FR/AR/ES versions in a real browser. Run `npm run build` and `npm start` after confirming dependencies and font downloads.
5. Review all content, image provenance and business claims. Deploy only after production build, browser QA, localization QA, and real inquiry delivery pass.

The original ZIP has not been modified. No external website, production server, or GitHub repository was changed.
