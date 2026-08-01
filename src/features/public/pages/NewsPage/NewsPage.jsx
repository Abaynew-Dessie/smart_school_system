import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, RotateCcw, ChevronRight, Bell } from 'lucide-react';

// Central Mock Data
import { newsData } from '../../data/newsData';

// Modular Sub-Components
import { FeaturedArticle } from '../../components/news/FeaturedArticle/FeaturedArticle';
import { NewsGrid } from '../../components/news/NewsGrid/NewsGrid';
import { ImportantAnnouncements } from '../../components/news/ImportantAnnouncements/ImportantAnnouncements';
import { UpcomingEventsGrid } from '../../components/news/UpcomingEventsGrid/UpcomingEventsGrid';
import { NewsSidebar } from '../../components/news/NewsSidebar/NewsSidebar';

import styles from './NewsPage.module.css';

export const NewsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedGrade, setSelectedGrade] = useState('All Grades');
  const [selectedEventType, setSelectedEventType] = useState('All Types');
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [selectedSort, setSelectedSort] = useState('Newest First');

  const parseViews = (views) => {
    const num = parseFloat(views);
    return views.includes('K') ? num * 1000 : num;
  };

  const filteredNews = useMemo(() => {
    let list = newsData.latestNews.filter((news) => {
      const haystack = `${news.title} ${news.description} ${news.author} ${news.category}`.toLowerCase();
      const matchesSearch = searchTerm.trim() === '' || haystack.includes(searchTerm.trim().toLowerCase());
      const matchesCategory = selectedCategory === 'All Categories' || news.category === selectedCategory.toUpperCase();
      const matchesGrade = selectedGrade === 'All Grades' || news.grade === selectedGrade;
      const matchesYear = selectedYear === 'All Years' || news.year === selectedYear;
      return matchesSearch && matchesCategory && matchesGrade && matchesYear;
    });

    if (selectedSort === 'Newest First') {
      list = [...list].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } else if (selectedSort === 'Oldest First') {
      list = [...list].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    } else if (selectedSort === 'Most Popular') {
      list = [...list].sort((a, b) => parseViews(b.views) - parseViews(a.views));
    }

    return list;
  }, [searchTerm, selectedCategory, selectedGrade, selectedYear, selectedSort]);

  const filteredAnnouncements = useMemo(() => {
    return newsData.importantAnnouncements.filter((ann) => {
      const haystack = `${ann.title} ${ann.category}`.toLowerCase();
      return searchTerm.trim() === '' || haystack.includes(searchTerm.trim().toLowerCase());
    });
  }, [searchTerm]);

  const filteredEvents = useMemo(() => {
    return newsData.upcomingEvents.filter((event) => {
      const haystack = `${event.title} ${event.location} ${event.organizer}`.toLowerCase();
      const matchesSearch = searchTerm.trim() === '' || haystack.includes(searchTerm.trim().toLowerCase());
      const matchesType = selectedEventType === 'All Types' || event.eventType === selectedEventType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, selectedEventType]);

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    selectedCategory !== 'All Categories' ||
    selectedGrade !== 'All Grades' ||
    selectedEventType !== 'All Types' ||
    selectedYear !== 'All Years' ||
    selectedSort !== 'Newest First';

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All Categories');
    setSelectedGrade('All Grades');
    setSelectedEventType('All Types');
    setSelectedYear('All Years');
    setSelectedSort('Newest First');
  };

  return (
    <div className={styles.newsPage}>
      {/* Hero Banner Header */}
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link> <ChevronRight size={14} /> <span>News & Announcements</span>
          </nav>
          <h1 className={styles.pageTitle}>News & Announcements</h1>
          <p className={styles.pageSubtitle}>
            Stay informed with the latest school news, events, academic updates, competitions, and important announcements.
          </p>
        </div>
      </section>

      {/* Main Content Layout Container */}
      <div className={styles.mainContainer}>
        {/* Filter Bar */}
        <div className={styles.filterBar}>
          <div className={styles.searchBox}>
            <Search size={18} className={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search news, events, announcements..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className={styles.filtersGroup}>
            <div className={styles.selectWrapper}>
              <label>Category</label>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option>All Categories</option>
                <option>Academic</option>
                <option>Sports</option>
                <option>Events</option>
              </select>
            </div>

            <div className={styles.selectWrapper}>
              <label>Grade</label>
              <select value={selectedGrade} onChange={(e) => setSelectedGrade(e.target.value)}>
                <option>All Grades</option>
                <option>Grade 9</option>
                <option>Grade 10</option>
                <option>Grade 11</option>
                <option>Grade 12</option>
              </select>
            </div>

            <div className={styles.selectWrapper}>
              <label>Event Type</label>
              <select value={selectedEventType} onChange={(e) => setSelectedEventType(e.target.value)}>
                <option>All Types</option>
                <option>Competition</option>
                <option>Ceremony</option>
                <option>Workshop</option>
              </select>
            </div>

            <div className={styles.selectWrapper}>
              <label>Academic Year</label>
              <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                <option>All Years</option>
                <option>2024 - 2025</option>
                <option>2023 - 2024</option>
              </select>
            </div>

            <div className={styles.selectWrapper}>
              <label>Sort By</label>
              <select value={selectedSort} onChange={(e) => setSelectedSort(e.target.value)}>
                <option>Newest First</option>
                <option>Oldest First</option>
                <option>Most Popular</option>
              </select>
            </div>

            <button className={styles.filterBtn} onClick={resetFilters} disabled={!hasActiveFilters}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className={styles.pageGrid}>
          {/* Main Left Area */}
          <div className={styles.leftColumn}>
            {/* Featured Article */}
            <FeaturedArticle article={newsData.featured} />

            {/* Latest News */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Latest News</h3>
              <NewsGrid newsList={filteredNews} />
              {filteredNews.length === 0 && (
                <div className={styles.emptyState}>No news match your current filters.</div>
              )}
            </section>

            {/* Important Announcements */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Important Announcements</h3>
              <ImportantAnnouncements announcements={filteredAnnouncements} />
              {filteredAnnouncements.length === 0 && (
                <div className={styles.emptyState}>No announcements match your search.</div>
              )}
            </section>

            {/* Upcoming Events */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Upcoming Events</h3>
              <UpcomingEventsGrid events={filteredEvents} />
              {filteredEvents.length === 0 && (
                <div className={styles.emptyState}>No events match your search.</div>
              )}
            </section>

            {/* At a Glance Metrics */}
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>At a Glance</h3>
              <div className={styles.statsBar}>
                {newsData.stats.map((st, idx) => (
                  <div key={idx} className={styles.statBox}>
                    <span className={styles.statValue}>{st.value}</span>
                    <span className={styles.statLabel}>{st.label}</span>
                    <span className={styles.statSub}>{st.subtitle}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Newsletter Subscription Banner */}
            <div className={styles.newsletterBanner}>
              <div className={styles.nlContent}>
                <Bell size={28} className={styles.nlIcon} />
                <div>
                  <h3>Never Miss an Important School Update</h3>
                  <p>Subscribe to our newsletter and stay informed about all important news and events.</p>
                </div>
              </div>
              <form className={styles.nlForm} onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email address" required />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>

          {/* Right Sidebar */}
          <NewsSidebar sidebarData={newsData.sidebar} />
        </div>
      </div>
    </div>
  );
};