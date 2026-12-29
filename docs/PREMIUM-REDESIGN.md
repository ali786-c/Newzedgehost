# ZedgeHost Studio / premium redesign

This is a new creative direction, not a recolor of the old website. The original
source snapshot is preserved in the new repository's `original-baseline` branch
with the exact original tree from `ali786-c/zedgehostwebsitenewui@0dd81e1`.
Production zedgehost.com and the original repository are untouched.

## New design
- Original light editorial design, large concise hero typography, custom
  generated glass/metal artwork and subtle reduced-motion-aware animations.
- Rebuilt homepage with domain finder, asymmetrical product bento, compact
  transparent pricing, infrastructure and support sections.
- New product hero for hosting, WordPress, cloud, Linux/Windows VPS, dedicated,
  reseller, email, domains, security and builder pages.
- Blog with featured article, live search and category filters, and article
  table-of-contents layout. About, policies and standalone account pages also
  use new layouts and visual identity.
- All existing plan prices, checkout links, form actions and route filenames
  retained. Refund-policy canonical and misleading privacy intro corrected.
- Public SEO titles, descriptions and structured data remain intact except the
  corrected refund schema. Marketing page H1s changed intentionally for the
  new editorial voice, with the site metadata retaining search relevance.
- Responsive desktop/mobile QA, 9 unit tests, lint, 83 static route builds and
  78 sitemap URLs. No missing local asset references.

Run `npm ci`, `npm run build`, `npm test`, and `npm run lint`.
The preview workflow is manual. No automatic production deployment is set up.
