import React from 'react';
import { Calendar as CalendarIcon, User, Clock, ArrowRight, Bookmark, Share2 } from 'lucide-react';
import styles from './FeaturedArticle.module.css';

export const FeaturedArticle = ({ article }) => {
  if (!article) return null;

  return (
    <div className={styles.featuredCard}>
      <div className={styles.featuredImageWrapper}>
        <span className={styles.badgeFeatured}>{article.category}</span>
        <img src={article.image} alt={article.title} />
      </div>
      <div className={styles.featuredContent}>
        <div className={styles.metaRow}>
          <span><CalendarIcon size={14} /> {article.date}</span>
          <span><User size={14} /> {article.author}</span>
          <span><Clock size={14} /> {article.readTime}</span>
        </div>
        <h2>{article.title}</h2>
        <p>{article.description}</p>

        <div className={styles.featuredActions}>
          <button className={styles.readMoreBtn}>
            Read More <ArrowRight size={16} />
          </button>
          <div className={styles.iconButtons}>
            <button aria-label="Bookmark"><Bookmark size={18} /></button>
            <button aria-label="Share"><Share2 size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};