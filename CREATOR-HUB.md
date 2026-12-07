# Creator hub release and audit

Release approved for production on December 7, 2026. This release contains 35 browser-based tools, 24 tools grouped in Audio Studio, 200 original prompt starters across 20 genres, six generator profiles, 14 academy lessons, 70 glossary entries, 56 journal articles, a local creator workspace and a release-readiness checklist. Development SEO update: 399 search resources, 129 unique sitemap URLs, six genre writing guides with 18 additional examples (the original library remains 200 prompts).

## Validation

Run locally with Node.js 22 or later:
- `node --test tests/*.test.mjs`
- `node scripts/audit-site.mjs`

The audit script checks static HTML structure, local links and fragments, sitemap destinations, search index destinations and article records. It does not replace browser testing or validate third-party services. The legacy Ihdhddex.html is excluded from active-page HTML checks; review its removal or redirect separately.

## Release blockers and outstanding checks

- The homepage currently loads advertising and analytics before the consent choice; the reject button only saves a preference. Advertising scripts were intentionally not changed. Real consent gating and a privacy/legal review must precede an AdSense readiness claim.
- No ads.txt or Netlify config exists in this branch. Confirm authorized seller information, hosting redirects and actual HTTP headers in the hosting dashboard. Do not infer the configuration from source alone.
- Verify mobile layout, accessibility, actual file decoding and audio playback/export in Chrome, Safari and Android. The static audit does not establish real-world audio quality.
- The root file is named Index.html. Keep the existing deployment convention until production routing has been verified.
- Retain the original recordings and warn users of browser memory limits.

No new paid APIs or advertising changes. Future development should use a separate branch with [skip netlify] commits until publication is explicitly approved.

## Editorial development update (2026-12-07)

All 56 journal articles have been expanded with practical examples, workflow guidance and contextual links. The article data and individual HTML pages were updated. 33 records include external reference lists; original practice exercises link to relevant local resources. Browser testing, production verification and a full SEO regression audit remain outstanding. No advertising changes were made.

All 35 tool pages and the separate creator workspace now include expanded SEO metadata, practical examples and related educational resources. Forms and executable scripts were preserved during the metadata changes. No new tool or paid API was added; browser and live SEO verification remain outstanding.
