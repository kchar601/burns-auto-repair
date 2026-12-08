import { NavLink } from "react-router-dom";
import styles from "./AppFooter.module.css";
import SmartStatus from "../SmartStatus/SmartStatus";
import { FacebookIcon, InstagramIcon } from "../Icons/Icons";
import Logo from "../../assets/responsive/logo-400.webp";

function AppFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <NavLink className={styles.logoLink} to="/">
            <img
              src={Logo}
              className={styles.logo}
              alt="Burns Auto Repair logo"
              width="400"
              height="128"
              loading="lazy"
              decoding="async"
            />
          </NavLink>
          <p className={styles.tagline}>
            Family-owned auto repair in Newtown, PA since 1957.
          </p>
          <SmartStatus />
        </div>

        <nav aria-label="Quick links">
          <h2 className={styles.heading}>Quick Links</h2>
          <ul className={styles.links}>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/services">Services</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/testimonials">Testimonials</NavLink>
            </li>
            <li>
              <a href="/blog">Blog</a>
            </li>
            <li>
              <a href="/careers">Careers</a>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className={styles.heading}>Services</h2>
          <ul className={styles.links}>
            <li>
              <a href="/services/pa-state-inspection-newtown-pa">
                PA State Inspections & Emissions
              </a>
            </li>
            <li>
              <a href="/services/oil-change-newtown-pa">Oil Changes</a>
            </li>
            <li>
              <a href="/services/scheduled-maintenance-newtown-pa">
                Scheduled Maintenance
              </a>
            </li>
            <li>
              <a href="/services/brake-tire-repair-newtown-pa">Brakes & Tires</a>
            </li>
            <li>
              <a href="/services/steering-suspension-newtown-pa">
                Steering & Suspension
              </a>
            </li>
            <li>
              <a href="/services/ac-heating-repair-newtown-pa">AC & Heating</a>
            </li>
            <li>
              <a href="/services/check-engine-diagnostics-newtown-pa">
                Check Engine & Diagnostics
              </a>
            </li>
            <li>
              <a href="/services/electrical-repair-newtown-pa">
                Electrical Systems
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>Contact</h2>
          <ul className={styles.links}>
            <li>
              <a href="tel:+12159683791">(215) 968-3791</a>
            </li>
            <li>
              <a href="mailto:office+website@burnsautorepair.com">
                office@burnsautorepair.com
              </a>
            </li>
            <li>
              <a
                href="https://maps.app.goo.gl/XPAXPgE9K1cnejQG6"
                target="_blank"
                rel="noopener noreferrer"
              >
                19 N Sycamore Street
                <br />
                Newtown, PA 18940
              </a>
            </li>
          </ul>
          <div className={styles.socials}>
            <a
              className={styles.socialLink}
              href="https://www.facebook.com/BurnsAutoRepair19/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Burns' Auto Repair's Facebook Page"
            >
              <FacebookIcon />
            </a>
            <a
              className={styles.socialLink}
              href="https://www.instagram.com/burnsautorepair/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Burns' Auto Repair's Instagram Page"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.bottom}>
          <small>
            © {new Date().getFullYear()} Burns Auto Repair, Inc. All rights
            reserved.
          </small>
          <small>
            Website by{" "}
            <a href="https://www.charltonit.com" className={styles.credit}>
              Charlton IT
            </a>
          </small>
        </div>
      </div>
    </footer>
  );
}

export default AppFooter;
