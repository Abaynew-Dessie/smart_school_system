import React, { useState } from 'react';
import { BookOpen, Users, Palette, Trophy, Globe, ArrowRight, ArrowUp } from 'lucide-react';
import { landingData } from '../../data/landingData';
import styles from './FeatureGrid.module.css';

const iconMap = {
  bookOpen: BookOpen,
  users: Users,
  palette: Palette,
  trophy: Trophy,
  globe: Globe,
};

export const FeatureGrid = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.grid}>
      {landingData.features.map((item, idx) => {
        const Icon = iconMap[item.icon];
        const isExpanded = expandedId === item.id;
        return (
          <div key={idx} className={`${styles.card} ${isExpanded ? styles.expanded : ''}`}>
            <div>
              <div className={styles.iconWrapper}>
                <Icon size={20} />
              </div>
              <h4 className={styles.title}>{item.title}</h4>
              <p className={styles.text}>{item.text}</p>
              <div className={`${styles.details} ${isExpanded ? styles.detailsOpen : ''}`}>
                <p>{item.details}</p>
              </div>
            </div>
            <button
              className={styles.link}
              onClick={() => toggleExpand(item.id)}
              aria-expanded={isExpanded}
            >
              {isExpanded ? 'Show Less' : 'Learn More'} {isExpanded ? <ArrowUp size={12} /> : <ArrowRight size={12} />}
            </button>
          </div>
        );
      })}
    </div>
  );
};
