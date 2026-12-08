import PageHeader from "./../../components/PageHeader/PageHeader";
import CtaLink from "./../../components/CtaLink/CtaLink";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./../../components/Icons/Icons";
import styles from "./Contact.module.css";
import SmartStatus from "./../../components/SmartStatus/SmartStatus";
import Seo from "../../components/Seo/Seo";
import { buildBreadcrumbSchema, toAbsoluteUrl } from "../../seo/seoConfig";

const CONTACT_TITLE = "Contact a Mechanic in Newtown, PA | Burns' Auto Repair";
const CONTACT_DESCRIPTION =
  "Contact Burns Auto Repair in Newtown, PA. Call 215-968-3791 to schedule service or a PA inspection, or visit us at 19 N Sycamore Street, Newtown, PA 18940.";
const MAP_URL = "https://maps.app.goo.gl/XPAXPgE9K1cnejQG6";

const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${toAbsoluteUrl("/contact")}#webpage`,
  url: toAbsoluteUrl("/contact"),
  name: "Contact Burns' Auto Repair",
  description: CONTACT_DESCRIPTION,
};

function Contact() {
  return (
    <main>
      <Seo
        title={CONTACT_TITLE}
        description={CONTACT_DESCRIPTION}
        canonicalPath="/contact"
        structuredData={[
          CONTACT_PAGE_SCHEMA,
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="Contact"
        title={"Get in Touch"}
        sub={
          "Have questions or ready to schedule service? We're here to help! Reach out to us by phone, email, or stop by our shop. We look forward to serving you."
        }
      />
      <section className="section">
        <div className={`container ${styles.grid}`}>
          <div>
            <h2 className={styles.header}>How to Reach Us</h2>
            <ul className={styles.methods}>
              <li>
                <span className={styles.methodIcon}>
                  <PhoneIcon />
                </span>
                <div>
                  <span className={styles.methodLabel}>Phone</span>
                  <a href="tel:+12159683791">(215) 968-3791</a>
                </div>
              </li>
              <li>
                <span className={styles.methodIcon}>
                  <MailIcon />
                </span>
                <div>
                  <span className={styles.methodLabel}>Email</span>
                  <a href="mailto:office+website@burnsautorepair.com">
                    office@burnsautorepair.com
                  </a>
                </div>
              </li>
              <li>
                <span className={styles.methodIcon}>
                  <MapPinIcon />
                </span>
                <div>
                  <span className={styles.methodLabel}>Address</span>
                  <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
                    19 N Sycamore Street
                    <br />
                    Newtown, PA 18940
                  </a>
                </div>
              </li>
            </ul>
            <p className={styles.contactNote}>
              Have questions? Stop by anytime — we're always happy to help.
            </p>

            <h3 className={styles.hoursHeader}>
              <ClockIcon /> Hours
            </h3>
            <SmartStatus card />
          </div>

          <div className={styles.mapColumn}>
            <div className={styles.mapMedia}>
              <iframe
                title="Map showing Burns' Auto Repair at 19 N Sycamore Street, Newtown, PA"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.94396150112154%2C40.22782159006885%2C-74.93156969547273%2C40.232990089763476&amp;layer=mapnik&amp;marker=40.23040588921926%2C-74.93776559829712"
                className={styles.mapFrame}
              />
            </div>
            <div className={styles.mapActions}>
              <CtaLink link={MAP_URL} targetBlank icon={<MapPinIcon />}>
                Get Directions
              </CtaLink>
              <CtaLink
                link="tel:+12159683791"
                variant="secondary"
                icon={<PhoneIcon />}
              >
                Call the Shop
              </CtaLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
