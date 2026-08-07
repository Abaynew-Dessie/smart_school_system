import React, { useMemo, useState } from 'react';
import { BookOpen, Download, Search, Library, BookMarked, BookX } from 'lucide-react';

import { studentDashboardData } from '../../data/studentDashboardData';
import { buildMaterialFile } from '../../../teacher/components/StudyMaterials/StudyMaterialsUtils';
import { kb } from '../../../teacher/components/StudyMaterials/StudyMaterialsData';
import { formatDateUTC } from '../../../../utils/dateTime';

import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

import styles from './StudentLibraryPage.module.css';

const downloadBook = (book) => {
  const item = {
    title: book.title,
    class: book.category,
    date: formatDateUTC(),
    size: kb(1.2),
    type: 'PDF',
  };
  const { content, mime, ext } = buildMaterialFile(item);
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${book.title.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_')}.${ext}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const StudentLibraryPage = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [borrowed, setBorrowed] = useState(new Set());

  const categories = useMemo(() => {
    const cats = ['All Categories'];
    studentLibraryData.books.forEach((b) => {
      if (!cats.includes(b.category)) cats.push(b.category);
    });
    return cats;
  }, []);

  const filtered = useMemo(
    () =>
      studentLibraryData.books.filter(
        (b) =>
          (category === 'All Categories' || b.category === category) &&
          (b.title.toLowerCase().includes(search.toLowerCase()) ||
            b.author.toLowerCase().includes(search.toLowerCase())),
      ),
    [category, search],
  );

  const totalBorrowed = borrowed.size;

  const toggleBorrow = (id) => {
    setBorrowed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Library</h2>
            <p>Browse the school library catalogue, reserve books, and download digital copies.</p>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconBlue}`}><Library size={20} /></div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{studentLibraryData.books.length}</span>
                <span className={styles.statLabel}>Total Books</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconGreen}`}><BookMarked size={20} /></div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{studentLibraryData.books.reduce((s, b) => s + b.available, 0)}</span>
                <span className={styles.statLabel}>Available Copies</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconOrange}`}><BookX size={20} /></div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{totalBorrowed}</span>
                <span className={styles.statLabel}>Borrowed by You</span>
              </div>
            </div>
          </div>

          <div className={styles.toolbar}>
            <div className={styles.searchBox}>
              <Search size={16} className={styles.searchIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search books or authors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select className={styles.filterSelect} value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <BookOpen size={32} />
              <p>No books found.</p>
              <span>Try a different search or category.</span>
            </div>
          ) : (
            <div className={styles.bookGrid}>
              {filtered.map((book) => {
                const isBorrowed = borrowed.has(book.id);
                return (
                  <div key={book.id} className={styles.card}>
                    <div className={styles.cardTopRow}>
                      <span className={styles.categoryBadge}>{book.category}</span>
                      <span className={book.available > 0 ? styles.availBadge : styles.unavailBadge}>
                        {book.available > 0 ? `${book.available} Available` : 'Unavailable'}
                      </span>
                    </div>
                    <div className={styles.bookIcon}><BookOpen size={26} /></div>
                    <h3 className={styles.bookTitle}>{book.title}</h3>
                    <p className={styles.bookAuthor}>by {book.author}</p>
                    <p className={styles.metaText}>Rack {book.rack}</p>
                    <div className={styles.cardActions}>
                      <button
                        className={isBorrowed ? styles.borrowedBtn : styles.borrowBtn}
                        onClick={() => toggleBorrow(book.id)}
                      >
                        {isBorrowed ? 'Return' : 'Borrow'}
                      </button>
                      <button className={styles.downloadBtn} title="Download" onClick={() => downloadBook(book)}>
                        <Download size={14} /> Download
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className={styles.rulesBox}>
            <h4>Library Rules</h4>
            <ul>
              {studentLibraryData.libraryRules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentLibraryPage;
