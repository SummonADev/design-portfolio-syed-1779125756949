import { Github, Linkedin, ArrowDown, Sparkles } from 'lucide-react';
import styles from '@/components/sections/HeroSection.module.css';

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className={styles.bgOrbs}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
      </div>
      <div className={styles.content}>
        <div className={styles.badge}>
          <Sparkles size={14} />
          <span>Available for new projects</span>
        </div>
        <h1 className={styles.headline}>
          Hi, I'm <span className={styles.name}>Alex Chen</span>
          <br />
          <span className={styles.role}>Full-Stack Developer</span>
        </h1>
        <p className={styles.tagline}>
          I design and build exceptional digital experiences — from pixel-perfect
          interfaces to robust, scalable backends.
        </p>
        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={() => handleScroll('#projects')}>
            View My Work
          </button>
          <button className={styles.secondaryBtn} onClick={() => handleScroll('#contact')}>
            Get In Touch
          </button>
        </div>
        <div className={styles.socials}>
          <a href="#" aria-label="GitHub" className={styles.socialLink}>
            <Github size={20} />
          </a>
          <a href="#" aria-label="LinkedIn" className={styles.socialLink}>
            <Linkedin size={20} />
          </a>
        </div>
        <button className={styles.scrollCue} onClick={() => handleScroll('#about')} aria-label="Scroll down">
          <ArrowDown size={20} />
        </button>
      </div>
    </section>
  );
}
