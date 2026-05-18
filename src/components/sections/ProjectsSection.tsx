import { useState } from 'react';
import { projects } from '@/lib/data';
import { useInView } from '@/hooks/useInView';
import ProjectCard from '@/components/ui/ProjectCard';
import styles from '@/components/sections/ProjectsSection.module.css';
import clsx from 'clsx';

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const { ref, inView } = useInView();

  const displayed = showAll ? projects : projects.filter((p) => p.featured);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container} ref={ref as React.RefObject<HTMLDivElement>}>
        <div className={clsx(styles.header, inView && styles.visible)}>
          <p className={styles.label}>Projects</p>
          <h2 className={styles.heading}>Things I've built</h2>
          <p className={styles.sub}>A selection of my recent work. From side projects to production apps.</p>
        </div>
        <div className={clsx(styles.grid, inView && styles.visible)}>
          {displayed.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
        <div className={clsx(styles.toggle, inView && styles.visible)}>
          <button className={styles.toggleBtn} onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Show Less' : `View All Projects (${projects.length})`}
          </button>
        </div>
      </div>
    </section>
  );
}
