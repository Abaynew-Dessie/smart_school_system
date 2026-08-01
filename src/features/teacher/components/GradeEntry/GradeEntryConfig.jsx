import { SlidersHorizontal } from "lucide-react";
import styles from "./GradeEntry.module.css";
import { COMPONENTS } from "./GradeEntryData";

export const GradeEntryConfig = ({ marksMax, onMaxChange }) => {
  return (
    <div className={styles.configCard}>
      <div className={styles.configTitle}>
        <SlidersHorizontal size={15} />
        <span>Set Max Marks (flexible — decided by you)</span>
      </div>
      <div className={styles.configGrid}>
        {COMPONENTS.map((c) => (
          <div key={c.key} className={styles.configItem}>
            <label className={styles.configLabel}>{c.label}</label>
            <input
              type="number"
              min="1"
              value={marksMax[c.key]}
              onChange={(e) => onMaxChange(c.key, e.target.value)}
              className={styles.configInput}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GradeEntryConfig;
