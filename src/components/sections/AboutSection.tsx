import { useInView } from '@/hooks/useInView';
import { Code2, Rocket, Heart } from 'lucide-react';
import styles from '@/components/sections/AboutSection.module.css';
import clsx from 'clsx';

const highlights = [
  {
    icon: Code2,
    title: '5+ Years Experience',
    desc: 'Building production-grade web applications with modern tools and best practices.',
  },
  {
    icon: Rocket,
    title: '30+ Projects Shipped',
    desc: 'From MVPs to enterprise platforms — I take ideas from concept to launch.',
  },
  {
    icon: Heart,
    title: 'User-First Mindset',
    desc: 'Every decision is driven by performance, accessibility, and delightful UX.',
  },
];

export default function AboutSection() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className={styles.section}>
      <div className={styles.container} ref={ref as React.RefObject<HTMLDivElement>}>
        <div className={clsx(styles.content, inView && styles.visible)}>
          <div className={styles.textCol}>
            <p className={styles.label}>About Me</p>
            <h2 className={styles.heading}>Turning ideas into<br />elegant solutions</h2>
            <p className={styles.body}>
              I'm a full-stack developer based in San Francisco with a passion for crafting
              clean, performant, and scalable applications. I thrive at the intersection
              of design and engineering — comfortable in both Figma and the terminal.
            </p>
            <p className={styles.body}>
              When I'm not writing code, I'm exploring hiking trails, experimenting with
              generative art, or contributing to open-source projects.
            </p>
          </div>
          <div className={styles.cardsCol}>
            {highlights.map(({ icon: Icon, title, desc }) => (
              <div key={title} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
