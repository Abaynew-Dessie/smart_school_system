import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import styles from './FAQAccordion.module.css';

export const FAQAccordion = ({ faqs }) => {
  const [openId, setOpenId] = useState(faqs?.[0]?.id || null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={styles.faqSection}>
      <h2>Frequently Asked Questions</h2>
      <div className={styles.accordionList}>
        {faqs?.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className={`${styles.faqItem} ${isOpen ? styles.active : ''}`}>
              <button className={styles.questionBtn} onClick={() => toggleFAQ(faq.id)}>
                <span>{faq.question}</span>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {isOpen && (
                <div className={styles.answerBox}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};