import Seo from "../../components/Seo/Seo";
import CtaLink from "../../components/CtaLink/CtaLink";
import { PhoneIcon } from "../../components/Icons/Icons";
import styles from "./NotFound.module.css";

function NotFound({
  status = 404,
  description = "The page you are looking for cannot be found.",
}) {
  return (
    <main className={styles.main}>
      <Seo
        title={`${status} | Burns' Auto Repair`}
        description={description}
        noindex
        includeWebSiteSchema={false}
      />
      <div className={`container ${styles.inner}`}>
        <p className={styles.status} aria-hidden="true">
          {status}
        </p>
        <span className="eyebrow">{`Error ${status}`}</span>
        <h1 className={styles.title}>
          {status === 404 ? "We Took a Wrong Turn" : "Something Went Wrong"}
        </h1>
        <p className="lead">{description}</p>
        <div className={styles.actions}>
          <CtaLink link="/">Back to Home</CtaLink>
          <CtaLink
            link="tel:+12159683791"
            variant="secondary"
            icon={<PhoneIcon />}
          >
            215-968-3791
          </CtaLink>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
