import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogIn, Menu, X } from 'lucide-react';
import { SchoolLogo } from '../../../../components/common/SchoolLogo/SchoolLogo';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/landing" className={styles.brand} onClick={closeMenu}>
          <div className={styles.logoIcon}>
            <SchoolLogo size={26} />
          </div>
          <div>
            <h1 className={styles.brandTitle}>Smart High School</h1>
            <span className={styles.brandSubtitle}>Excellence in Education</span>
          </div>
        </Link>

        <ul className={styles.navLinks}>
          <li><Link to="/landing" className={styles.navLink}>Home</Link></li>
          <li><Link to="/about" className={styles.navLink}>About Us</Link></li>
          <li><Link to="/academics" className={styles.navLink}>Academics</Link></li>
          {/*<li><Link to="/admissions" className={styles.navLink}>Admissions <ChevronDown size={14} /></Link></li>*/}
          {/*<li><Link to="/student-life" className={styles.navLink}>Student Life <ChevronDown size={14} /></Link></li>*/}
          <li><Link to="/news" className={styles.navLink}>News & Events</Link></li>
          <li><Link to="/contact" className={styles.navLink}>Contact</Link></li>
        </ul>

        <div className={styles.actions}>
          <Link to="/login" className={styles.loginBtn}>
            <LogIn size={15} /> Login
          </Link>
          <Link to="/register" className={styles.applyBtn}>
            Apply Now
          </Link>
        </div>

        <button
          type="button"
          className={styles.menuToggle}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile collapsible menu */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileNavLinks}>
          <li><Link to="/landing" className={styles.mobileNavLink} onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about" className={styles.mobileNavLink} onClick={closeMenu}>About Us</Link></li>
          <li><Link to="/academics" className={styles.mobileNavLink} onClick={closeMenu}>Academics</Link></li>
          <li><Link to="/news" className={styles.mobileNavLink} onClick={closeMenu}>News & Events</Link></li>
          <li><Link to="/contact" className={styles.mobileNavLink} onClick={closeMenu}>Contact</Link></li>
        </ul>
        <div className={styles.mobileActions}>
          <Link to="/login" className={styles.mobileLoginBtn} onClick={closeMenu}>
            <LogIn size={15} /> Login
          </Link>
          <Link to="/register" className={styles.mobileApplyBtn} onClick={closeMenu}>
            Apply Now
          </Link>
        </div>
      </div>
    </nav>
  );
};