import React from 'react';
import { GraduationCap, Users, UserCheck, BookOpen, Trophy } from 'lucide-react';
import { landingData } from '../../data/landingData';
import { AnimatedCounter } from '../AnimatedCounter/AnimatedCounter';
import styles from './StatBanner.module.css';

const iconMap = {
  graduation: GraduationCap,
  users: Users,
  userCheck: UserCheck,
  bookOpen: BookOpen,
  trophy: Trophy,
};

export const StatBanner = () => {
  return (
    <div className={styles.banner}>
      {landingData.stats.map((stat) => {
        const Icon = iconMap[stat.icon];
        return (
          <div key={stat.id} className={styles.statItem}>
            <Icon size={32} className={styles.icon} />
            <div>
              <div className={styles.number}><AnimatedCounter value={stat.number} /></div>
              <div className={styles.label}>{stat.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
