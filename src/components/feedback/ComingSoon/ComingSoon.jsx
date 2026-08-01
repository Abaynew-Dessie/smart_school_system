import React, { useEffect, useState } from "react";
import { X, Bell, CheckCircle2, Circle, Wrench } from "lucide-react";
import styles from "./ComingSoon.module.css";

export const ComingSoon = ({
  isOpen,
  onClose,
  title,
  description,
  features = [],
  progress = 0,
  icon = <Wrench size={32} />,
  accent = "#2563eb",
}) => {
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    if (!isOpen) setNotified(false);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="comingSoonTitle"
      >
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div
          className={styles.iconWrap}
          style={{ backgroundColor: `${accent}15`, color: accent }}
        >
          {icon}
        </div>

        <span className={styles.eyebrow}>Under Construction</span>
        <h3 id="comingSoonTitle" className={styles.title}>
          {title}
        </h3>
        <p className={styles.message}>{description}</p>

        <div className={styles.progressRow}>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${progress}%`, backgroundColor: accent }}
            />
          </div>
          <span className={styles.progressLabel}>{progress}% ready</span>
        </div>

        <div className={styles.roadmap}>
          {features.map((feature) => (
            <div key={feature.label} className={styles.roadmapItem}>
              {feature.status === "In progress" ? (
                <CheckCircle2 size={16} style={{ color: accent }} />
              ) : (
                <Circle size={16} className={styles.plannedIcon} />
              )}
              <span className={styles.roadmapLabel}>{feature.label}</span>
              <span
                className={
                  feature.status === "In progress"
                    ? styles.tagProgress
                    : styles.tagPlanned
                }
              >
                {feature.status}
              </span>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <button className={styles.secondaryBtn} onClick={onClose}>
            Close
          </button>
          <button
            className={styles.primaryBtn}
            style={{ backgroundColor: accent }}
            onClick={() => setNotified(true)}
            disabled={notified}
          >
            {notified ? (
              <>
                <CheckCircle2 size={16} /> You're on the list
              </>
            ) : (
              <>
                <Bell size={16} /> Notify Me
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
