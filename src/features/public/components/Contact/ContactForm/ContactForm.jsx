import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { messagesStore } from '../../../../admin/data/messagesStore';
import styles from './ContactForm.module.css';

const initialFormState = (subject) => ({
  fullName: '',
  email: '',
  phone: '',
  subject: subject || 'General Inquiry',
  message: '',
});

export const ContactForm = ({ formData }) => {
  const [formState, setFormState] = useState(() =>
    initialFormState(formData?.subjectOptions?.[0])
  );

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    messagesStore.addMessage(formState);
    setFormState(initialFormState(formData?.subjectOptions?.[0]));
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className={styles.formContainer}>
      <h2>{formData?.title}</h2>
      <p className={styles.subtitle}>{formData?.subtitle}</p>

      {submitted && (
        <div className={styles.successBanner}>
          Thank you! Your message has been sent successfully. We will get back to you shortly.
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label>Full Name *</label>
          <input
            type="text"
            required
            placeholder="John Doe"
            value={formState.fullName}
            onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
          />
        </div>

        <div className={styles.rowGroup}>
          <div className={styles.inputGroup}>
            <label>Email Address *</label>
            <input
              type="email"
              required
              placeholder="john@example.com"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formState.phone}
              onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
            />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label>Subject *</label>
          <select
            value={formState.subject}
            onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
          >
            {formData?.subjectOptions?.map((opt, idx) => (
              <option key={idx} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className={styles.inputGroup}>
          <label>Message *</label>
          <textarea
            rows={5}
            required
            placeholder="Write your message or inquiry here..."
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
          />
        </div>

        <button type="submit" className={styles.submitBtn}>
          <Send size={16} /> Send Message
        </button>
      </form>
    </div>
  );
};