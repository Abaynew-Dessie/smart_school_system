import { Upload, X } from "lucide-react";
import styles from "./StudyMaterials.module.css";
import {
  getFileType,
  typeColors,
  FileTypeIcon,
  formatSize,
} from "./StudyMaterialsData";

export const StudyMaterialsDropZone = ({
  file,
  dragOver,
  onFileSelect,
  onDrop,
  onDragOver,
  onDragLeave,
}) => {
  return (
    <div
      className={`${styles.dropZone} ${dragOver ? styles.dropZoneActive : ""} ${file ? styles.dropZoneFilled : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOver();
      }}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <input
        type="file"
        id="material-file"
        onChange={(e) => onFileSelect(e.target.files[0] || null)}
        className={styles.fileInput}
      />
      {file ? (
        <div className={styles.filePreview}>
          <div
            className={styles.filePreviewIcon}
            style={typeColors[getFileType(file.name)] || typeColors.default}
          >
            <FileTypeIcon type={getFileType(file.name)} size={20} />
          </div>
          <div className={styles.filePreviewInfo}>
            <span className={styles.filePreviewName}>{file.name}</span>
            <span className={styles.filePreviewMeta}>
              {formatSize(file.size)}
            </span>
          </div>
          <button
            type="button"
            className={styles.removeFileBtn}
            onClick={() => onFileSelect(null)}
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <label htmlFor="material-file" className={styles.dropZoneLabel}>
          <Upload size={22} className={styles.dropZoneIcon} />
          <span className={styles.dropZoneTitle}>
            Drag & drop your file here
          </span>
          <span className={styles.dropZoneHint}>
            or click to browse — PDF, DOC, PPT, XLS (max 25 MB)
          </span>
        </label>
      )}
    </div>
  );
};

export default StudyMaterialsDropZone;
