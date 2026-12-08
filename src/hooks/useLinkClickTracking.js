import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { linkEventName } from "../analytics/linkEvents";

// One delegated listener covers every phone/contact link in the app (nav,
// hero, CTA banners, footer) without wiring up each component.
export function useLinkClickTracking() {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.("a[href]");
      const name = link && linkEventName(link.getAttribute("href"));
      if (name) track(name, { path: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
