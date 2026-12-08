import { Link } from "react-router-dom";
import CtaLink from "../CtaLink/CtaLink";
import { PhoneIcon, StarIcon } from "../Icons/Icons";
import styles from "./HeroSection.module.css";
import heroImage from "../../assets/shopzoomed.webp";
import heroImage640 from "../../assets/responsive/shopzoomed-640.webp";
import heroImage800 from "../../assets/responsive/shopzoomed-800.webp";
import heroImage1000 from "../../assets/responsive/shopzoomed-1000.webp";
import noBreak from "./../../hooks/noBreak.module.css";
import aseImg from "./../../assets/responsive/ase-logo-224.webp";
import bumperImg from "./../../assets/responsive/bumper2bumper-412.webp";
import confidencePlus from "./../../assets/responsive/confidenceplus-400.webp";
import shell from "./../../assets/responsive/shell-logo-242.webp";

const TRUST_ITEMS = [
  {
    img: aseImg,
    alt: "ASE Certified logo",
    label: "ASE Certified Technicians",
  },
  {
    img: bumperImg,
    alt: "Bumper to Bumper certified parts logo",
    label: "Certified Parts",
  },
  {
    img: confidencePlus,
    alt: "Confidence Plus certified service logo",
    label: "Certified Service",
  },
  { img: shell, alt: "Shell gasoline logo", label: "Premium Gasoline" },
];

function HeroSection() {
  return (
    <>
      <section className={styles.hero}>
        <img
          className={styles.heroImg}
          src={heroImage}
          srcSet={`${heroImage640} 640w, ${heroImage800} 800w, ${heroImage1000} 1000w, ${heroImage} 1582w`}
          sizes="100vw"
          alt="Burns Auto Repair garage exterior in Newtown, PA"
          width="1582"
          height="1001"
          loading="eager"
          fetchPriority="high"
        />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            {/* The label is part of the H1 so the page's main heading names
                the business and town (branded search). It keeps its small
                eyebrow styling. */}
            <h1>
              <span className={`eyebrow ${styles.eyebrow}`}>
                Burns Auto Repair · Family owned · Newtown, PA
              </span>{" "}
              Newtown's Most Trusted{" "}
              <span className={noBreak.noBreak}>Auto Repair Since 1957</span>
            </h1>
            <p className={styles.heroText}>
              From our family to yours — we don't just fix cars; we keep our
              neighbors safe on the road. Experience the peace of mind that
              comes with a mechanic you can actually trust.
            </p>
            <div className={styles.actions}>
              <CtaLink link="tel:+12159683791" icon={<PhoneIcon />}>
                Schedule Service
              </CtaLink>
              <CtaLink link="/services" variant="secondary">
                View Services
              </CtaLink>
            </div>
            <Link className={styles.rating} to="/testimonials">
              <span className={styles.ratingStars} aria-hidden="true">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
              </span>
              <span>
                <strong>5.0</strong> from 1,500+ verified reviews
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className={styles.trust}
        aria-label="Certifications and partners"
      >
        <ul className={`container ${styles.trustList}`}>
          {TRUST_ITEMS.map(({ img, alt, label }) => (
            <li key={label} className={styles.trustItem}>
              <img src={img} alt={alt} loading="lazy" decoding="async" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default HeroSection;
