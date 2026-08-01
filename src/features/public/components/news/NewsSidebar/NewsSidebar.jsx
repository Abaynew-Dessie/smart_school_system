import React from 'react';
import { Bookmark, ArrowRight, ChevronRight, Download } from 'lucide-react';
import styles from './NewsSidebar.module.css';

export const NewsSidebar = ({ sidebarData }) => {
  if (!sidebarData) return null;

  return (
    <aside className={styles.rightColumn}>
      {/* Mini Upcoming Events */}
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <h4>Upcoming Events</h4>
          <a href="#all" className={styles.viewAll}>View All <ArrowRight size={14} /></a>
        </div>
        <ul className={styles.miniEventList}>
          {sidebarData.quickEvents?.map((item) => (
            <li key={item.id} className={styles.miniEventItem}>
              <div className={styles.miniDateBox}>
                <span className={styles.mMonth}>{item.month}</span>
                <span className={styles.mDay}>{item.day}</span>
              </div>
              <div className={styles.miniEventText}>
                <h5>{item.title}</h5>
                <span className={styles.miniEventDate}>{item.date}</span>
              </div>
              <button className={styles.bookmarkIcon} aria-label="Bookmark event">
                <Bookmark size={16} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Recent Announcements */}
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <h4>Recent Announcements</h4>
          <a href="#all" className={styles.viewAll}>View All <ArrowRight size={14} /></a>
        </div>
        <ul className={styles.recentAnnList}>
          {sidebarData.recentAnnouncements?.map((item) => (
            <li key={item.id} className={styles.recentAnnItem}>
              <span className={styles.dot} style={{ backgroundColor: item.color }} />
              <div>
                <h5>{item.title}</h5>
                <span className={styles.annDate}>{item.date}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive School Calendar */}
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <h4>School Calendar</h4>
        </div>
        <div className={styles.calendarMock}>
          <div className={styles.calMonthHeader}>
            <span>&lt;</span> <strong>May 2024</strong> <span>&gt;</span>
          </div>
          <div className={styles.calDaysHeader}>
            <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
          </div>
          <div className={styles.calGrid}>
            <span></span><span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span>
            <span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span className={styles.activeDay}>10</span><span>11</span>
            <span>12</span><span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span>
            <span>19</span><span>20</span><span className={styles.eventDay}>21</span><span>22</span><span>23</span><span className={styles.activeDay}>24</span><span>25</span>
            <span>26</span><span>27</span><span>28</span><span>29</span><span>30</span><span>31</span>
          </div>
        </div>
      </div>

      {/* Important Links */}
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <h4>Important Links</h4>
        </div>
        <ul className={styles.linksList}>
          {sidebarData.importantLinks?.map((link, idx) => (
            <li key={idx}>
              <a href={link.path}>
                <span>{link.label}</span>
                <ChevronRight size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Downloads */}
      <div className={styles.widget}>
        <div className={styles.widgetHeader}>
          <h4>Quick Downloads</h4>
          <a href="#all" className={styles.viewAll}>View All <ArrowRight size={14} /></a>
        </div>
        <ul className={styles.downloadsList}>
          {sidebarData.downloads?.map((dl, idx) => (
            <li key={idx} className={styles.downloadItem}>
              <div>
                <h5>{dl.name}</h5>
                <span>{dl.size}</span>
              </div>
              <button className={styles.downloadBtn} aria-label="Download PDF">
                <Download size={16} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Newsletter */}
      <div className={styles.sidebarNewsletter}>
        <h4>Subscribe to Newsletter</h4>
        <p>Get the latest news and updates in your inbox.</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email address" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </aside>
  );
};