// Maps a clicked link's href to a Vercel Web Analytics custom event name, or
// null if the click isn't tracked. The site books appointments by phone, so:
//   phone_click   – any tel: link (header, hero "Schedule Service", CTAs, footer)
//   booking_click – links to the Contact page or the shop email
//
// Used by the React app (useLinkClickTracking) AND inlined into the static
// blog/service/careers pages via Function.prototype.toString() in
// scripts/lib/shared.mjs. Keep it self-contained: no imports, no outer variables.
export function linkEventName(href) {
  if (!href) return null;
  if (/^tel:/i.test(href)) return "phone_click";
  if (/^mailto:/i.test(href)) return "booking_click";
  const path = href
    .replace(/^https?:\/\/(www\.)?burnsautorepair\.com/i, "")
    .split(/[?#]/)[0]
    .replace(/\/$/, "");
  if (path === "/contact") return "booking_click";
  return null;
}
