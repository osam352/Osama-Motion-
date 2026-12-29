# MOTION MARKET — Marketplace rollout

## Approved product direction
- Open multi-vendor digital marketplace.
- Arabic and English storefront.
- Free-first operating constraint; do not add paid subscriptions or metered APIs without explicit approval.
- Existing static HTML/CSS/JS storefront remains the production baseline.

## Current verified state
- Static storefront and Reels Creator Pack preview exist.
- Demo cart is browser-local only.
- No seller authentication, vendor dashboard, product upload pipeline, order database, payment processing, seller payouts, or protected download delivery is active.
- The current Vercel production deployment is READY; preview SSO protection is enabled, production password protection is off.
- Do not present demo cart or seller information page as a functioning marketplace.

## Phased implementation
1. Storefront discovery: categories, seller entry page, bilingual navigation (UI foundation).
2. Backend decision: separate marketplace backend/project; do not reuse ABASS ACADEMY's Supabase project or data.
3. Seller identity: email verification, seller profiles, roles and approval workflow.
4. Product management: metadata, file storage, previews, license declarations, moderation and abuse reporting.
5. Orders and delivery: trusted payment provider, signed/expiring download links, receipts and refunds.
6. Seller settlement: country-aware payout provider, commission rules, tax/legal disclosures.
7. Launch gates: security review, test transactions, mobile QA, accessibility, privacy/terms updates.

## Non-negotiable launch gates
- Never store payment card data.
- Never expose uploaded original files through public URLs.
- Never accept products without ownership/license confirmation.
- No fake checkout, fake upload, fake seller account, or fake order success.
- Verify payment server-side before marking an order paid or granting downloads.
- Confirm provider fees, country support and free-tier limits before integration.
