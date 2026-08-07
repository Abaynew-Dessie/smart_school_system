import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, CreditCard, Calendar, Bus, Headphones } from 'lucide-react';
import styles from './QuickLinksWidget.module.css';

export const QuickLinksWidget = ({ links }) => {
  const navigate = useNavigate();

  if (!links) return null;

  const renderLinkIcon = (icon) => {
    switch (icon) {
      case 'Book': return <BookOpen size={20} className={styles.blue} />;
      case 'Graduation': return <GraduationCap size={20} className={styles.green} />;
      case 'Card': return <CreditCard size={20} className={styles.orange} />;
      case 'Calendar': return <Calendar size={20} className={styles.purple} />;
      case 'Bus': return <Bus size={20} className={styles.blue} />;
      case 'Headphones': return <Headphones size={20} className={styles.pink} />;
      default: return <BookOpen size={20} />;
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Quick Links</h3>
      <div className={styles.grid}>
        {links.map((link) => (
          <button
            key={link.id}
            className={styles.linkCard}
            onClick={() => navigate(link.path)}
            title={link.label}
          >
            <div className={styles.iconWrapper}>{renderLinkIcon(link.icon)}</div>
            <span>{link.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
