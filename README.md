# DigiGol 2.0 — Green Edition (دیجی گل)

A mobile-first Persian RTL multi-vendor flower marketplace demonstration.
Plain HTML, CSS and JavaScript; no build command, dependencies, accounts, paid services or API keys.
All runtime files are at the root for convenient Android uploads.

## Install on GitHub Pages (Android)
1. Download the ZIP and extract it using your phone's Files app.
2. Open https://github.com/bezic80/digigol in Chrome and sign in.
3. On the Code tab, select Add file > Upload files. If the button is hidden, enable Chrome's Desktop site.
4. Select all extracted files together (not the ZIP). Upload directly to the repository root, where the old index.html is located. Replacing existing index.html, manifest.webmanifest and sw.js is intentional. Do not delete your repository.
5. Commit changes to the branch currently used for GitHub Pages. Keep your Pages settings unchanged.
6. Wait for the deployment to succeed, then open https://bezic80.github.io/digigol/ and refresh. If an old installed PWA still appears, close it, clear site data or uninstall and reopen the site (clearing data deletes local cart/favorites).
7. On supported Android browsers use Install app / Add to Home screen; on iPhone use Safari Share > Add to Home Screen. Installation and offline caching depend on HTTPS and browser support.

## Try the app
- Default city Tehran. Change it from the green header to filter available sellers/products.
- Browse categories, search product and florist names, sort prices, tap a product, change quantities and add it.
- Heart buttons save favorites; cart and favorites persist on the same browser/device.
- Open a seller profile to see its available catalog.
- Demo coupon: GOL10 (10% off goods subtotal).
- Example shipping: 65,000 toman per distinct florist.
- Checkout with a fake name, fake 11-digit Iranian-format mobile number (e.g. 09123456789), fake address, delivery date/time and optional gift message. No payment and no real order transmission. The checkout clears the cart and does not store contact or address data.

## Files
index.html — interface shell; style.css — responsive UI and fonts; app.js — product catalog and interactions; manifest.webmanifest, sw.js, icon-192.png, icon-512.png — PWA configuration; flower-1.jpg through flower-6.jpg — original AI-generated photo-style sample images; Noto Sans Arabic font files and FONT-LICENSE.txt — bundled typeface; test-logic.cjs — automated logic tests.

## Testing
Run node test-logic.cjs (optional; Node.js is not needed to use the app). This exercises rendered markup and actual event handlers using a minimal DOM/storage adapter, including search, categorization, product detail, favorites, seller profile, mixed cart, totals, coupon, city filtering, contact validation, persistence and checkout.
JavaScript syntax also checked. A real Chromium browser could not launch in the build environment; actual device rendering, PWA installation and offline caching remain to be verified on Android/iOS.

## Scope
Six products, three fictitious sellers and six example cities. Images, prices, delivery windows, shipping charges and coupon are demonstration decisions, not actual offers. Native iOS/Android binaries, backend, seller sign-in, inventory, payments, SMS verification, real orders and production security are not included. Storage is on-device, not synchronized. Do not use real customer details in the demo.
