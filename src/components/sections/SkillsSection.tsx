import { useState } from 'react';
import { skills } from '@/lib/data';
import { useInView } from '@/hooks/useInView';
import styles from '@/components/sections/SkillsSection.module.css';
import clsx from 'clsx';

type Category = 'all' | 'frontend' | 'backend' | 'tools';

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Tools & DevOps', value: 'tools' },
];

export default function SkillsSection() {
  const [active, setActive] = useState<Category>('all');
  const { ref, inView } = useInView();

  const filtered = active === 'all' ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container} ref={ref as React.RefObject<HTMLDivElement>}>
        <div className={clsx(styles.header, inView && styles.visible)}>
          <p className={styles.label}>Skills</p>
          <h2 className={styles.heading}>Technologies I work with</h2>
          <div className={styles.filters}>
            {categories.map((cat) => (
              <button
                key={cat.value}
                className={clsx(styles.filterBtn, active === cat.value && styles.filterActive)}
                onClick={() => setActive(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        <div className={clsx(styles.grid, inView && styles.visible)}>
          {filtered.map((skill) => (
            <div key={skill.name} className={styles.skillCard}>
              <div className={styles.skillTop}>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.skillLevel}>{skill.level}%</span>
              </div>
              <div className={styles.barTrack}>
                <div
                  className={styles.barFill}
                  style={{ width: inView ? `${skill.level}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
