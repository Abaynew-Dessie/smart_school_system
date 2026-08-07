import styles from "./PageHeader.module.css";

export const PageHeader = ({ title, subtitle, actions }) => (
  <div className={styles.header}>
    <div className={styles.text}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
    {actions && <div className={styles.actions}>{actions}</div>}
  </div>
);

export default PageHeader;
