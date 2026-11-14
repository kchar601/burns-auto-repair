import CtaLink from "./../CtaLink/CtaLink";
import { PhoneIcon } from "../Icons/Icons";
import styles from "./CtaBanner.module.css";

function CtaBanner({
  title,
  body,
  ctaText,
  link,
  secondaryText = "Contact & Hours",
  secondaryLink = "/contact",
}) {
  const isPhone = /^tel:/i.test(link);

  return (
    <section className="section">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.copy}>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
          <div className={styles.actions}>
            <CtaLink link={link} icon={isPhone ? <PhoneIcon /> : null}>
              {ctaText}
            </CtaLink>
            {secondaryLink ? (
              <CtaLink link={secondaryLink} variant="secondary">
                {secondaryText}
              </CtaLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
