import { ExternalLink, Github } from 'lucide-react';
import { Project } from '@/types';
import styles from '@/components/ui/ProjectCard.module.css';

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.gradientBar} style={{ background: project.gradient }} />
      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <div className={styles.links}>
          {project.githubUrl && (
            <a href={project.githubUrl} className={styles.link} target="_blank" rel="noreferrer">
              <Github size={15} />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} className={styles.link} target="_blank" rel="noreferrer">
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
