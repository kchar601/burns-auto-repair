export const SITE_URL = "https://www.burnsautorepair.com";
export const SITE_NAME = "Burns' Auto Repair";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/Burns%20favicon.png`;

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: "en-US",
};

export const AUTO_REPAIR_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${SITE_URL}/#autorepair`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  image: DEFAULT_OG_IMAGE,
  telephone: "+12159683791",
  email: "office@burnsautorepair.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "19 N Sycamore Street",
    addressLocality: "Newtown",
    addressRegion: "PA",
    postalCode: "18940",
    addressCountry: "US",
  },
  // Coordinates match the map marker on the Contact page.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.23041,
    longitude: -74.93777,
  },
  hasMap: "https://maps.app.goo.gl/XPAXPgE9K1cnejQG6",
  areaServed: [
    "Newtown, PA",
    "Newtown Township, PA",
    "Yardley, PA",
    "Langhorne, PA",
    "Richboro, PA",
    "Wrightstown, PA",
    "Bucks County, PA",
  ].map((name) => ({ "@type": "Place", name })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Auto Repair Services",
    itemListElement: [
      {
        name: "PA State Inspection & Emissions",
        url: `${SITE_URL}/services/pa-state-inspection-newtown-pa`,
      },
      { name: "Oil Change", url: `${SITE_URL}/services/oil-change-newtown-pa` },
      { name: "Brake & Tire Repair", url: `${SITE_URL}/services#brakes-tires` },
      {
        name: "Check Engine Diagnostics",
        url: `${SITE_URL}/services#check-engine-diagnostics`,
      },
      {
        name: "Steering & Suspension Repair",
        url: `${SITE_URL}/services#steering-suspension`,
      },
      { name: "Auto AC & Heating Repair", url: `${SITE_URL}/services#ac-heating` },
      {
        name: "Auto Electrical Repair",
        url: `${SITE_URL}/services#electrical-systems`,
      },
    ].map(({ name, url }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, url },
    })),
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "07:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "16:00",
    },
  ],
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
