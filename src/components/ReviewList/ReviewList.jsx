import testimonials from "../../data/testimonials.json";
import styles from "./ReviewList.module.css";
import renderStars from "./../TestimonialsCarousel/RenderStars";
import CtaLink from "./../CtaLink/CtaLink";
import { ExternalLinkIcon } from "../Icons/Icons";

function ReviewList() {
  return (
    <div className={styles.container}>
      <div className={styles.reviewsContent}>
        {sortedTestimonials.map((t, i) => (
          <figure
            key={t.link || `${t.name}-${t.date}-${i}`}
            className={styles.card}
          >
            <div className={styles.flexApart}>
              <span className={styles.stars}>{renderStars(t.rating)}</span>
              <a
                className={styles.reviewLink}
                href={t.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read ${t.name}'s review on SureCritic`}
              >
                <ExternalLinkIcon />
              </a>
            </div>
            <blockquote>
              <p className={styles.cardHeader}>{t.title}</p>
              <p className={styles.body}>{t.text}</p>
            </blockquote>
            <figcaption className={styles.meta}>
              <span className={styles.custName}>{t.name}</span>
              <span>{t.date}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.seeAll}>
        <CtaLink
          iconEnd
          icon={<ExternalLinkIcon />}
          link={"https://www.surecritic.com/reviews/burns-auto-repair-inc"}
          targetBlank
        >
          See All Reviews
        </CtaLink>
      </div>
    </div>
  );
}

const sortedTestimonials = [...testimonials].sort(
  (a, b) => new Date(b.date) - new Date(a.date),
);

export default ReviewList;
