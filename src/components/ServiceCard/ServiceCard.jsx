import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../Icons/Icons";
import styles from "./ServiceCard.module.css";

// `href` is a plain <a> (not a router Link) so it can point at the static,
// pre-rendered pages under /services/<slug>. `to` is a client-side route.
// When either is set the whole card becomes clickable via the title link.
function ServiceCard({ icon, cardTitle, href, to, linkText, children }) {
  const isLinked = Boolean(href || to);

  const title = href ? (
    <a className={styles.titleLink} href={href}>
      {cardTitle}
    </a>
  ) : to ? (
    <Link className={styles.titleLink} to={to}>
      {cardTitle}
    </Link>
  ) : (
    cardTitle
  );

  return (
    <div className={`${styles.cardContainer} ${isLinked ? styles.linked : ""}`}>
      <div className={styles.iconContainer}>{icon}</div>
      <h3>{title}</h3>
      <p>{children}</p>
      {isLinked && linkText ? (
        <span className={styles.moreLink} aria-hidden="true">
          {linkText} <ArrowRightIcon />
        </span>
      ) : null}
    </div>
  );
}

export default ServiceCard;
