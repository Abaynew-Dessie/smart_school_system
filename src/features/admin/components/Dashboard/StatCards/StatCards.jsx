import React from 'react';
import { Users, UserCheck, ClipboardList, Activity, TrendingUp, AlertCircle } from 'lucide-react';
import styles from './StatCards.module.css';

export const StatCards = ({ stats }) => {
  const getIcon = (index) => {
    switch (index) {
      case 0: return <Users size={20} className={styles.blueIcon} />;
      case 1: return <UserCheck size={20} className={styles.greenIcon} />;
      case 2: return <ClipboardList size={20} className={styles.amberIcon} />;
      default: return <Activity size={20} className={styles.purpleIcon} />;
    }
  };

  return (
    <div className={styles.grid}>
      {stats.map((stat, idx) => (
        <div key={idx} className={styles.card}>
          <div className={styles.cardTop}>
            <span className={styles.iconWrapper}>{getIcon(idx)}</span>
            <span className={`${styles.badge} ${stat.trend === 'warning' ? styles.warningBadge : styles.successBadge}`}>
              {stat.trend === 'warning' ? <AlertCircle size={10} /> : <TrendingUp size={10} />}
              {stat.change}
            </span>
          </div>

          <div className={styles.cardBody}>
            <h3 className={styles.count}>{stat.count}</h3>
            <span className={styles.title}>{stat.title}</span>
            <p className={styles.subtitle}>{stat.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
};