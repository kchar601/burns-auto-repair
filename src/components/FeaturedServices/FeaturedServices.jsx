import styles from "./FeaturedServices.module.css";

function FeaturedServices({ eyebrow, title, intro, CTALink, alt, children }) {
  return (
    <section className={`section ${alt ? "section-alt" : ""}`}>
      <div className="container">
        {title ? (
          <header className={styles.header}>
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <h2>{title}</h2>
            {intro ? <p className="lead">{intro}</p> : null}
          </header>
        ) : null}
        <div className={styles.serviceContainer}>{children}</div>
        {CTALink ? <div className={styles.linkContainer}>{CTALink}</div> : null}
      </div>
    </section>
  );
}

export default FeaturedServices;
