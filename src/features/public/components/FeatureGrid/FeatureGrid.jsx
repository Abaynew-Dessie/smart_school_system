import React from 'react';
import { BookOpen, Users, Palette, Trophy, Globe, ArrowRight } from 'lucide-react';
import styles from './FeatureGrid.module.css';

const features = [
  {
    icon: BookOpen,
    title: 'Academic Excellence',
    text: 'Rigorous curriculum designed to challenge and inspire students.',
  },
  {
    icon: Users,
    title: 'Expert Faculty',
    text: 'Dedicated teachers committed to providing student success.',
  },
  {
    icon: Palette,
    title: 'Holistic Development',
    text: 'Focusing on mind, character, creativity, and leadership.',
  },
  {
    icon: Trophy,
    title: 'Modern Facilities',
    text: 'State-of-the-art campus designed for practical learning.',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    text: 'Preparing future global citizens with cultural empathy.',
  },
];

export const FeatureGrid = () => {
  return (
    <div className={styles.grid}>
      {features.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div key={idx} className={styles.card}>
            <div>
              <div className={styles.iconWrapper}>
                <Icon size={20} />
              </div>
              <h4 className={styles.title}>{item.title}</h4>
              <p className={styles.text}>{item.text}</p>
            </div>
            <a href="#learn-more" className={styles.link}>
              Learn More <ArrowRight size={12} />
            </a>
          </div>
        );
      })}
    </div>
  );
};