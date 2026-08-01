import React from 'react';
import { Eye, MessageSquare } from 'lucide-react';
import styles from './NewsGrid.module.css';

export const NewsGrid = ({ newsList = [] }) => {
  return (
    <div className={styles.newsGrid}>
      {newsList.map((news) => (
        <article key={news.id} className={styles.newsCard}>
          <div className={styles.cardImageWrapper}>
            <span className={`${styles.badge} ${styles[news.category.toLowerCase()]}`}>
              {news.category}
            </span>
            <img src={news.image} alt={news.title} />
          </div>
          <div className={styles.cardBody}>
            <span className={styles.cardDate}>{news.date}</span>
            <h4>{news.title}</h4>
            <p>{news.description}</p>
            
            <div className={styles.cardFooter}>
              <div className={styles.authorInfo}>
                <img src={news.authorAvatar} alt={news.author} />
                <span>{news.author}</span>
              </div>
              <div className={styles.cardStats}>
                <span><Eye size={14} /> {news.views}</span>
                <span><MessageSquare size={14} /> {news.comments}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};