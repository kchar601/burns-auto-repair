import styles from "./PageHeaders.module.css";

function PageHeader({ eyebrow, title, sub }) {
  return (
    <div className={styles.container}>
      <div className={`container ${styles.inner}`}>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1 className={styles.header}>{title}</h1>
        {sub ? <p className={`lead ${styles.subText}`}>{sub}</p> : null}
      </div>
    </div>
  );
}

export default PageHeader;
