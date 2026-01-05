import Link from 'next/link';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <nav className={styles.nav}>
          <Link href="/" className={styles.logo}>
            ProcessAutomation
          </Link>
          
          <div className={styles.navLinks}>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </div>
          
          <Link href="/contact" className={styles.ctaButton}>
            Talk to me
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;