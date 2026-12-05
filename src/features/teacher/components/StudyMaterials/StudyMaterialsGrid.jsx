import { Download, FileText, Trash2 } from "lucide-react";
import styles from "./StudyMaterials.module.css";
import { typeColors, FileTypeIcon, formatSize } from "./StudyMaterialsData";

export const StudyMaterialsGrid = ({ filtered, onDownload, onDelete }) => {
  return (
    <>
      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <FileText size={32} />
          <p>No materials found.</p>
          <span>Try a different search or filter.</span>
        </div>
      ) : (
        <div className={styles.materialsGrid}>
          {filtered.map((item) => {
            const colors = typeColors[item.type] || typeColors.default;
            return (
              <div key={item.id} className={styles.card}>
                <div
                  className={styles.cardIcon}
                  style={{ backgroundColor: colors.bg, color: colors.color }}
                >
                  <FileTypeIcon type={item.type} size={22} />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardTopRow}>
                    <span className={styles.classBadge}>{item.class}</span>
                    <span
                      className={styles.typeBadge}
                      style={{ backgroundColor: colors.bg, color: colors.color }}
                    >
                      {item.type}
                    </span>
                  </div>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.metaText}>
                    {item.date} • {formatSize(item.size)}
                  </p>
                </div>
                <div className={styles.cardActions}>
                  <button
                    className={styles.actionBtn}
                    title="Download"
                    onClick={() => onDownload(item)}
                  >
                    <Download size={16} />
                    <span>Download</span>
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={() => onDelete(item.id)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default StudyMaterialsGrid;
