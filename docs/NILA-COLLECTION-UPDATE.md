# Nila collection — focused website update (2026-12-08)

## Scope
- The uploaded `moroccannilapowder(1).zip` is the source. Existing Next.js project, logo, asset files, route architecture, contact integration and four locales retained.
- Active product range: Moroccan Blue Nila Powder (core product), Blue Nila Beldi Soap, Nila & Argan Body Scrub. Micronized, botanical-indigo and ghassoul-mask entries are retained in source as retired data, excluded from the active catalog, footer, sitemap and blog product recommendations; former detail URLs redirect to the localized catalog at runtime. Redirect behavior needs browser/server verification.
- Existing product images retained; soap and scrub photographs are labeled illustrative, not verified photos of the actual finished products.
- Packaged orders / private label: starting at 50 pieces, as instructed by the owner. Bulk weights and packaging options remain quotation-based. No new invented sizes, prices or stock.
- Home, product catalog/details, Benefits, Private Label, Contact, Footer, blog ordering guide and llms.txt updated in EN/FR/AR/ES. Existing 8 articles retained, with targeted commercial corrections; other legacy educational and scientific claims require editorial verification.
- Visual refresh: consistent cool neutral/blue palette, slimmer translucent navigation, editorial split hero with product-focused 3-slide carousel (5 seconds, pause/play, controls), consistent product cards and product-specific copy. Existing font and Arabic counterpart preserved.
- Quality documentation: COA, SDS/FDS and applicable certification documents on request, subject to actual availability. No unverified certification badges added. COA/SDS are documents, not certifications.
- English remains default, with a complete French localized version and AR/ES preserved.

## Verification
- TypeScript noEmit passed using dependencies bundled in the uploaded ZIP.
- Static content check passed: 3 products × 4 languages, 8 articles × 4 languages, translation key parity, existing image references and related IDs.
- Full Next.js production build and browser screenshots were not validated here: the supplied dependencies do not include the Linux SWC binary. Install dependencies on the target machine and run the commands below. No production deployment.
- Verify actual product images, INCI, certification documents, packaging formats, legal and scientific claims, and live quotation-form delivery before publication.
- The source ZIP included `.env.local`; it is deliberately not included in the delivered package. Restore locally from your own original project without committing secrets. The package excludes node_modules, .next and .git.

## Local checks
```bash
npm ci
npm run typecheck
npm run check:content
npm run build
npm run dev
```
