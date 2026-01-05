import Link from 'next/link';
import styles from './Button.module.css';

interface ButtonProps {
  href: string;
  variant?: 'primary' | 'secondary';
  size?: 'medium' | 'large';
  children: React.ReactNode;
}

const Button = ({ href, variant = 'primary', size = 'medium', children }: ButtonProps) => {
  const buttonClass = `${styles.button} ${styles[variant]} ${styles[size]}`;
  
  return (
    <Link href={href} className={buttonClass}>
      {children}
    </Link>
  );
};

export default Button;