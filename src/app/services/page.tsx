import { services } from '@/lib/';
import { Button } from '@/components';
import styles from './page.module.css';

export default function ServicesPage() {
  return (
    <section className={styles.servicesPage}>
      <div className="container">
        <div className={styles.header}>
          <h1>Services</h1>
          <p className={styles.subtitle}>
            I build practical solutions that automate manual work and improve efficiency.
          </p>
        </div>
        
        <div className={styles.servicesList}>
          {services.map((service) => (
            <div key={service.id} className={styles.service}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className={styles.process}>
          <h2>How I Work</h2>
          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h4>Understand Your Process</h4>
              <p>We discuss the manual work you want to automate and identify pain points.</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h4>Design Solution</h4>
              <p>I create a tailored solution that fits your specific needs and workflow.</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h4>Build & Implement</h4>
              <p>I develop the system and help you implement it in your organization.</p>
            </div>
          </div>
        </div>
        
        <div className={styles.cta}>
          <h2>Ready to eliminate manual work?</h2>
          <Button href="/contact" variant="primary" size="large">
            Start the conversation
          </Button>
        </div>
      </div>
    </section>
  );
}