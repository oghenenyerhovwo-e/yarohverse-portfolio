"use client"
import React, { useState } from 'react';
import styles from './CallToActionSection.module.css';

const CallToActionSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you would connect to a backend service
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', organization: '', message: '' });
  };

  return (
    <section id="contact" className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaContent}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle}>Want to reduce manual work in your school or business?</h2>
            <p className={styles.ctaSubtitle}>
              {`Let's`} talk about your specific challenges. {`I'll`} help you identify where automation can save you the most time and money.
            </p>
            <div className={styles.ctaBenefits}>
              <div className={styles.benefitItem}>
                <span className={styles.benefitIcon}>✓</span>
                <span className={styles.benefitText}>Free 30-minute consultation</span>
              </div>
              <div className={styles.benefitItem}>
                <span className={styles.benefitIcon}>✓</span>
                <span className={styles.benefitText}>No obligation quote</span>
              </div>
              <div className={styles.benefitItem}>
                <span className={styles.benefitIcon}>✓</span>
                <span className={styles.benefitText}>Custom solution plan</span>
              </div>
            </div>
          </div>
          <div className={styles.ctaForm}>
            {isSubmitted ? (
              <div className={styles.successMessage}>
                <h3>Thank you!</h3>
                <p>{`I'll`} get back to you within 24 hours to schedule our consultation.</p>
              </div>
            ) : (
              <>
                <h3 className={styles.formTitle}>{`Let's`} Talk</h3>
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={styles.formInput}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={styles.formInput}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="organization">School or Business</label>
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      required
                      className={styles.formInput}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="message">{`What's`} your biggest time-wasting task?</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      required
                      className={styles.formTextarea}
                    />
                  </div>
                  <button type="submit" className={`btn btn-primary ${styles.submitButton}`}>
                    Get Your Free Consultation
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;