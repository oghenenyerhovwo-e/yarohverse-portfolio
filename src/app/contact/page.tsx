import { ContactForm } from '@/components';
import styles from './page.module.css';

export default function ContactPage() {
  return (
    <section className={styles.contactPage}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.header}>
            <h1>Contact</h1>
            <p className={styles.subtitle}>
              Tell me about the manual work you want to eliminate.
            </p>
          </div>
          
          <div className={styles.formSection}>
            <ContactForm />
          </div>
          
          <div className={styles.info}>
            <h3>What happens next?</h3>
            <ul className={styles.list}>
              <li>{`I'll`} review your message within 24 hours</li>
              <li>{`We'll`} schedule a call to discuss your specific needs</li>
              <li>{`I'll`} provide a tailored solution proposal</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}