import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

// Central Mock Data
import { contactData } from '../../data/contactData';

// Modular Sub-Components
import { ContactInfo } from '../../components/Contact/ContactInfo/ContactInfo';
import { ContactForm } from '../../components/Contact/ContactForm/ContactForm';
import { FAQAccordion } from '../../components/Contact/FAQAccordion/FAQAccordion';

import styles from './ContactPage.module.css';

export const ContactPage = () => {
  return (
    <div className={styles.contactPage}>
      {/* Hero Banner Header */}
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/" className={styles.breadcrumbLink}>Home</Link> <ChevronRight size={14} /> <span>Contact Us</span>
          </nav>
          <h1 className={styles.pageTitle}>{contactData.hero.title}</h1>
          <p className={styles.pageSubtitle}>{contactData.hero.subtitle}</p>
        </div>
      </section>

      {/* Main Assembly */}
      <div className={styles.mainContainer}>
        <ContactInfo cards={contactData.infoCards} />
        <ContactForm formData={contactData.formSection} />
        <FAQAccordion faqs={contactData.faqs} />
      </div>
    </div>
  );
};