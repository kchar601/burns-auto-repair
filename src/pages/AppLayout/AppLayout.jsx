import { Outlet } from "react-router-dom";
import AppNav from "../../components/AppNav/AppNav";
import AppFooter from "../../components/AppFooter/AppFooter";
import { useScrollManager } from "./../../hooks/useScrollManager";
import { useLinkClickTracking } from "./../../hooks/useLinkClickTracking";

const SERVICE_TAB_SLUGS = [
  "brakes-tires",
  "steering-suspension",
  "ac-heating",
  "check-engine-diagnostics",
  "electrical-systems",
];

function AppLayout() {
  useScrollManager({
    offset: 96,
    tabsAnchorId: "services-tabs",
    tabSlugs: SERVICE_TAB_SLUGS,
  });
  useLinkClickTracking();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <AppNav />
      {/* Skip-link target. Each page renders its own <main> right after it. */}
      <span id="main-content" tabIndex={-1} />
      <Outlet />
      <AppFooter />
    </>
  );
}

export default AppLayout;
