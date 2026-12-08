import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  AUTO_REPAIR_ID,
  AUTO_REPAIR_SCHEMA,
  BUSINESS_ADDRESS,
  BUSINESS_MAP_URL,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  DEFAULT_OG_IMAGE,
  REPAIR_HOURS,
  SERVICE_AREA as SERVICE_AREA_PLACES,
  SITE_NAME,
  SITE_URL,
  WEBSITE_SCHEMA,
  toAbsoluteUrl,
} from "../../src/seo/seoConfig.js";

import { linkEventName } from "../../src/analytics/linkEvents.js";

const LIB_DIR = path.dirname(fileURLToPath(import.meta.url));

export const ROOT_DIR = path.resolve(LIB_DIR, "..", "..");
export const PUBLIC_DIR = path.join(ROOT_DIR, "public");

// Business facts come from src/seo/seoConfig.js so the static pages, the React
// app and the structured data can't disagree.
export const PHONE_DISPLAY = BUSINESS_PHONE.display;
export const PHONE_HREF = BUSINESS_PHONE.href;
export const SHOP_ADDRESS = BUSINESS_ADDRESS;
export const SHOP_MAP_URL = BUSINESS_MAP_URL;

// Repair & inspection hours (matches the hours stated in blog posts).
export const SERVICE_HOURS = REPAIR_HOURS.map(({ label, display }) => ({
  days: label,
  hours: display,
}));

export const SERVICE_AREA = SERVICE_AREA_PLACES.map(({ name }) => name);

// The blog build copies the logo into public/blog; every generated page reuses it.
export const LOGO_FILENAME = "burnsautologo-white.webp";
export const LOGO_SOURCE = path.join(
  ROOT_DIR,
  "src",
  "assets",
  "burnsautologo white.webp",
);

export function parseFrontMatter(frontMatter) {
  const data = {};
  let currentListKey = null;

  for (const rawLine of frontMatter.split(/\r?\n/)) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const listItem = trimmed.match(/^-\s+(.+)$/);
    if (listItem && currentListKey) {
      data[currentListKey].push(parseScalar(listItem[1]));
      continue;
    }

    const keyValue = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!keyValue) {
      throw new Error(`Unsupported front matter line: ${rawLine}`);
    }

    const [, key, value] = keyValue;
    if (!value) {
      data[key] = [];
      currentListKey = key;
      continue;
    }

    data[key] = parseScalar(value);
    currentListKey = null;
  }

  return data;
}

function parseScalar(value) {
  const trimmed = value.trim();

  if (trimmed === "true") return true;
  if (trimmed === "false") return false;

  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return trimmed
      .slice(1, -1)
      .split(",")
      .map((item) => parseScalar(item.trim()))
      .filter(Boolean);
  }

  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }

  return trimmed;
}

export function renderPage({
  title,
  description,
  canonicalPath,
  body,
  structuredData = [],
  ogType = "website",
  imageUrl = DEFAULT_OG_IMAGE,
  noindex = false,
  extraHead = "",
}) {
  const canonicalUrl = toAbsoluteUrl(canonicalPath);
  // WebSite + AutoRepair go on every page, like the React Seo component.
  const schema = [WEBSITE_SCHEMA, AUTO_REPAIR_SCHEMA, ...structuredData]
    .map((item) => `<script type="application/ld+json">${JSON.stringify(item)}</script>`)
    .join("\n");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeAttr(description)}" />
    <meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow"}" />
    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Rambla:wght@700&display=swap" />
    <link rel="stylesheet" href="/blog/blog.css" />
    <link rel="icon" type="image/png" href="/Burns favicon.png" media="(prefers-color-scheme: light)" />
    <link rel="icon" type="image/png" href="/Burns favicon light.png" media="(prefers-color-scheme: dark)" />
    <meta property="og:type" content="${escapeAttr(ogType)}" />
    <meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />
    <meta property="og:title" content="${escapeAttr(title)}" />
    <meta property="og:description" content="${escapeAttr(description)}" />
    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
    <meta property="og:image" content="${escapeAttr(imageUrl)}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeAttr(title)}" />
    <meta name="twitter:description" content="${escapeAttr(description)}" />
    <meta name="twitter:image" content="${escapeAttr(imageUrl)}" />
    ${extraHead}
    ${schema}
    ${ANALYTICS_HEAD}
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to main content</a>
    ${renderHeader()}
    <main id="main-content" tabindex="-1">
      ${body}
    </main>
    ${renderFooter()}
  </body>
