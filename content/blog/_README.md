# Blog Authoring

Create one Markdown file per post in this folder. Files that start with `_` are ignored.

Blog styling lives in `content/blog/blog.css`. The build copies it into `public/blog/blog.css`, so edit this source file instead of the generated file.

Required front matter:

```md
---
title: "Post title"
description: "A one-sentence search result description."
date: "2026-06-09"
updated: "2026-06-09"
slug: "post-url-slug"
tags:
  - Maintenance
draft: false
---
```

Optional front matter:

- `seoTitle: "Search-friendly title (Checklist)"`: used for the `<title>` tag (the blue link in Google) instead of `title`. `title` stays the on-page H1. Write it as a complete title of about 60 characters or fewer; it is used as-is, without the " | Burns' Auto Repair Blog" suffix that plain `title` gets.

- `inspectionCta: true`: for PA inspection posts. Adds a short "Need a PA inspection in Newtown?" callout (phone link + link to the inspection service page) right after the intro, i.e. before the first `##`/`###` section heading, and swaps the generic end-of-post call to action for the inspection version.

Phone (`tel:`) and Contact/email link clicks on every page are reported to Vercel Web Analytics as `phone_click` / `booking_click` events (see `src/analytics/linkEvents.js`).

Set `draft: true` while writing. Drafts are skipped by the normal build.

Scheduled posts: a post with `draft: false` and a `date` later than the build day (New York time) is built at its URL but marked `noindex` and left out of the blog index, RSS feed, and sitemap. It only shows up in those after a build runs on or after its date, so the site has to be redeployed that day. `.github/workflows/scheduled-rebuild.yml` does this automatically every Monday morning, so schedule posts for Mondays (or run that workflow manually from the GitHub Actions tab).

To preview drafts locally on PowerShell, run:

```powershell
$env:BLOG_INCLUDE_DRAFTS = "1"
npm.cmd run blog:build
Remove-Item Env:BLOG_INCLUDE_DRAFTS
```

On macOS or Linux, run:

```sh
BLOG_INCLUDE_DRAFTS=1 npm run blog:build
```

Supported Markdown:

- `##`, `###`, and `####` headings
- Paragraphs
- Bulleted and numbered lists
- Links
- Bold, italic, and inline code
- Blockquotes
- Fenced code blocks
- Standalone images
