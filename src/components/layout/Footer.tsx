import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import styles from '@/components/layout/Footer.module.css';

const socials = [
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Mail, label: 'Email', href: 'mailto:alex@example.com' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>&copy; {new Date().getFullYear()} AlexDev. All rights reserved.</p>
        <div className={styles.socials}>
          {socials.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} aria-label={label} className={styles.socialLink}>
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
