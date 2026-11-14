import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import styles from "./TestimonialsCarousel.module.css";
import testimonials from "../../data/testimonials.json";
import renderStars from "./RenderStars";
import CtaLink from "../CtaLink/CtaLink";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "../Icons/Icons";
import sureCriticLogo from "../../assets/responsive/surecritic-480.webp";

export default function TestimonialsCarousel() {
  const swiperRef = useRef(null);
  // Auto-rotation is off for visitors who ask for reduced motion, and anyone
  // can pause it with the button next to the arrows.
  const [playing, setPlaying] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const togglePlaying = () => {
    const autoplay = swiperRef.current?.autoplay;
    if (!autoplay) return;
    if (playing) autoplay.stop();
    else autoplay.start();
    setPlaying(!playing);
  };

  return (
    <section className="section section-alt">
      <div className="container">
        <header className={styles.header}>
          <div>
            <span className="eyebrow">Reviews</span>
            <h2 className={styles.title}>What Our Customers Say</h2>
            <p className="lead">
              Don't just take our word for it. Here's what our satisfied
              customers have to say.
            </p>
          </div>
          <div className={styles.headerAside}>
            <a
              className={styles.badge}
              target="_blank"
              href="https://www.surecritic.com/reviews/burns-auto-repair-inc?nhd=1"
              rel="noopener noreferrer"
            >
              <img
                src={sureCriticLogo}
                alt="SureCritic verified reviews for Burns Auto Repair"
                loading="lazy"
                decoding="async"
                width={200}
              />
            </a>
            <div className={styles.navButtons}>
              <button
                type="button"
                className={styles.navBtn}
                aria-label={
                  playing ? "Pause review rotation" : "Play review rotation"
                }
                onClick={togglePlaying}
              >
                {playing ? <PauseIcon /> : <PlayIcon />}
              </button>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="Previous reviews"
                onClick={() => swiperRef.current?.slidePrev()}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="Next reviews"
                onClick={() => swiperRef.current?.slideNext()}
              >
                <ChevronRightIcon />
              </button>
            </div>
          </div>
        </header>

        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={20}
          loop
          autoplay={{
            delay: 8000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            if (!playing) swiper.autoplay.stop();
          }}
          breakpoints={{
            700: { slidesPerView: 2 },
            1040: { slidesPerView: 3 },
          }}
          className={styles.swiperContainer}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide
              key={t.link || `${t.name}-${t.date}-${i}`}
              className={styles.slide}
            >
              <figure className={styles.card}>
                <div className={styles.stars}>{renderStars(t.rating)}</div>
                <blockquote>
                  <p className={styles.cardHeader}>{t.title}</p>
                  <p className={styles.cardText}>{t.text}</p>
                </blockquote>
                <figcaption className={styles.meta}>
                  <span className={styles.custName}>{t.name}</span>
                  <span>{t.date}</span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.footer}>
          <CtaLink link="/testimonials" variant="secondary">
            Read More Reviews
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
