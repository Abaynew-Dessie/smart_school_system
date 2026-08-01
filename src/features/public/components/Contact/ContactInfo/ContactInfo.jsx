import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './ContactInfo.module.css';

export const ContactInfo = ({ cards }) => {
  if (!cards) return null;

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'MapPin': return <MapPin size={22} />;
      case 'Phone': return <Phone size={22} />;
      case 'Mail': return <Mail size={22} />;
      case 'Clock': return <Clock size={22} />;
      default: return <MapPin size={22} />;
    }
  };

  return (
    <div className={styles.infoGrid}>
      {cards.map((card) => (
        <div key={card.id} className={styles.infoCard}>
          <div className={styles.iconBox}>{renderIcon(card.icon)}</div>
          <h3>{card.title}</h3>
          <p>{card.details}</p>
        </div>
      ))}
    </div>
  );
};