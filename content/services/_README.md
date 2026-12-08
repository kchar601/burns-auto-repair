# Service Landing Pages

One Markdown file per service page. Files that start with `_` are ignored.

Pages are generated at `/services/<slug>` by `scripts/build-services.mjs` as static, pre-rendered HTML (good for search engines). They reuse the blog styling from `content/blog/blog.css` and are added to the sitemap automatically. `/services` itself is still the React page.

Use these for **service + town** searches you want to rank for (for example "oil change newtown pa"). Write blog posts for questions ("how often should I change my oil?") and link them to the matching service page.

Required front matter:

```md
---
title: "Oil Change in Newtown, PA"            # the H1
seoTitle: "Oil Change in Newtown, PA | Burns' Auto Repair"  # optional, under ~60 characters
description: "Shown under the H1 and in Google results. Under ~160 characters."
serviceType: "Oil change"                      # used in Service schema
updated: "2026-11-11"
slug: "oil-change-newtown-pa"
draft: false
---
```

FAQ: put questions as `###` headings under a `## Frequently Asked Questions` heading. They are turned into FAQPage structured data automatically.

Notes to self go in the front matter as `#` comment lines (for example `# TODO(keith): confirm alignment service`). The build ignores them, so they never appear on the page. Don't put TODOs in the body of a published page; they would be shown to visitors.

Each section on `/services` (the React page) links to its own page here with a "Learn more" link; keep those in step when adding a page, and add it to the footer lists in `src/components/AppFooter/AppFooter.jsx` and `renderFooter()` in `scripts/lib/shared.mjs`.

Only state facts that are true for the shop (prices, hours, policies). Hours in the "Service Hours" box come from `SERVICE_HOURS` in `scripts/lib/shared.mjs`.

To preview drafts locally on PowerShell:

```powershell
$env:SERVICES_INCLUDE_DRAFTS = "1"
npm.cmd run services:build
Remove-Item Env:SERVICES_INCLUDE_DRAFTS
```
