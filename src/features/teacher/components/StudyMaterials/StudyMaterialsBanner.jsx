import { Upload } from "lucide-react";
import styles from "./StudyMaterials.module.css";
import { CheckMark } from "./StudyMaterialsData";

export const StudyMaterialsBanner = ({ message, onUploadClick }) => {
  return (
    <>
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <h2 className={styles.title}>Study Materials & Resources</h2>
          <p className={styles.subtitle}>
            Upload and manage documents, lecture notes, and worksheets so your
            students can download them anytime.
          </p>
        </div>
        <button className={styles.uploadBtn} onClick={onUploadClick}>
          <Upload size={16} /> Upload New Material
        </button>
      </div>

      {message && (
        <div className={styles.alertSuccess}>
          <CheckMark /> {message.text}
        </div>
      )}
    </>
  );
};

export default StudyMaterialsBanner;
