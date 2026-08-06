import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, LogIn } from 'lucide-react';
import styles from './Navbar.module.css';

export const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/landing" className={styles.brand}>
          <div className={styles.logoIcon}>
            <GraduationCap size={24} />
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
      </div>
    </nav>
  );
};