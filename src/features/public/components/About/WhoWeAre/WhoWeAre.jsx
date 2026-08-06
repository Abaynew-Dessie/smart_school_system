import React from 'react';
import { UserCheck, Users, Award, Target } from 'lucide-react';
import { AnimatedCounter } from '../../AnimatedCounter/AnimatedCounter';
import styles from './WhoWeAre.module.css';

export const WhoWeAre = ({ data, stats }) => {
  if (!data || !stats) return null;

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'UserCheck': return <UserCheck size={24} />;
      case 'Users': return <Users size={24} />;
      case 'Award': return <Award size={24} />;
      case 'Target': return <Target size={24} />;
      default: return <Award size={24} />;
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.whoWeAreHeader}>
        <h2>{data.title}</h2>
        <p>{data.description}</p>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.id} className={styles.statCard}>
            <div className={styles.iconBox}>
              {renderIcon(stat.iconName)}
            </div>
            <h3><AnimatedCounter value={stat.value} /></h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};