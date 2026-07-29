import React from 'react';
import { GraduationCap, Phone, Mail, MapPin, Clock } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div>
          <div className={styles.brand}>
            <div className={styles.logoIcon}>
              <GraduationCap size={20} />
            </div>
            <div>
              <h4 className={styles.brandTitle}>Smart High School</h4>
              <span className={styles.brandSub}>Excellence in Education</span>
            </div>
          </div>
          <p className={styles.brandDescription}>
            We are dedicated to providing a safe and challenging environment where students learn and succeed.
          </p>
        </div>

        <div>
          <h5 className={styles.colTitle}>Quick Links</h5>
          <ul className={styles.linkList}>
            <li><a href="#about">About Us</a></li>
            <li><a href="#academics">Academics</a></li>
            <li><a href="#admissions">Admissions</a></li>
            <li><a href="#student-life">Student Life</a></li>
          </ul>
        </div>

        <div>
          <h5 className={styles.colTitle}>Academics</h5>
          <ul className={styles.linkList}>
            <li><a href="#curriculum">Curriculum</a></li>
            <li><a href="#departments">Departments</a></li>
            <li><a href="#library">Library</a></li>
            <li><a href="#calendar">Academic Calendar</a></li>
          </ul>
        </div>

        <div>
          <h5 className={styles.colTitle}>Contact Us</h5>
          <ul className={styles.linkList}>
            <li><MapPin size={14} /> 123 School St, City</li>
            <li><Phone size={14} /> +1 (555) 123-4567</li>
            <li><Mail size={14} /> info@smarthigh.edu</li>
            <li><Clock size={14} /> Mon - Fri: 7:30 AM - 4:00 PM</li>
          </ul>
        </div>

        <div>
          <h5 className={styles.colTitle}>Newsletter</h5>
          <p className={styles.newsletterText}>
            Subscribe for the latest news and updates.
          </p>
          <input type="email" placeholder="Enter your email" className={styles.newsletterInput} />
          <button className={styles.subscribeBtn}>Subscribe</button>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div>© 2026 Smart High School. All rights reserved.</div>
        <div className={styles.legalLinks}>
          <a href="#privacy">Privacy Policy</a>
          <span>|</span>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};