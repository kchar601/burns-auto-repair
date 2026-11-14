import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import CtaLink from "../CtaLink/CtaLink";
import { CloseIcon, MenuIcon, PhoneIcon } from "../Icons/Icons";
import styles from "./AppNav.module.css";
import Logo from "../../assets/responsive/logo-400.webp";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
];

function AppNav() {
  const [navOpen, setNavOpen] = useState(false);

  // Close the mobile menu on Escape (links close it on click).
  useEffect(() => {
    if (!navOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navOpen]);

  return (
    <header className={styles.navbar}>
      <nav
        className={`container ${styles.navbarInner}`}
        aria-label="Main navigation"
      >
        <NavLink className={styles.logoLink} to="/">
          <img
            src={Logo}
            className={styles.logo}
            alt="Burns Auto Repair logo"
            width="400"
            height="128"
            loading="eager"
          />
        </NavLink>

        <div
          id="primary-navigation"
          className={`${styles.menu} ${navOpen ? styles.menuOpen : ""}`}
        >
          <ul className={styles.links}>
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ""}`
                  }
                  to={to}
                  end={to === "/"}
                  onClick={() => setNavOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className={styles.cta}>
            <CtaLink link="tel:+12159683791" icon={<PhoneIcon />}>
              215-968-3791
            </CtaLink>
          </div>
        </div>

        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setNavOpen((open) => !open)}
          aria-label={navOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={navOpen}
          aria-controls="primary-navigation"
        >
          {navOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>
    </header>
  );
}

export default AppNav;
