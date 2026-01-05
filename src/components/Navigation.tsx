"use client"

import React from 'react';
import styles from './Navigation.module.css';

const Navigation: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className="container">
        <div className={styles.navContent}>
          <div className={styles.logo}>
            <span className={styles.logoText}>Digital Solutions</span>
          </div>
          <div className={styles.navLinks}>
            <button onClick={() => scrollToSection('services')} className={styles.navLink}>
              Services
            </button>
            <button onClick={() => scrollToSection('projects')} className={styles.navLink}>
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className={`btn btn-primary ${styles.ctaButton}`}>
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;