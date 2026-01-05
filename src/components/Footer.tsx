import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              ProcessAutomation
            </Link>
            <p className={styles.tagline}>
              Automating manual work for schools and growing businesses.
            </p>
          </div>
          
          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4>Pages</h4>
              <Link href="/">Home</Link>
              <Link href="/services">Services</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/contact">Contact</Link>
            </div>
            
            <div className={styles.linkGroup}>
              <h4>Connect</h4>
              <a href="mailto:hello@example.com">Email</a>
              <a href="https://linkedin.com/in/example" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://twitter.com/example" target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
            </div>
          </div>
        </div>
        
        <div className={styles.copyright}>
          © {currentYear} ProcessAutomation. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;