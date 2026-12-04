# Aura Music landing — Astro redesign

Build: npm install; npm run build; npm run preview. Node 22.12+. Deploy only after preview and consent tests. The production branch remains unchanged.

Optional analytics and advertising are now independent opt-in preferences. Old combined consent is not reused. Adsterra banner and native units remain configured inside isolated iframes without same-origin permission; verify real rendering before production. Direct popunder/third-party ad scripts and AdSense loader are intentionally not activated until separate provider and certified CMP review. Umami runs only with analytics consent. Withdrawal reloads the document. Legal pages are drafts, not proof of compliance.

Editorial Markdown is repository-authored; raw HTML and unapproved URL schemes fail build. Duplicate slugs fail build. Check all journal links, sitemap and mobile layout. Confirm that advertised application features exist in current deployed app. No production deploy or paid integration was performed.
