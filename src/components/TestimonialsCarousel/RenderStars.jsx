import { StarIcon } from "../Icons/Icons";

// Sized by the parent's font-size.
export default function renderStars(count) {
  return (
    <span
      role="img"
      aria-label={`${count} out of 5 stars`}
      style={{ display: "inline-flex", gap: "3px" }}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          style={{
            display: "inline-flex",
            color: i < count ? "var(--star)" : "var(--surface-3)",
          }}
        >
          <StarIcon />
        </span>
      ))}
    </span>
  );
}