</html>
`;
}

// Vercel Web Analytics for the static pages (the React app loads the same
// script through <Analytics /> in src/App.jsx). The click listener reuses the
// React app's linkEventName() so both report identical phone_click /
// booking_click events with the page path.
const ANALYTICS_HEAD = `<script>
      window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
      (function () {
        ${linkEventName.toString()}
        document.addEventListener("click", function (event) {
          var link = event.target.closest ? event.target.closest("a[href]") : null;
          var name = link && linkEventName(link.getAttribute("href"));
          if (name) window.va("event", { name: name, data: { path: location.pathname } });
        });
      })();
    </script>
    <script defer src="/_vercel/insights/script.js"></script>`;

// PA inspection call-to-action used in inspection-related blog posts
// (front matter `inspectionCta: true`). "inline" sits after the intro;
// "footer" replaces the generic end-of-post CTA.
export function renderInspectionCallout(variant = "inline") {
  const servicePath = "/services/pa-state-inspection-newtown-pa";
  if (variant === "inline") {
    return `<aside class="service-cta inline-cta" aria-label="PA state inspection at Burns Auto Repair">
          <p><strong>Need a PA inspection in Newtown?</strong> Burns Auto Repair handles safety and emissions inspections. Call <a href="${PHONE_HREF}">${PHONE_DISPLAY}</a> or <a href="${servicePath}">see inspection details</a>.</p>
        </aside>`;
  }
  return `<aside class="service-cta" aria-label="Schedule a PA state inspection">
          <h3>Need a PA inspection in Newtown?</h3>
          <p>Burns Auto Repair handles PA safety and emissions inspections, weekdays and Saturday mornings. Call us to schedule, or see what to expect.</p>
          <div class="cta-row">
            <a class="button" href="${PHONE_HREF}">Call ${PHONE_DISPLAY}</a>
            <a class="button secondary" href="${servicePath}">See inspection details</a>
          </div>
        </aside>`;
}

const PHONE_ICON = `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>`;

// Header and footer mirror the React AppNav / AppFooter components so the
// static pages are indistinguishable from the app. Keep them in sync.
export function renderHeader() {
  return `
    <header class="site-header">
      <div class="container site-header-inner">
        <a class="logo-link" href="/" aria-label="Burns Auto Repair home">
          <img
            class="site-logo"
            src="/blog/${LOGO_FILENAME}"
            alt="Burns Auto Repair logo"
            width="941"
            height="301"
            loading="eager"
            decoding="async"
          />
        </a>
        <nav id="site-nav" class="site-nav" aria-label="Main navigation">
          <ul class="site-nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/testimonials">Testimonials</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
          <a class="button nav-cta" href="${PHONE_HREF}">${PHONE_ICON}<span>${PHONE_DISPLAY}</span></a>
        </nav>
        <button type="button" class="nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="site-nav">
          <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </header>
    <script>
      (function () {
        var toggle = document.querySelector(".nav-toggle");
        var nav = document.getElementById("site-nav");
        if (!toggle || !nav) return;
        function setOpen(open) {
          nav.classList.toggle("is-open", open);
          toggle.setAttribute("aria-expanded", open ? "true" : "false");
        }
        toggle.addEventListener("click", function () {
          setOpen(!nav.classList.contains("is-open"));
        });
        document.addEventListener("keydown", function (event) {
          if (event.key === "Escape") setOpen(false);
        });
      })();
    </script>
  `;
}

export function renderFooter() {
  const hours = SERVICE_HOURS.map(
    (row) => `<li><span>${escapeHtml(row.days)}</span> ${escapeHtml(row.hours)}</li>`,
  ).join("");

  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <a class="footer-logo-link" href="/" aria-label="Burns Auto Repair home">
            <img
              class="site-logo"
              src="/blog/${LOGO_FILENAME}"
              alt="Burns Auto Repair logo"
              width="941"
              height="301"
              loading="lazy"
              decoding="async"
            />
          </a>
          <p>Family-owned auto repair in Newtown, PA since 1957.</p>
          <ul class="footer-hours" aria-label="Repair and inspection hours">${hours}</ul>
        </div>
        <nav aria-label="Quick links">
          <h2 class="footer-heading">Quick Links</h2>
          <ul class="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/testimonials">Testimonials</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 class="footer-heading">Services</h2>
          <ul class="footer-links">
            <li><a href="/services/pa-state-inspection-newtown-pa">PA State Inspections &amp; Emissions</a></li>
            <li><a href="/services/oil-change-newtown-pa">Oil Changes</a></li>
            <li><a href="/services/scheduled-maintenance-newtown-pa">Scheduled Maintenance</a></li>
            <li><a href="/services/brake-tire-repair-newtown-pa">Brakes &amp; Tires</a></li>
            <li><a href="/services/steering-suspension-newtown-pa">Steering &amp; Suspension</a></li>
            <li><a href="/services/ac-heating-repair-newtown-pa">AC &amp; Heating</a></li>
            <li><a href="/services/check-engine-diagnostics-newtown-pa">Check Engine &amp; Diagnostics</a></li>
            <li><a href="/services/electrical-repair-newtown-pa">Electrical Systems</a></li>
          </ul>
        </nav>
        <div>
          <h2 class="footer-heading">Contact</h2>
          <ul class="footer-links">
            <li><a href="${PHONE_HREF}">(215) 968-3791</a></li>
            <li><a href="mailto:office+website@burnsautorepair.com">office@burnsautorepair.com</a></li>
            <li>
              <a href="${SHOP_MAP_URL}">
                19 N Sycamore Street<br />
                Newtown, PA 18940
              </a>
            </li>
          </ul>
          <div class="social-links">
            <a aria-label="Visit Burns' Auto Repair's Facebook Page" href="https://www.facebook.com/BurnsAutoRepair19/"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" fill="currentColor"><path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z"/></svg></a>
            <a aria-label="Visit Burns' Auto Repair's Instagram Page" href="https://www.instagram.com/burnsautorepair/"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg></a>
          </div>
        </div>
      </div>
      <div class="container">
        <div class="copyright">
          <small>&copy; ${new Date().getFullYear()} Burns Auto Repair, Inc. All rights reserved.</small>
          <small>Website by <a href="https://www.charltonit.com">Charlton IT</a></small>
        </div>
      </div>
    </footer>
  `;
}

