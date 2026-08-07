import styles from "./DashboardOverview.module.css";

export const DashboardWelcome = ({ name }) => {
  return (
    <div className={styles.welcomeBanner}>
      <div className={styles.welcomeText}>
        <h2 className={styles.welcomeTitle}>
          Good morning, {name}!
        </h2>
        <p className={styles.welcomeSub}>
          Here is what is scheduled for your classes today.
        </p>
      </div>
    </div>
  );
};

export default DashboardWelcome;
