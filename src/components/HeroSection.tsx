"use client";

import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            I help schools and growing businesses reduce manual work and improve efficiency using practical digital solutions.
          </h1>
          <p className={styles.heroSubtitle}>
            Stop wasting time on repetitive tasks. I build custom tools that streamline your operations, 
            save you hours every week, and help you focus on what matters most.
          </p>
          <div className={styles.heroButtons}>
            <button onClick={scrollToContact} className="btn btn-primary">
              Get Your Free Consultation
            </button>
            <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="btn btn-secondary">
              See My Work
            </button>
          </div>
          <div className={styles.results}>
            <div className={styles.resultItem}>
              <span className={styles.resultNumber}>50-70%</span>
              <span className={styles.resultText}>Reduction in manual work</span>
            </div>
            <div className={styles.resultItem}>
              <span className={styles.resultNumber}>10-15</span>
              <span className={styles.resultText}>Hours saved per week</span>
            </div>
            <div className={styles.resultItem}>
              <span className={styles.resultNumber}>100%</span>
              <span className={styles.resultText}>Custom solutions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;