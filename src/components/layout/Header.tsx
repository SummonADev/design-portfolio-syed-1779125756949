import { useState, useEffect } from 'react';
import { navLinks } from '@/lib/data';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import styles from '@/components/layout/Header.module.css';
import clsx from 'clsx';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = navLinks.map((l) => l.href.replace('#', ''));
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={clsx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <span className={styles.logo}>Alex<span className={styles.logoAccent}>Dev</span></span>
        <nav className={clsx(styles.nav, menuOpen && styles.navOpen)}>
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            return (
              <button
                key={link.label}
                className={clsx(styles.navLink, activeSection === sectionId && styles.active)}
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </button>
            );
          })}
          <button className={styles.ctaBtn} onClick={() => handleNavClick('#contact')}>
            Hire Me
          </button>
        </nav>
        <button className={styles.menuToggle} onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
