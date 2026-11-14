import styles from "./CtaLink.module.css";
import { NavLink } from "react-router-dom";

const EXTERNAL_LINK = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

// variant: "primary" (default) | "secondary" (outline) | "light" (altColor)
function CtaLink({
  link,
  icon,
  altColor,
  variant,
  iconEnd,
  targetBlank,
  children,
}) {
  const resolvedVariant = variant || (altColor ? "light" : "primary");
  const classNames = [
    styles.cta,
    resolvedVariant === "secondary" ? styles.secondary : "",
    resolvedVariant === "light" ? styles.altColor : "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && !iconEnd ? icon : null}
      <span>{children}</span>
      {icon && iconEnd ? icon : null}
    </>
  );

  // tel:, mailto: and absolute URLs are plain anchors, not router links.
  if (targetBlank || EXTERNAL_LINK.test(link)) {
    return (
      <a
        className={classNames}
        href={link}
        {...(targetBlank
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <NavLink className={classNames} to={link}>
      {content}
    </NavLink>
  );
}

export default CtaLink;
