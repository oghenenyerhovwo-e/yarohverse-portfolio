import Link from 'next/link';
import styles from './ProjectCard.module.css';
import { Project } from '@/lib';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className={styles.note}>
          Live demo available on request
        </div>
      </div>
      <div className={styles.actions}>
        <Link href={`/projects/${project.id}`} className={styles.link}>
          View details →
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;