import styles from "./RatingDisplay.module.css";
import renderStars from "../TestimonialsCarousel/RenderStars";
import sureCriticLogo from "../../assets/responsive/surecritic-480.webp";

function RatingDisplay() {
  return (
    <div className={styles.container}>
      <span className={styles.rating}>5.0</span>
      <div className={styles.details}>
        <span className={styles.stars}>{renderStars(5)}</span>
        <p className={styles.subRating}>Based on 1,500+ customer reviews</p>
      </div>
      <a
        className={styles.badge}
        target="_blank"
        href="https://www.surecritic.com/reviews/burns-auto-repair-inc?nhd=1"
        rel="noopener noreferrer"
      >
        <img
          src={sureCriticLogo}
          alt="SureCritic verified reviews for Burns Auto Repair"
          decoding="async"
          width={200}
        />
      </a>
    </div>
  );
}

export default RatingDisplay;
