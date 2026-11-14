import styles from "./ValueProp.module.css";

// Two-column media + text block. `reverse` puts the text first on desktop.
// `alt` gives the section the alternate surface background, `top` aligns the
// media to the top of a long text column instead of centering it.
function ValueProp({
  img,
  imgAlt = "",
  imgSrcSet,
  imgSizes,
  imgWidth,
  imgHeight,
  iframe,
  children,
  reverse,
  alt,
  top,
  mediaClassName,
  id,
}) {
  const media =
    iframe && !img ? (
      <div className={`${styles.media} ${styles.iframe}`}>{iframe}</div>
    ) : img ? (
      <img
        className={`${styles.media} ${styles.image} ${mediaClassName || ""}`}
        src={img}
        srcSet={imgSrcSet}
        sizes={imgSizes}
        width={imgWidth}
        height={imgHeight}
        alt={imgAlt}
        loading="lazy"
        decoding="async"
      />
    ) : null;

  return (
    <section id={id} className={`section ${alt ? "section-alt" : ""}`}>
      <div
        className={`container ${styles.container} ${reverse ? styles.reverse : ""} ${top ? styles.top : ""}`}
      >
        {media}
        <div className={styles.textColumn}>{children}</div>
      </div>
    </section>
  );
}

export default ValueProp;
