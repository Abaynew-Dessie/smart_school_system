import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

// Central Mock Data
import { contactData } from '../../data/contactData';

// Modular Sub-Components
import { ContactInfo } from '../../components/Contact/ContactInfo/ContactInfo';
import { ContactForm } from '../../components/Contact/ContactForm/ContactForm';
import { FAQAccordion } from '../../components/Contact/FAQAccordion/FAQAccordion';
import { SocialIcons } from '../../components/SocialIcons/SocialIcons';

import styles from './ContactPage.module.css';

export const ContactPage = () => {
  return (
    <div className={styles.contactPage}>
      {/* Hero Banner Header */}
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/landing" className={styles.backLink}>
              <ArrowLeft size={14} /> Back to Home
            </Link>
          </nav>
          <h1 className={styles.pageTitle}>{contactData.hero.title}</h1>
          <p className={styles.pageSubtitle}>{contactData.hero.subtitle}</p>
        </div>
      </section>

      {/* Main Assembly */}
      <div className={styles.mainContainer}>
        <ContactInfo cards={contactData.infoCards} />
        <section className={styles.socialSection}>
          <div className={styles.socialContent}>
            <h2>Follow Us</h2>
            <p>Stay connected with Smart High School on social media for the latest news, events, and student achievements.</p>
          </div>
          <SocialIcons variant="onLight" />
        </section>
        <ContactForm formData={contactData.formSection} />
        <FAQAccordion faqs={contactData.faqs} />
      </div>
    </div>
  );
};