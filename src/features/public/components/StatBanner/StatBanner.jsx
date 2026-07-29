import React from 'react';
import { GraduationCap, Users, UserCheck, BookOpen, Trophy } from 'lucide-react';
import styles from './StatBanner.module.css';

const stats = [
  { icon: GraduationCap, number: '25+', label: 'Years of Excellence' },
  { icon: Users, number: '1,250+', label: 'Students' },
  { icon: UserCheck, number: '120+', label: 'Experienced Teachers' },
  { icon: BookOpen, number: '20+', label: 'Academic Programs' },
  { icon: Trophy, number: '98%', label: 'University Acceptance' },
];

export const StatBanner = () => {
  return (
    <div className={styles.banner}>
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div key={idx} className={styles.statItem}>
            <Icon size={32} className={styles.icon} />
            <div>
              <div className={styles.number}>{stat.number}</div>
              <div className={styles.label}>{stat.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};