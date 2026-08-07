import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Code2, ArrowRight } from 'lucide-react';
import { SocialIcons } from '../SocialIcons/SocialIcons';
import { SchoolLogo } from '../../../../components/common/SchoolLogo/SchoolLogo';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div>
          <div className={styles.brand}>
            <div className={styles.logoIcon}>
              <SchoolLogo size={24} />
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
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/academics">Academics</Link></li>
            <li className={styles.devLinkItem}>
              <Link to="/developers" className={styles.devLink}>
                <span className={styles.devLinkIcon}>
                  <Code2 size={15} />
                </span>
                Meet the Developers
                <ArrowRight size={14} className={styles.devLinkArrow} />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className={styles.colTitle}>Academics</h5>
          <ul className={styles.linkList}>
            <li><Link to="/academics">Curriculum</Link></li>
            <li><Link to="/academics/facilities/smart-classrooms">Smart Classrooms</Link></li>
            <li><Link to="/academics/facilities/science-labs">Science Labs</Link></li>
            <li><Link to="/academics/facilities/library">Library</Link></li>
            <li><Link to="/academics/facilities/computer-labs">Computer Labs</Link></li>
            <li><Link to="/academics/facilities/sports-arts">Sports & Arts</Link></li>
          </ul>
        </div>

        <div id="contact">
          <h5 className={styles.colTitle}>Contact Us</h5>
          <ul className={styles.linkList}>
            <li><MapPin size={14} /> 123 School St, City</li>
            <li><Phone size={14} /> +1 (555) 123-4567</li>
            <li><Mail size={14} /> info@smarthigh.edu</li>
            <li><Clock size={14} /> Mon - Fri: 7:30 AM - 4:00 PM</li>
          </ul>
          <h6 className={styles.socialTitle}>Follow Us</h6>
          <SocialIcons variant="onDark" />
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