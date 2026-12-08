import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// index.html carries a homepage <title>/description for crawlers that don't
// run JS. Every route renders its own via <Seo />, which React adds alongside
// (not instead of) existing tags, so drop the fallbacks to avoid duplicates.
document
  .querySelectorAll("[data-seo-fallback]")
  .forEach((element) => element.remove());

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
