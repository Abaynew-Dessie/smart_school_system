import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { landingData } from '../../data/landingData';
import styles from './EventsAndNews.module.css';

export const EventsAndNews = () => {
  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Upcoming Events</h3>
          <Link to="/news" className={styles.viewAll}>View All Events →</Link>
        </div>
        <div className={styles.list}>
          {landingData.events.map((event) => (
            <div key={event.id} className={styles.eventItem}>
              <div className={styles.dateBox}>
                <div className={styles.month}>{event.month}</div>
                <div className={styles.day}>{event.day}</div>
              </div>
              <div>
                <div className={styles.newsTitle}>{event.title}</div>
                <div className={styles.meta}>
                  <span><Clock size={12} /> {event.time}</span>
                  <span><MapPin size={12} /> {event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Latest News</h3>
          <Link to="/news" className={styles.viewAll}>View All News →</Link>
        </div>
        <div className={styles.list}>
          {landingData.latestNews.map((news) => (
            <div key={news.id} className={styles.newsItem}>
              <img
                src={news.image}
                alt="News"
                className={styles.newsThumb}
              />
              <div>
                <h4 className={styles.newsTitle}>{news.title}</h4>
                <p className={styles.newsDate}>{news.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
