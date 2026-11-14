import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_NAME, toAbsoluteUrl } from "../src/seo/seoConfig.js";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  PUBLIC_DIR,
  ROOT_DIR,
  SERVICE_AREA,
  SERVICE_HOURS,
  SHOP_ADDRESS,
  SHOP_MAP_URL,
  assertInside,
  breadcrumbSchema,
  escapeAttr,
  escapeHtml,
  parseFrontMatter,
  relativePath,
  renderMarkdown,
  renderPage,
  requiredDate,
  requiredString,
  slugify,
} from "./lib/shared.mjs";

// Static, pre-rendered service landing pages served at /services/<slug>.
// /services itself stays a React route; only the nested slugs are static.
const CONTENT_DIR = path.join(ROOT_DIR, "content", "services");
const SERVICES_OUTPUT_DIR = path.join(PUBLIC_DIR, "services");
const INCLUDE_DRAFTS = process.env.SERVICES_INCLUDE_DRAFTS === "1";
const FAQ_HEADING = /^##\s+(frequently asked questions|faqs?)\s*$/i;

export async function buildServices() {
  await fs.mkdir(CONTENT_DIR, { recursive: true });
  assertInside(PUBLIC_DIR, SERVICES_OUTPUT_DIR);

  const pages = await loadServicePages();
  const visiblePages = pages.filter((page) => !page.draft || INCLUDE_DRAFTS);

  await fs.rm(SERVICES_OUTPUT_DIR, { recursive: true, force: true });
  await fs.mkdir(SERVICES_OUTPUT_DIR, { recursive: true });

  await Promise.all(
    visiblePages.map(async (page) => {
      const outputDir = path.join(SERVICES_OUTPUT_DIR, page.slug);
      assertInside(SERVICES_OUTPUT_DIR, outputDir);
      await fs.mkdir(outputDir, { recursive: true });
      await fs.writeFile(path.join(outputDir, "index.html"), renderServicePage(page));
    }),
  );

  const draftNote = INCLUDE_DRAFTS ? " including drafts" : "";
  console.log(`Built ${visiblePages.length} service page(s)${draftNote}.`);
}

export async function loadServicePages() {
  let filenames;
  try {
    filenames = await fs.readdir(CONTENT_DIR);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const pages = await Promise.all(
    filenames
      .filter((filename) => filename.endsWith(".md") && !filename.startsWith("_"))
      .sort()
      .map(async (filename) => {
        const filePath = path.join(CONTENT_DIR, filename);
        return parseServicePage(await fs.readFile(filePath, "utf8"), filePath);
      }),
  );

  const slugs = new Set();
  for (const page of pages) {
    if (slugs.has(page.slug)) {
      throw new Error(`Duplicate service page slug "${page.slug}".`);
    }
    slugs.add(page.slug);
  }

  return pages;
}

function parseServicePage(source, filePath) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`${relativePath(filePath)} needs front matter between --- lines.`);
  }

  const data = parseFrontMatter(match[1]);
  const markdown = match[2].trim();
  const title = requiredString(data.title, "title", filePath);
  const slug = slugify(data.slug || title);

  if (!slug) {
    throw new Error(`${relativePath(filePath)} needs a valid slug or title.`);
  }

  return {
    title,
    seoTitle: data.seoTitle ? String(data.seoTitle) : `${title} | ${SITE_NAME}`,
    description: requiredString(data.description, "description", filePath),
    serviceType: requiredString(data.serviceType, "serviceType", filePath),
    updated: requiredDate(data.updated, "updated", filePath),
    slug,
    bodyHtml: renderMarkdown(markdown),
    faqs: extractFaqs(markdown),
    draft: data.draft === true,
    canonicalPath: `/services/${slug}`,
    url: toAbsoluteUrl(`/services/${slug}`),
  };
}

// Reads "### Question" + answer paragraphs under a "## Frequently Asked Questions"
// heading so the visible FAQ and the FAQPage schema can never drift apart.
function extractFaqs(markdown) {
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

function renderServicePage(page) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${page.url}#service`,
      name: page.title,
      serviceType: page.serviceType,
      description: page.description,
      url: page.url,
      areaServed: SERVICE_AREA.map((name) => ({ "@type": "Place", name })),
      provider: {
        "@type": "AutoRepair",
        "@id": `${toAbsoluteUrl("/")}#autorepair`,
        name: SITE_NAME,
        url: toAbsoluteUrl("/"),
        telephone: PHONE_HREF.replace("tel:", ""),
        address: {
          "@type": "PostalAddress",
          streetAddress: SHOP_ADDRESS.street,
          addressLocality: SHOP_ADDRESS.city,
          addressRegion: SHOP_ADDRESS.region,
          postalCode: SHOP_ADDRESS.postalCode,
          addressCountry: "US",
        },
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: page.title, path: page.canonicalPath },
    ]),
  ];

  if (page.faqs.length) {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${page.url}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }

  const hoursHtml = SERVICE_HOURS.map(
    (row) => `<li><strong>${escapeHtml(row.days)}:</strong> ${escapeHtml(row.hours)}</li>`,
  ).join("");

  return renderPage({
    title: page.seoTitle,
    description: page.description,
    canonicalPath: page.canonicalPath,
    noindex: page.draft,
    structuredData,
    body: `
      <article class="article-shell service-page">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span>
          <a href="/services">Services</a> <span aria-hidden="true">/</span>
          <span aria-current="page">${escapeHtml(page.title)}</span>
        </nav>
        <header class="article-header">
          <p class="eyebrow">Family-owned in Newtown, PA since 1957</p>
          <h1>${escapeHtml(page.title)}</h1>
          <p>${escapeHtml(page.description)}</p>
          <div class="cta-row">
            <a class="button" href="${PHONE_HREF}">Call ${PHONE_DISPLAY}</a>
            <a class="button secondary" href="/contact">Contact the shop</a>
          </div>
        </header>
        <aside class="quick-facts" aria-label="Shop location and hours">
          <div>
            <h2>Location</h2>
            <p><a href="${escapeAttr(SHOP_MAP_URL)}">${escapeHtml(SHOP_ADDRESS.street)}<br />${escapeHtml(SHOP_ADDRESS.city)}, ${escapeHtml(SHOP_ADDRESS.region)} ${escapeHtml(SHOP_ADDRESS.postalCode)}</a></p>
          </div>
          <div>
            <h2>Service Hours</h2>
            <ul>${hoursHtml}</ul>
          </div>
          <div>
            <h2>Phone</h2>
            <p><a href="${PHONE_HREF}">${PHONE_DISPLAY}</a></p>
          </div>
        </aside>
        <div class="article-content">
          ${page.bodyHtml}
        </div>
        <aside class="service-cta" aria-label="Schedule service">
          <h3>Ready to schedule?</h3>
          <p>Call Burns' Auto Repair or send us a message and we'll find a time that works for you.</p>
          <div class="cta-row">
            <a class="button" href="${PHONE_HREF}">${PHONE_DISPLAY}</a>
            <a class="button secondary" href="/contact">Contact the shop</a>
          </div>
        </aside>
      </article>
    `,
  });
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  buildServices().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
