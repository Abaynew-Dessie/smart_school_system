import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import styles from './EventsAndNews.module.css';

export const EventsAndNews = () => {
  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Upcoming Events</h3>
          <a href="#events" className={styles.viewAll}>View All Events →</a>
        </div>
        <div className={styles.list}>
          <div className={styles.eventItem}>
            <div className={styles.dateBox}>
              <div className={styles.month}>MAY</div>
              <div className={styles.day}>24</div>
            </div>
            <div>
              <div className={styles.newsTitle}>Annual Science Exhibition</div>
              <div className={styles.meta}>
                <span><Clock size={12} /> 9:00 AM - 2:00 PM</span>
                <span><MapPin size={12} /> School Auditorium</span>
              </div>
            </div>
          </div>

          <div className={styles.eventItem}>
            <div className={styles.dateBox}>
              <div className={styles.month}>MAY</div>
              <div className={styles.day}>28</div>
            </div>
            <div>
              <div className={styles.newsTitle}>Parent-Teacher Meeting</div>
              <div className={styles.meta}>
                <span><Clock size={12} /> 10:00 AM - 1:00 PM</span>
                <span><MapPin size={12} /> Main Campus</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Latest News</h3>
          <a href="#news" className={styles.viewAll}>View All News →</a>
        </div>
        <div className={styles.list}>
          <div className={styles.newsItem}>
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=120"
              alt="News"
              className={styles.newsThumb}
            />
            <div>
              <h4 className={styles.newsTitle}>Debate Championship Winners</h4>
              <p className={styles.newsDate}>May 16, 2024</p>
            </div>
          </div>

          <div className={styles.newsItem}>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=120"
              alt="News"
              className={styles.newsThumb}
            />
            <div>
              <h4 className={styles.newsTitle}>New Computer Lab Inaugurated</h4>
              <p className={styles.newsDate}>May 15, 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};