import React from 'react';
import { Phone, Mail, MapPin, User, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './TopBar.module.css';

export const TopBar = () => {
  return (
    <div className={styles.topBar}>
      <div className={styles.container}>
        <div className={styles.infoGroup}>
          <span className={styles.item}>
            <Phone size={14} /> +1 (555) 123-4567
          </span>
          <span className={styles.item}>
            <Mail size={14} /> info@smarthigh.edu
          </span>
          <span className={styles.item}>
            <MapPin size={14} /> 123 School St., City, Country
          </span>
        </div>
        <div className={styles.portalGroup}>
          <Link to="/login" className={styles.portalLink}>
            <User size={14} /> Parent Portal
          </Link>
          <Link to="/login" className={styles.portalLink}>
            <User size={14} /> Student Portal
          </Link>
          <Link to="/login" className={styles.portalLink}>
            <LogIn size={14} /> Staff Portal
          </Link>
        </div>
      </div>
    </div>
  );
};