// Accessibility: the page title is the <h1>, so body headings must start at
// <h2> without skipping a level. Posts written with "###" as their top heading
// are shifted up so screen-reader heading navigation stays in order.
export function normalizeHeadingLevels(markdown) {
  const lines = markdown.split(/\r?\n/);
  const headingLines = [];
  let inFence = false;

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    const match = trimmed.match(/^(#{2,6})\s+\S/);
    if (match) headingLines.push({ index, level: match[1].length });
  });

  if (!headingLines.length) return markdown;
  const shift = Math.min(...headingLines.map((h) => h.level)) - 2;
  if (shift <= 0) return markdown;

  for (const { index, level } of headingLines) {
    lines[index] = lines[index].replace(/^(\s*)#+/, `$1${"#".repeat(level - shift)}`);
  }
  return lines.join("\n");
}

export function renderMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  let paragraph = [];
  let list = null;
  let quote = [];
  let codeFence = null;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!list) return;
    html.push(`<${list.type}>${list.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</${list.type}>`);
    list = null;
  };

  const flushQuote = () => {
    if (!quote.length) return;
    html.push(`<blockquote>${quote.map((line) => `<p>${renderInline(line)}</p>`).join("")}</blockquote>`);
    quote = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (codeFence) {
      if (trimmed.startsWith("```")) {
        html.push(
          `<pre><code${codeFence.language ? ` class="language-${escapeAttr(codeFence.language)}"` : ""}>${escapeHtml(codeFence.lines.join("\n"))}</code></pre>`,
        );
        codeFence = null;
      } else {
        codeFence.lines.push(line);
      }
      continue;
    }

    const fence = trimmed.match(/^```([A-Za-z0-9_-]+)?$/);
    if (fence) {
      flushParagraph();
      flushList();
      flushQuote();
      codeFence = { language: fence[1] || "", lines: [] };
      continue;
    }

    if (!trimmed) {
      flushParagraph();
      flushList();
      flushQuote();
      continue;
    }

    const heading = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      flushQuote();
      const level = heading[1].length;
      html.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    const image = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) {
      flushParagraph();
      flushList();
      flushQuote();
      html.push(
        `<figure><img src="${escapeAttr(image[2])}" alt="${escapeAttr(image[1])}" loading="lazy" decoding="async" /></figure>`,
      );
      continue;
    }

    const unordered = trimmed.match(/^[-*]\s+(.+)$/);
    if (unordered) {
      flushParagraph();
      flushQuote();
      if (!list || list.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(unordered[1]);
      continue;
    }

    const ordered = trimmed.match(/^\d+\.\s+(.+)$/);
    if (ordered) {
      flushParagraph();
      flushQuote();
      if (!list || list.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(ordered[1]);
      continue;
    }

    const blockquote = trimmed.match(/^>\s?(.+)$/);
    if (blockquote) {
      flushParagraph();
      flushList();
      quote.push(blockquote[1]);
      continue;
    }

    paragraph.push(trimmed);
  }

  flushParagraph();
  flushList();
  flushQuote();

  if (codeFence) {
    throw new Error("Unclosed markdown code fence.");
  }

  return html.join("\n");
}

function renderInline(text) {
  let rendered = escapeHtml(text);
  rendered = rendered.replace(/`([^`]+)`/g, "<code>$1</code>");
  rendered = rendered.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  rendered = rendered.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  rendered = rendered.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_, label, href) => `<a href="${escapeAttr(href)}">${label}</a>`,
  );
  return rendered;
}

