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

Only state facts that are true for the shop (prices, hours, policies). Hours in the "Service Hours" box come from `SERVICE_HOURS` in `scripts/lib/shared.mjs`.

To preview drafts locally on PowerShell:

```powershell
$env:SERVICES_INCLUDE_DRAFTS = "1"
npm.cmd run services:build
Remove-Item Env:SERVICES_INCLUDE_DRAFTS
```
