# Creator hub release and audit

Production remains on the previously approved release. The audio-studio development branch contains 35 browser-based tools, 24 tools grouped in Audio Studio, 200 original prompt starters across 20 genres, six generator profiles, 14 academy lessons, 70 glossary entries, 56 journal articles, a local creator workspace and a release-readiness checklist. Search index: 392 resources. Sitemap: 122 unique URLs.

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

No new paid APIs or advertising changes. Keep work on audio-studio with [skip netlify] commits until publication is explicitly approved. Production publication should use a new commit without the skip marker.