// References the sitewide AutoRepair entity; name/url/logo are repeated so the
// publisher is still complete for parsers that don't resolve @id.
export function schemaPublisher() {
  return {
    "@type": "AutoRepair",
    "@id": AUTO_REPAIR_ID,
    name: BUSINESS_NAME,
    url: `${SITE_URL}/`,
    logo: DEFAULT_OG_IMAGE,
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

const FAQ_HEADING = /^##\s+(frequently asked questions|faqs?)\s*$/i;

// Reads "### Question" + answer paragraphs under a "## Frequently Asked Questions"
// heading so the visible FAQ and the FAQPage schema can never drift apart.
// Blog posts must pass markdown through normalizeHeadingLevels() first, so a
// post written with "###"/"####" headings is read at the same levels as here.
export function extractFaqs(markdown) {
  const faqs = [];
  let inFaq = false;
  let current = null;

  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (/^##\s/.test(trimmed)) {
      inFaq = FAQ_HEADING.test(trimmed);
      current = null;
      continue;
    }
    if (!inFaq) continue;

    const question = trimmed.match(/^###\s+(.+)$/);
    if (question) {
      current = { question: question[1], answer: [] };
      faqs.push(current);
    } else if (current && trimmed) {
      current.answer.push(trimmed);
    }
  }

  return faqs.map(({ question, answer }) => ({
    question,
    answer: answer
      .join(" ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*`]/g, ""),
  }));
}

export function faqSchema(faqs, pageUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function requiredString(value, key, filePath) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${relativePath(filePath)} needs a ${key} field.`);
  }
  return value.trim();
}

export function requiredDate(value, key, filePath) {
  const stringValue = requiredString(value, key, filePath);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(stringValue)) {
    throw new Error(`${relativePath(filePath)} ${key} must use YYYY-MM-DD.`);
  }
  const parsed = new Date(`${stringValue}T00:00:00.000Z`);
  if (Number.isNaN(parsed.valueOf())) {
    throw new Error(`${relativePath(filePath)} ${key} is not a valid date.`);
  }
  return stringValue;
}

export function formatDisplayDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00.000Z`));
}

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function assertInside(parentDir, childPath) {
  const relative = path.relative(parentDir, childPath);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Refusing to write outside ${relativePath(parentDir)}.`);
  }
}

export function relativePath(filePath) {
  return path.relative(ROOT_DIR, filePath).replaceAll(path.sep, "/");
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

export function escapeXml(value) {
  return escapeAttr(value).replace(/'/g, "&apos;");
}
