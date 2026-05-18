import { experiences } from '@/lib/data';
import { useInView } from '@/hooks/useInView';
import styles from '@/components/sections/ExperienceSection.module.css';
import clsx from 'clsx';

export default function ExperienceSection() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container} ref={ref as React.RefObject<HTMLDivElement>}>
        <div className={clsx(styles.header, inView && styles.visible)}>
          <p className={styles.label}>Experience</p>
          <h2 className={styles.heading}>Where I've worked</h2>
        </div>
        <div className={clsx(styles.timeline, inView && styles.visible)}>
          {experiences.map((exp) => (
            <div key={exp.id} className={styles.item}>
              <div className={styles.dot}>
                <div className={clsx(styles.dotInner, exp.current && styles.dotCurrent)} />
              </div>
              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.period}>{exp.period}</span>
                    {exp.current && <span className={styles.badge}>Current</span>}
                  </div>
                </div>
                <ul className={styles.bullets}>
                  {exp.description.map((point, i) => (
                    <li key={i} className={styles.bullet}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
