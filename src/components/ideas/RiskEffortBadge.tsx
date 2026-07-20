import type { RatingLevel } from "../../types/idea";
import styles from "./RiskEffortBadge.module.css";

interface RiskEffortBadgeProps {
  label?: string;
  value?: RatingLevel;
  onClick?: () => void;
}

type Variant = "success" | "warning" | "danger" | "neutral";

function variantFor(value?: RatingLevel): Variant {
  if (!value) return "neutral";
  if (value === "Very Low" || value === "Low") return "success";
  if (value === "Medium") return "warning";
  return "danger"; // High, Very High
}

export function RiskEffortBadge({ label, value, onClick }: RiskEffortBadgeProps) {
  const variant = variantFor(value);
  const className = onClick
    ? `${styles.pill} ${styles[variant]} ${styles.clickable}`
    : `${styles.pill} ${styles[variant]}`;
  const text = label ? `${label}: ${value ?? "TBD"}` : (value ?? "TBD");

  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick}>
        <span className={styles.dot} />
        {text}
      </button>
    );
  }

  return (
    <span className={className}>
      <span className={styles.dot} />
      {text}
    </span>
  );
}
