export const SITE_URL = "https://www.burnsautorepair.com";
// Display name used in page titles and visible copy.
export const SITE_NAME = "Burns' Auto Repair";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/Burns%20favicon.png`;

// ---------------------------------------------------------------------------
// Business facts (NAP). Single source for structured data on every page, the
// React app and the static blog/service/careers pages (scripts/lib/shared.mjs).
// ---------------------------------------------------------------------------
// TODO(keith): confirm the exact business name on the Google Business Profile.
// Structured data uses "Burns Auto Repair" (no apostrophe, matches the legal
// name "Burns Auto Repair, Inc."); the site copy mostly says "Burns' Auto Repair".
export const BUSINESS_NAME = "Burns Auto Repair";
export const BUSINESS_ALT_NAME = "Burns' Auto Repair";
export const BUSINESS_PHONE = {
  e164: "+12159683791",
  display: "215-968-3791",
  href: "tel:+12159683791",
};
export const BUSINESS_EMAIL = "office@burnsautorepair.com";
export const BUSINESS_ADDRESS = {
  street: "19 N Sycamore Street",
  city: "Newtown",
  region: "PA",
  postalCode: "18940",
  country: "US",
};
export const BUSINESS_MAP_URL = "https://maps.app.goo.gl/XPAXPgE9K1cnejQG6";

// Auto repair & inspection hours (the gas station / pickup desk keeps longer
// hours; see SmartStatus.jsx). Days use schema.org day names.
export const REPAIR_HOURS = [
  {
    label: "Monday – Friday",
    display: "8:00am – 5:00pm",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  {
    label: "Saturday",
    display: "7:00am – 12:00pm",
    days: ["Saturday"],
    opens: "07:00",
    closes: "12:00",
  },
];

// Wikipedia links pin down *which* Newtown: Google sometimes confuses it with
// Newtown Square, PA (Delaware County), a different town.
export const SERVICE_AREA = [
  {
    name: "Newtown, PA",
    sameAs: "https://en.wikipedia.org/wiki/Newtown,_Bucks_County,_Pennsylvania",
  },
  {
    name: "Newtown Township, PA",
    sameAs: "https://en.wikipedia.org/wiki/Newtown_Township,_Bucks_County,_Pennsylvania",
  },
  { name: "Yardley, PA" },
  { name: "Langhorne, PA" },
  { name: "Richboro, PA" },
  { name: "Wrightstown, PA" },
  {
    name: "Bucks County, PA",
    sameAs: "https://en.wikipedia.org/wiki/Bucks_County,_Pennsylvania",
  },
];

export const AUTO_REPAIR_ID = `${SITE_URL}/#autorepair`;

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: BUSINESS_NAME,
  alternateName: BUSINESS_ALT_NAME,
  inLanguage: "en-US",
  publisher: { "@id": AUTO_REPAIR_ID },
};

// Output on every page (React Seo component + static renderPage()).
export const AUTO_REPAIR_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": AUTO_REPAIR_ID,
  name: BUSINESS_NAME,
  alternateName: BUSINESS_ALT_NAME,
  url: `${SITE_URL}/`,
  logo: DEFAULT_OG_IMAGE,
  image: DEFAULT_OG_IMAGE,
  telephone: BUSINESS_PHONE.e164,
  email: BUSINESS_EMAIL,
  foundingDate: "1957",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_ADDRESS.street,
    addressLocality: BUSINESS_ADDRESS.city,
    addressRegion: BUSINESS_ADDRESS.region,
    postalCode: BUSINESS_ADDRESS.postalCode,
    addressCountry: BUSINESS_ADDRESS.country,
  },
  // Coordinates match the map marker on the Contact page.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.23041,
    longitude: -74.93777,
  },
  hasMap: BUSINESS_MAP_URL,
  areaServed: SERVICE_AREA.map(({ name, sameAs }) => ({
    "@type": "Place",
    name,
    ...(sameAs ? { sameAs } : {}),
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Auto Repair Services",
    itemListElement: [
      {
        name: "PA State Inspection & Emissions",
        url: `${SITE_URL}/services/pa-state-inspection-newtown-pa`,
      },
      { name: "Oil Change", url: `${SITE_URL}/services/oil-change-newtown-pa` },
      {
        name: "Scheduled Auto Maintenance",
        url: `${SITE_URL}/services/scheduled-maintenance-newtown-pa`,
      },
      { name: "Brake & Tire Repair", url: `${SITE_URL}/services/brake-tire-repair-newtown-pa` },
      {
        name: "Check Engine Diagnostics",
        url: `${SITE_URL}/services/check-engine-diagnostics-newtown-pa`,
      },
      {
        name: "Steering & Suspension Repair",
        url: `${SITE_URL}/services/steering-suspension-newtown-pa`,
      },
      { name: "Auto AC & Heating Repair", url: `${SITE_URL}/services/ac-heating-repair-newtown-pa` },
      {
        name: "Auto Electrical Repair",
        url: `${SITE_URL}/services/electrical-repair-newtown-pa`,
      },
    ].map(({ name, url }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, url },
    })),
  },
  openingHoursSpecification: REPAIR_HOURS.map(({ days, opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days,
    opens,
    closes,
  })),
  // TODO(keith): add the Google Business Profile URL (the "Share" link from
  // the profile, e.g. https://maps.google.com/?cid=...) and any other
  // listings (Yelp, BBB) the shop actively maintains.
  sameAs: [
    "https://www.facebook.com/BurnsAutoRepair19/",
    "https://www.instagram.com/burnsautorepair/",
  ],
};

export function toAbsoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return new URL(normalizedPath, SITE_URL).toString();
}

export function buildBreadcrumbSchema(items) {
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
